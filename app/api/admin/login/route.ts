import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { SESSION_COOKIE_NAME, SESSION_DURATION_SECONDS, signSession } from "@/lib/admin-session";
import { clientIp, loginLockedFor, rateLimit, recordLoginFailure, recordLoginSuccess } from "@/lib/security";
import { getSiteSettings } from "@/lib/settings";
import { resendClient, CONTACT_FROM } from "@/lib/resend";

const INVALID = { error: "Invalid email or password" };

function tooMany(seconds: number) {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return NextResponse.json(
    { error: `Too many sign-in attempts. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.` },
    { status: 429, headers: { "Retry-After": String(Math.max(1, seconds)) } },
  );
}

/** Tells the site owner the admin login was locked, without blocking the response on it. */
async function alertAccountLocked(ip: string, lockSeconds: number) {
  try {
    const resend = resendClient();
    if (!resend) return;
    const settings = await getSiteSettings();
    await resend.emails.send({
      from: CONTACT_FROM,
      to: settings.contactEmail,
      subject: "[Security] YokoYoko admin login temporarily locked",
      text:
        `The YokoYoko admin login received too many wrong passwords and is locked for ` +
        `${Math.round(lockSeconds / 60)} minutes. Last attempt from IP ${ip}.\n\n` +
        `If this was not you, no action is needed: the lock stops further guessing. ` +
        `If it keeps happening, ask your developer to change the admin password.`,
    });
  } catch (error) {
    console.error("[login-alert]", error);
  }
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);

  // 1. Cheap per-minute cap first, then the lockout, both before any bcrypt work.
  if (!(await rateLimit("LOGIN_LIMITER", `login:${ip}`))) return tooMany(60);
  const lockedFor = await loginLockedFor(ip);
  if (lockedFor > 0) return tooMany(lockedFor);

  const body = (await request.json().catch(() => null)) as { email?: unknown; password?: unknown } | null;
  const email = body?.email;
  const password = body?.password;

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !adminPasswordHash) {
    return NextResponse.json({ error: "Admin login is not configured" }, { status: 500 });
  }

  const wellFormed =
    typeof email === "string" && typeof password === "string" && email.length <= 254 && password.length <= 200;
  const isValid =
    wellFormed && email.trim().toLowerCase() === adminEmail.toLowerCase() && (await compare(password, adminPasswordHash));

  if (!isValid) {
    const { accountLockSeconds } = await recordLoginFailure(ip);
    if (accountLockSeconds > 0) await alertAccountLocked(ip, accountLockSeconds);
    console.warn("[login] failed admin sign-in", { ip });
    return NextResponse.json(INVALID, { status: 401 });
  }

  await recordLoginSuccess(ip);
  console.info("[login] admin signed in", { ip });

  const token = await signSession(adminEmail);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
  return response;
}
