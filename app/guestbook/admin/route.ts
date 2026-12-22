import { createHash, randomBytes } from "node:crypto";
import { adminSession, ownerId } from "./session";

const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" };

function redirect(location: string) {
  return new Response(null, { status: 303, headers: { ...headers, Location: location } });
}

export async function GET(request: Request) {
  const session = await adminSession();
  if (!session) return new Response("Guestbook admin sign-in is not configured.", { status: 503, headers });
  if (session.userId === ownerId) return redirect("/guestbook");

  const { origin, pathname, searchParams } = new URL(request.url);
  const client_id = process.env.GITHUB_CLIENT_ID!;
  const redirect_uri = origin + pathname;
  const code = searchParams.get("code");

  if (!code && !searchParams.has("error")) {
    const state = randomBytes(32).toString("base64url");
    const verifier = randomBytes(32).toString("base64url");
    session.login = { state, verifier, expires: Date.now() + 600_000 };
    await session.save();

    const params = new URLSearchParams({
      client_id, redirect_uri, state,
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
      code_challenge_method: "S256",
    });
    return redirect("https://github.com/login/oauth/authorize?" + params);
  }

  const login = session.login;
  if (!code || !login || login.expires <= Date.now() || login.state !== searchParams.get("state")) {
    return new Response("Sign-in cancelled or expired. Open /guestbook/admin to try again.", { status: 403, headers });
  }

  // Only the verified account ID goes in the session. Discard the GitHub token.
  try {
    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new URLSearchParams({
        client_id, client_secret: process.env.GITHUB_CLIENT_SECRET!,
        code, redirect_uri, code_verifier: login.verifier,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const token = response.ok && (await response.json()).access_token;
    if (!token) throw new Error();

    const profile = await fetch("https://api.github.com/user", {
      headers: { Authorization: "Bearer " + token, "User-Agent": "guestbook-admin" },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!profile.ok) throw new Error();
    if ((await profile.json()).id !== ownerId) {
      session.destroy();
      return new Response("Only the guestbook owner can sign in.", { status: 403, headers });
    }
    delete session.login;
    session.userId = ownerId;
    await session.save();
    return redirect("/guestbook");
  } catch {
    session.destroy();
    return new Response("GitHub sign-in failed. Open /guestbook/admin to try again.", { status: 502, headers });
  }
}

export async function DELETE(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  (await adminSession())?.destroy();
  return new Response(null, { status: 204, headers });
}
