import { createHash } from "node:crypto";
import { appendFile, readFile } from "node:fs/promises";
import type { Stroke } from "../../guestbook/Sketch";

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;
const local = process.env.NODE_ENV === "development" && !url && !token;
const file = ".guestbook.local.jsonl";
const key = "guestbook:pages";

async function redis(...args: (string | number)[]) {
  if (!url || !token) throw new Error("Guestbook storage is not configured");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Storage unavailable");
  const data = await response.json();
  if (data.error) throw new Error("Storage error");
  return data.result;
}

// Keep development entries on this server. Production always uses shared storage.
async function localPages() {
  try {
    return (await readFile(file, "utf8")).trim().split("\n").filter(Boolean);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function GET(request: Request) {
  const page = Number(new URL(request.url).searchParams.get("page"));
  if (!Number.isSafeInteger(page) || page < 0) return fail("invalid page", 400);
  try {
    const pages = local ? await localPages() : null;
    const count = pages ? pages.length : await redis("LLEN", key);
    if (page > count) return fail("page not found", 404);
    const entry = page === 0 ? null : pages ? pages[page - 1] : await redis("LINDEX", key, page - 1);
    return Response.json({ count, entry: entry ? JSON.parse(entry) : null }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return fail("guestbook unavailable", 503);
  }
}

function validStroke(stroke: Stroke) {
  return stroke && typeof stroke.color === "string" && /^#[a-f0-9]{6}$/i.test(stroke.color)
    && typeof stroke.points === "string" && stroke.points.split(" ").every(point => /^-?\d{1,4},-?\d{1,4}$/.test(point));
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail("expected JSON", 415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("invalid request", 403);
  const limit = 64 * 1024;
  const length = Number(request.headers.get("content-length"));
  if (length > limit) return fail("drawing too large", 413);
  const raw = await request.text();
  if (raw.length > limit) return fail("drawing too large", 413);

  let entry;
  try {
    const { name, note, paper, strokes } = JSON.parse(raw);
    if (typeof name !== "string" || name.length > 32 || typeof note !== "string" || note.length > 500
      || !["blank", "lined", "grid"].includes(paper) || !Array.isArray(strokes)
      || strokes.length > 500 || !strokes.every(validStroke) || (!note.trim() && !strokes.length)) {
      return fail("invalid or empty page", 400);
    }
    entry = JSON.stringify({
      name: name.trim() || "anonymous", note, paper,
      strokes: strokes.map(({ color, points }) => ({ color, points })),
    });
  } catch {
    return fail("invalid page", 400);
  }

  try {
    if (local) {
      await appendFile(file, entry + "\n");
      return Response.json({ count: (await localPages()).length }, { status: 201 });
    }
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const visitor = createHash("sha256").update(ip).digest("hex");
    const allowed = await redis("SET", "guestbook:wait:" + visitor, "1", "EX", 30, "NX");
    if (!allowed) return fail("please wait 30 seconds before signing again", 429);
    const count = await redis("RPUSH", key, entry);
    return Response.json({ count }, { status: 201 });
  } catch {
    return fail("couldn’t save your page. try again later.", 503);
  }
}
