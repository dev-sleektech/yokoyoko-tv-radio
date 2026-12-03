import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Request throttling and admin-login lockout, backed by Cloudflare bindings
 * declared in wrangler.jsonc:
 *   - LOGIN_LIMITER / CONTACT_LIMITER / PUBLIC_API_LIMITER: Workers Rate
 *     Limiting (per-IP, per-minute, per-Cloudflare-location counters).
 *   - SECURITY_DB: D1 "yokoyoko-security", table login_guard
 *     (security-db/0001_login_guard.sql). Separate from the Neon content DB.
 *
 * When a binding is missing (plain `next dev` on a laptop) the checks allow
 * the request, so local development keeps working; production always has them.
 */

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };
type D1Like = {
  prepare(sql: string): {
    bind(...values: unknown[]): { first<T>(): Promise<T | null>; run(): Promise<unknown> };
  };
};
type SecurityEnv = {
  LOGIN_LIMITER?: RateLimiter;
  CONTACT_LIMITER?: RateLimiter;
  PUBLIC_API_LIMITER?: RateLimiter;
  AD_CLICK_LIMITER?: RateLimiter;
  SECURITY_DB?: D1Like;
};

function securityEnv(): SecurityEnv {
  try {
    return getCloudflareContext().env as unknown as SecurityEnv;
  } catch {
    return {};
  }
}

/** The visitor's IP as Cloudflare saw it (not spoofable through Cloudflare). */
export function clientIp(headers: Headers): string {
  return headers.get("cf-connecting-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

/** true = allowed, false = over the per-minute limit for this key. */
export async function rateLimit(
  limiter: "LOGIN_LIMITER" | "CONTACT_LIMITER" | "PUBLIC_API_LIMITER" | "AD_CLICK_LIMITER",
  key: string,
): Promise<boolean> {
  const binding = securityEnv()[limiter];
  if (!binding) return true;
  try {
    return (await binding.limit({ key })).success;
  } catch (error) {
    console.error("[rate-limit]", limiter, error);
    return true; // a limiter outage must not take the site down
  }
}

// ---------------------------------------------------------------------------
// Admin login lockout: per IP and for the (single) admin account as a whole.
// ---------------------------------------------------------------------------

const WINDOW_SECONDS = 15 * 60;
const IP_RULE = { maxFailures: 5, baseLockSeconds: 15 * 60, maxLockSeconds: 24 * 60 * 60 };
const ACCOUNT_RULE = { maxFailures: 20, baseLockSeconds: 15 * 60, maxLockSeconds: 60 * 60 };
const ACCOUNT_KEY = "account";

type GuardRow = { failures: number; window_start: number; locked_until: number; lock_count: number };

const now = () => Math.floor(Date.now() / 1000);

async function readRow(db: D1Like, key: string): Promise<GuardRow | null> {
  return db
    .prepare("SELECT failures, window_start, locked_until, lock_count FROM login_guard WHERE key = ?")
    .bind(key)
    .first<GuardRow>();
}

/** Seconds until the caller may try again, or 0 when not locked. */
export async function loginLockedFor(ip: string): Promise<number> {
  const db = securityEnv().SECURITY_DB;
  if (!db) return 0;
  const t = now();
  const [ipRow, accountRow] = await Promise.all([readRow(db, `ip:${ip}`), readRow(db, ACCOUNT_KEY)]);
  return Math.max(0, (ipRow?.locked_until ?? 0) - t, (accountRow?.locked_until ?? 0) - t);
}

async function bumpFailure(db: D1Like, key: string, rule: typeof IP_RULE): Promise<number> {
  const t = now();
  const row = await readRow(db, key);
  const inWindow = row && t - row.window_start < WINDOW_SECONDS;
  // A clean day forgets earlier locks, so the doubling does not grow forever.
  let lockCount = row && t - row.locked_until < 24 * 60 * 60 ? row.lock_count : 0;
  let failures = inWindow ? row.failures + 1 : 1;
  let windowStart = inWindow ? row.window_start : t;
  let lockedUntil = row?.locked_until ?? 0;
  let newLockSeconds = 0;

  if (failures >= rule.maxFailures) {
    newLockSeconds = Math.min(rule.baseLockSeconds * 2 ** lockCount, rule.maxLockSeconds);
    lockedUntil = t + newLockSeconds;
    lockCount += 1;
    failures = 0;
    windowStart = t;
  }

  await db
    .prepare(
      `INSERT INTO login_guard (key, failures, window_start, locked_until, lock_count) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET failures = excluded.failures, window_start = excluded.window_start,
         locked_until = excluded.locked_until, lock_count = excluded.lock_count`,
    )
    .bind(key, failures, windowStart, lockedUntil, lockCount)
    .run();
  return newLockSeconds;
}

/**
 * Records a failed login. Returns how long the account-wide lock is, if this
 * failure just triggered one (the caller alerts the site owner), else 0.
 */
export async function recordLoginFailure(ip: string): Promise<{ accountLockSeconds: number }> {
  const db = securityEnv().SECURITY_DB;
  if (!db) return { accountLockSeconds: 0 };
  const [, accountLockSeconds] = await Promise.all([
    bumpFailure(db, `ip:${ip}`, IP_RULE),
    bumpFailure(db, ACCOUNT_KEY, ACCOUNT_RULE),
  ]);
  return { accountLockSeconds };
}

/** Clears this IP's record and the account's failure count after a good login. */
export async function recordLoginSuccess(ip: string): Promise<void> {
  const db = securityEnv().SECURITY_DB;
  if (!db) return;
  await db.prepare("DELETE FROM login_guard WHERE key = ?").bind(`ip:${ip}`).run();
  await db
    .prepare("UPDATE login_guard SET failures = 0, lock_count = 0 WHERE key = ? AND locked_until < ?")
    .bind(ACCOUNT_KEY, now())
    .run();
}
