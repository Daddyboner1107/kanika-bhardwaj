import { NextRequest } from "next/server";

const DEFAULT_DEV_TOKEN = "kb-chamber-admin-dev-token-2026";

export function getAdminToken(): string | null {
  const configured = process.env.ADMIN_API_TOKEN?.trim();
  if (configured) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    return null;
  }
  return DEFAULT_DEV_TOKEN;
}

export function isAdminConfigured(): boolean {
  return getAdminToken() !== null;
}

export function isAdminAuthorized(req: NextRequest): boolean {
  const expected = getAdminToken();
  if (!expected) {
    return false;
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token === expected) return true;
  }

  const cookieToken = req.cookies.get("kb_admin_token")?.value;
  if (cookieToken && cookieToken === expected) {
    return true;
  }

  return false;
}
