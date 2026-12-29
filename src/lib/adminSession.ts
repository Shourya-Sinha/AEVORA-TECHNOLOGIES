import { cookies } from "next/headers";
import { verifySessionToken } from "@/lib/auth";

const SESSION_COOKIE = "aevora_admin";

/**
 * Node-only helper: read & verify the admin session cookie from the
 * Next.js cookies() store. Used by server components / pages.
 */
export async function isAdminSession(): Promise<boolean> {
  try {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}
