import { NextRequest, NextResponse } from "next/server";
import { lifetime, login, session } from "./session";
import { dashboard, page, signIn } from "./views";

export const dynamic = "force-dynamic";
const site = "triplecad.sanjaybuilds.com";
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  "Content-Type": "text/html; charset=utf-8",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

function context(req: NextRequest) {
  const host = req.headers.get("host");
  if (host === site && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")) {
    return { origin: "https://" + site, cookie: "__Host-tc-admin", secure: true };
  }
  if (!process.env.VERCEL && host && /^(localhost|127\.0\.0\.1):\d+$/.test(host)) {
    return { origin: "http://" + host, cookie: "tc-local", secure: false };
  }
}

function response(body: string, status = 200) {
  return new NextResponse(body, { headers, status });
}

export function GET(req: NextRequest) {
  const ctx = context(req);
  if (!ctx) return response("Not found", 404);
  const user = session(req.cookies.get(ctx.cookie)?.value);
  if (!user) return response(page(signIn()));
  return response(page(dashboard(user, req.nextUrl.searchParams)));
}

// Best-effort throttling per server instance. The actual credential is 256 random bits.
const attempts = new Map<string, { count: number; until: number }>();
function limited(req: NextRequest) {
  const ip = req.headers.get("x-vercel-forwarded-for") || "local";
  const now = Date.now();
  const prev = attempts.get(ip);
  if (prev && prev.until > now) return ++prev.count > 12;
  if (attempts.size >= 1024) attempts.delete(attempts.keys().next().value!);
  attempts.set(ip, { count: 1, until: now + 60000 });
  return false;
}

export async function POST(req: NextRequest) {
  const ctx = context(req);
  if (!ctx) return response("Not found", 404);
  if (req.headers.get("origin") !== ctx.origin) return response("Forbidden", 403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded" ||
      Number(req.headers.get("content-length")) > 2048) return response("Invalid form", 400);
  const raw = await req.text();
  if (raw.length > 2048) return response("Invalid form", 400);
  const data = new URLSearchParams(raw);
  const logout = data.get("action") === "logout";
  if (!logout && limited(req)) {
    return response(page(signIn("Too many attempts. Please wait one minute.")), 429);
  }
  const token = logout ? undefined : login(data.get("email") || "", data.get("password") || "");
  if (!logout && !token) return response(page(signIn("Incorrect email or password.")), 401);
  const res = new NextResponse(null, { status: 303, headers: { ...headers, Location: "/admin" } });
  res.cookies.set(ctx.cookie, token || "", {
    httpOnly: true, secure: ctx.secure, path: "/", sameSite: "strict", maxAge: token ? lifetime : 0,
  });
  return res;
}
