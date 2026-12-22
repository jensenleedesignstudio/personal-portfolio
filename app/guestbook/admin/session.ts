import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

// GitHub's permanent account ID for jensenleedesignstudio.
export const ownerId = 304260656;

type Session = {
  userId?: number;
  login?: { state: string; verifier: string; expires: number };
};

export async function adminSession() {
  const password = process.env.GUESTBOOK_SESSION_SECRET;
  if (!password || password.length < 32 || !process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET) {
    return null;
  }

  const secure = process.env.NODE_ENV === "production";
  return getIronSession<Session>(await cookies(), {
    password,
    cookieName: secure ? "__Host-guestbook" : "guestbook-dev",
    ttl: 60 * 60 * 8,
    cookieOptions: { httpOnly: true, sameSite: "lax", secure, path: "/" },
  });
}

export async function isAdmin() {
  return (await adminSession())?.userId === ownerId;
}
