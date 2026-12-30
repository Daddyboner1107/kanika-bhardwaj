import { NextRequest, NextResponse } from "next/server";
import { getAdminToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const expectedToken = getAdminToken();
  if (!expectedToken) {
    return NextResponse.json(
      { error: "Server configuration error: ADMIN_API_TOKEN is not configured." },
      { status: 503 }
    );
  }

  let body: { token?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!body.token || body.token.trim() !== expectedToken) {
    return NextResponse.json(
      { error: "Invalid Chamber access token." },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ authenticated: true });
  res.cookies.set("kb_admin_token", expectedToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete("kb_admin_token");
  return res;
}
