import { NextRequest, NextResponse } from "next/server";
import { lifetime, login, session } from "./session";
import { dashboard, page, signIn } from "./views";
import { licences, change, receipt } from "./licences";

const site = "triplecad.sanjaybuilds.com";
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  "Content-Type": "text/html; charset=utf-8",
  // A no-referrer form POST can send Origin: null and fail the check below.
  "Referrer-Policy": "same-origin",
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

function redirect(location: "/login" | "/admin") {
  return new NextResponse(null, { status: 303, headers: { ...headers, Location: location } });
}

export function loginPage(req: NextRequest) {
  const ctx = context(req);
  if (!ctx) return response("Not found", 404);
  return session(req.cookies.get(ctx.cookie)?.value) ? redirect("/admin") : response(page(signIn()));
}

export async function adminPage(req: NextRequest) {
  const ctx = context(req);
  if (!ctx) return response("Not found", 404);
  const user = session(req.cookies.get(ctx.cookie)?.value);
  if (!user) return redirect("/login");
  const params = req.nextUrl.searchParams;
  const live = params.get("tab") === "licences" ? await licences(req.cookies.get(ctx.cookie)!.value) : "";
  return response(page(dashboard(user, params, live), "Admin"));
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

export async function submit(req: NextRequest) {
  const ctx = context(req);
  if (!ctx) return response("Not found", 404);
  if (req.headers.get("origin") !== ctx.origin) {
    return response(page(signIn("We couldn’t verify this form. Please try again from this page.")), 403);
  }
  if (req.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded" ||
      Number(req.headers.get("content-length")) > 2048) return response("Invalid form", 400);
  const raw = await req.text();
  if (raw.length > 2048) return response("Invalid form", 400);
  const data = new URLSearchParams(raw);
  const logout = data.get("action") === "logout";
  if (data.has("action") && !logout) {
    const token = req.cookies.get(ctx.cookie)?.value;
    if (!token || !session(token)) return redirect("/login");
    try {
      const result = await change(token, data);
      if (result.key) return response(page(receipt(result.key),"Licence"));
      return new NextResponse(null, { status:303, headers:{...headers,Location:"/admin?tab=licences"} });
    } catch {
      return response(page(receipt(),"Licence"), 502);
    }
  }
  if (!logout && limited(req)) {
    return response(page(signIn("Too many attempts. Please wait one minute.")), 429);
  }
  const token = logout ? undefined : login(data.get("email") || "", data.get("password") || "");
  if (!logout && !token) return response(page(signIn("Incorrect username or password.")), 401);
  const res = redirect(logout ? "/login" : "/admin");
  res.cookies.set(ctx.cookie, token || "", {
    httpOnly: true, secure: ctx.secure, path: "/", sameSite: "strict", maxAge: token ? lifetime : 0,
  });
  return res;
}
