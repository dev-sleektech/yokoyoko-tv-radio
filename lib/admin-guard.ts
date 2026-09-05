import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/admin-session";

/**
 * For API routes (which can't use next/navigation's redirect): returns a 401
 * JSON response if unauthenticated, or null if the caller should proceed.
 * Defense-in-depth alongside middleware.ts, which only guards page navigation.
 */
export async function requireAdminApi(): Promise<NextResponse | null> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  return null;
}

/** For Server Actions: redirects to /admin/login if unauthenticated, else returns the session. */
export async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}
