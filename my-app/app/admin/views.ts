import { lifetime } from "./session";

const finishes = ["Wood and stone", "Terracotta", "White", "Olive", "Grey"];
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const brand = '<a class="brand" href="/"><img width="34" height="34" src="/triplecad/img/icon.svg" alt="">TripleCAD</a>';

export function signIn(error = "") {
  return `<main class="login">
    <section class="panel">
      <div class="fields">${brand}
        <h1>Admin sign in</h1>
        <p>Use your administrator account to open the TripleCAD dashboard.</p>
        <form method="post" action="/admin">
          <label>Email address<input type="email" name="email" autocomplete="username" maxlength="254" required></label>
          <label>Password<input type="password" name="password" autocomplete="current-password" maxlength="128" required></label>
          ${error ? `<p role="alert">${error}</p>` : ""}
          <button>Sign in <span aria-hidden="true">→</span></button>
        </form>
        <a class="back" href="/">← Back to TripleCAD</a>
      </div>
      <div class="cover" aria-hidden="true"></div>
    </section>
  </main>`;
}

export function dashboard(user: { email: string; issued: number }, params: URLSearchParams) {
  const index = finishes.indexOf(params.get("finish") || "");
  const selected = finishes[Math.max(0, index)];
  const dusk = params.get("light") === "evening";
  const light = dusk ? "evening" : "day";
  const image = selected.split(" ")[0].toLowerCase() + (dusk ? "-dusk" : "") + "-wide.webp";
  const revision = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
  const expires = new Date((user.issued + lifetime) * 1000).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
  const choice = (name: string, time: string, label: string) =>
    `<a href="/admin?finish=${encodeURIComponent(name)}&amp;light=${time}" ${name === selected && time === light ? 'aria-current="true"' : ""}>${label}</a>`;
  return `<header>${brand}<form method="post" action="/admin"><button name="action" value="logout">Sign out</button></form></header>
    <main class="dash"><div class="heading"><div><small>ADMINISTRATION</small><h1>Site overview</h1></div>
      <a class="visit" href="/">View website ↗</a></div>
      <div class="grid">
        <section class="panel preview"><div class="bar"><h2>Exterior preview</h2>
          <nav aria-label="Lighting">${choice(selected, "day", "Day")}${choice(selected, "evening", "Evening")}</nav></div>
          <img class="house" src="/triplecad/img/${image}" alt="${selected} exterior in the ${light}">
          <nav class="options" aria-label="Finish">${finishes.map(name => choice(name, light, name)).join("")}</nav>
        </section>
        <aside>
          <section class="panel info"><h2>Website</h2>
            <p>${revision ? "Deployment · " + escape(revision) : "Local preview"}</p>
            ${[["plan","Floor plans"],["program","Desktop app"],["ask","Design changes"],["features","Features"]].map(([id,title])=>`<a href="/#${id}">${title} <span>↗</span></a>`).join("")}
          </section>
          <section class="panel info"><h2>Administrator</h2><p>${escape(user.email)}</p><p>Signed in until ${expires} IST</p>
          <details><summary>Reset password</summary><p>From a private terminal in the Portfolio project's my-app folder, run</p>
          <code>node scripts/rotate-admin.mjs ${escape(user.email)}</code>
          <p>Save the generated password privately. Deploy only the updated app/admin/admin-key.json to activate it and invalidate previous sessions.</p></details></section>
        </aside>
      </div>
    </main>`;
}

export function page(content: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin · TripleCAD</title><link rel="icon" href="/triplecad/img/icon.svg">
<style>
*{box-sizing:border-box;margin:0;min-width:0}
:root{--ink:#0c1b26;--soft:#516370;--deep:#096853;--line:#dbe5ea}
body{color:var(--ink);background:linear-gradient(135deg,#e5f1fa,#f5f8fa 48%,#e4f5ef);min-height:100svh;font:16px/1.5 "Segoe UI",system-ui,sans-serif}
a{color:inherit;text-decoration:none}
a:hover,summary:hover{text-decoration:underline}
a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #3280ba;outline-offset:3px}
h1,h2,.brand{font-weight:650;letter-spacing:-.04em;line-height:1.16}
h1{font-size:clamp(32px,4vw,42px)}
h2{font-size:21px}
p{color:var(--soft);margin:8px 0}
.brand{display:inline-flex;align-items:center;gap:10px;font-size:24px}
.panel{background:white;border-radius:24px;box-shadow:0 12px 36px #15354c0a;border:1px solid #dce7ed;overflow:hidden}
.login{min-height:100svh;padding:24px;display:grid;place-items:center}
.login .panel{display:grid;width:min(100%,980px);grid-template-columns:46% 1fr;box-shadow:0 20px 70px #15354c15}
.fields{padding:clamp(26px,4vw,52px)}
.cover{background:#e9f4f9 url(/triplecad/img/olive-v2-s.webp) center/cover}
.fields h1{margin-top:44px}
label,.back,summary{display:block;font-weight:600;font-size:15px;margin-top:22px}
input,button,.visit{border-radius:11px;font:inherit;padding:12px 16px}
input{display:block;width:100%;border:1px solid #b7c7cf;margin-top:7px;background:#fcfdfe;color:var(--ink)}
button,.visit{background:var(--ink);color:white;border:none;font-weight:600;cursor:pointer}
.fields button{margin-top:26px;width:100%;display:flex;justify-content:space-between}
button:hover,.visit:hover{background:var(--deep)}
.back,summary,small{color:var(--deep)}
[role=alert]{color:#a63024;font-size:15px}
header,.bar,.heading,.info a{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{padding:17px max(5%,calc((100% - 1160px)/2));background:white;border-bottom:1px solid var(--line)}
header button{background:#edf4f6;color:var(--ink);padding:9px 17px}
header button:hover{color:white}
.dash{width:min(90%,1160px);margin:auto;padding:48px 0}
small{font-size:12px;letter-spacing:.14em;font-weight:700;display:block;margin-bottom:8px}
.grid{display:grid;grid-template-columns:2.3fr 1fr;gap:24px;align-items:start;margin-top:32px}
.info,.bar,.options{padding:24px}
aside{display:grid;gap:20px;overflow-wrap:anywhere}
.info a{border-top:1px solid var(--line);padding:12px 0;font-weight:500}
.info a:last-child{padding-bottom:0}
.info p{font-size:15px}
.info span{color:var(--deep)}
summary{display:list-item;cursor:pointer}
code{display:block;padding:10px;background:#edf5f6;border-radius:6px}
.house{width:100%;display:block}
nav{display:flex;gap:7px;flex-wrap:wrap}
nav a{font-size:14px;font-weight:600;border-radius:20px;background:#eef3f6;padding:8px 14px}
nav a[aria-current]{color:white;background:var(--deep)}
@media(max-width:850px){.grid,.login .panel{grid-template-columns:1fr}.cover{display:none}.login .panel{max-width:470px}.login{padding:14px}.dash{padding:26px 0}.options,.bar{padding:18px}}
</style></head><body>${content}</body></html>`;
}
