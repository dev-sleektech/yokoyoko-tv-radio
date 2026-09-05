import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { SESSION_COOKIE_NAME, SESSION_DURATION_SECONDS, signSession } from "@/lib/admin-session";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !adminPasswordHash) {
    return NextResponse.json({ error: "Admin login is not configured" }, { status: 500 });
  }

  if (typeof email !== "string" || typeof password !== "string" || email !== adminEmail) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const isValid = await compare(password, adminPasswordHash);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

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
