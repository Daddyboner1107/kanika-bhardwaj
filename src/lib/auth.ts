import { NextRequest } from "next/server";

const DEFAULT_DEV_TOKEN = "kb-chamber-admin-dev-token-2026";

export function getAdminToken(): string {
  return process.env.ADMIN_API_TOKEN || DEFAULT_DEV_TOKEN;
}

export function isAdminAuthorized(req: NextRequest): boolean {
  const expected = getAdminToken();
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
