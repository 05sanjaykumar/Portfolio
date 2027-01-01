import { lifetime } from "./session";
import { overview } from "./demo";

const finishes = ["Wood and stone", "Terracotta", "White", "Olive", "Grey"];
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const brand = '<a class="brand" href="/"><img width="34" height="34" src="/triplecad/img/icon.svg" alt="">TripleCAD</a>';

export function signIn(error = "") {
  return `<main class="login">
    <section class="panel">
      <div class="fields">${brand}
        <h1>Log in</h1>
        <p>Enter your TripleCAD username and password.</p>
        <form method="post" action="/login">
          <label>Username<input type="text" name="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254" required></label>
          <label>Password<input type="password" name="password" autocomplete="current-password" maxlength="128" required></label>
          ${error ? `<p role="alert">${error}</p>` : ""}
          <button>Log in <span aria-hidden="true">→</span></button>
        </form>
        <a class="back" href="/">← Back to TripleCAD</a>
      </div>
      <div class="cover" aria-hidden="true"></div>
    </section>
  </main>`;
}

export function dashboard(user: { email: string; issued: number }, params: URLSearchParams, live = "") {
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
  const website = !live && (params.get("tab") === "website" || params.has("finish") || params.has("light"));
  return `<header>${brand}
    <nav aria-label="Administration">
      <a href="/admin" ${website || live ? "" : 'aria-current="page"'}>Dashboard</a>
      <a href="/admin?tab=licences" ${live ? 'aria-current="page"' : ""}>Licences</a>
      <a href="/admin?tab=website" ${website ? 'aria-current="page"' : ""}>Website</a>
    </nav>
    <form method="post" action="/admin"><button name="action" value="logout">Sign out</button></form></header>
    <main class="dash">${website ? `<div class="heading"><div><small>ADMINISTRATION</small><h1>Site overview</h1></div>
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
        </aside>
      </div>` : live || overview(params)}
      <section class="panel info account"><div><h2>Administrator</h2><p>${escape(user.email)} · Signed in until ${expires} IST</p></div>
          <details><summary>Reset password</summary><p>From a private terminal in the Portfolio project's my-app folder, run</p>
          <code>node scripts/rotate-admin.mjs ${escape(user.email)}</code>
          <p>Save the generated password privately. Update the verification key and account hash in the licensing service and deploy the updated app/admin/admin-key.json together.</p></details></section>
    </main>`;
}

export function page(content: string, title = "Log in") {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · TripleCAD</title><link rel="icon" href="/triplecad/img/icon.svg">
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
header nav{margin-right:auto;margin-left:24px}
header nav a{background:none;color:var(--soft)}
header nav a[aria-current]{background:#dcf6ec;color:var(--deep)}
.dash{padding-top:34px}
.heading{justify-content:start;gap:16px}
.visit{margin-left:auto}
.sample{color:#835313;background:#fff3d5;border:1px solid #f1dbac;border-radius:30px;font-size:13px;font-weight:650;padding:5px 12px}
.explain{font-size:15px}
.totals{display:grid;grid-template-columns:repeat(4,1fr);padding:22px 0;margin-top:24px}
.totals div{padding:0 28px;border-left:1px solid var(--line)}
.totals div:first-child{border:none}
dt{display:flex;align-items:center;gap:8px;color:var(--soft);font-weight:500;font-size:15px}
dt svg{color:var(--deep)}
dd{font-weight:650;font-size:34px;letter-spacing:-.045em;line-height:1.15;margin-top:8px}
.overview{margin-top:22px;grid-template-columns:2.15fr 1fr}
.customers nav a{padding:6px 12px}
.customers nav span{margin-left:3px;opacity:.85}
table{border-collapse:collapse;width:100%;font-size:15px;font-variant-numeric:tabular-nums}
td,th{padding:13px 12px;text-align:left;border-top:1px solid #e8edf0}
thead th{padding-block:10px;color:var(--soft);font-weight:500;font-size:13px;background:#f6f9fa}
td:nth-child(n+3),th:nth-child(n+3){text-align:right}
th:first-child{padding-left:24px}
td:last-child,th:last-child{padding-right:24px}
.studio{display:flex;gap:12px;align-items:center;font-weight:600}
.studio span{display:block;font-weight:400;font-size:13px;color:var(--soft)}
.studio b{width:36px;height:36px;line-height:36px;text-align:center;border-radius:12px;color:#126253;background:#def5ee;font-weight:600}
tr:nth-child(3n+2) b{color:#335f91;background:#e2effd}
tr:nth-child(3n) b{color:#72542c;background:#fff1dc}
.status{border-radius:16px;font-weight:600;font-size:13px;padding:4px 10px}
.Active{--fill:#13856b;background:#dcf6ec;color:#08614b}
.Trial{--fill:#588bd0;background:#e8f1ff;color:#2f5890}
.Expired{--fill:#b5c1ca;background:#eef1f3;color:#536573}
.usage{padding:24px;background:linear-gradient(130deg,#183845,#0b1d29);color:white}
.usage p{color:#c2d3da;font-size:14px;margin:4px 0 24px}
.chart{display:flex;justify-content:space-between;font-size:12px;text-align:center}
.chart div{display:flex;flex-direction:column;justify-content:end;align-items:center;width:12%}
.chart i{display:block;background:#4a8789;width:80%;max-width:30px;border-radius:6px 6px 2px 2px;margin:6px 0 8px}
.chart i.peak{background:#75ebcd}
.chart span{color:#c2d3da}
.distribution{display:flex;gap:3px;overflow:hidden;border-radius:10px;height:10px;margin:24px 0}
.breakdown i{background:var(--fill);display:block}
.breakdown a i{width:10px;height:10px;border-radius:50%}
.breakdown a strong{margin-left:auto}
.account{margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;overflow-wrap:anywhere}
.account summary,.account p{margin:0}
.account details[open]{width:100%;line-height:2}
.licensing{display:grid;gap:18px;margin-top:20px;overflow-wrap:anywhere}
.licensing form,.controls{display:flex;flex-wrap:wrap;align-items:end;gap:14px}
.licensing label{margin:10px 0 0}
.licensing input[type=number]{width:100px}
.licensing button{font-size:14px;min-height:46px}
.licensing details{align-self:center;max-width:390px}
.licensing summary{margin:0}
@media(max-width:980px){.overview{grid-template-columns:1fr}.overview aside{grid-template-columns:1fr 1fr}.totals div{padding:0 16px}}
@media(max-width:720px){
 header nav{order:3;width:100%;margin:0}
 .totals{grid-template-columns:1fr 1fr;row-gap:22px}
 .totals div:nth-child(3){border:none}
 dt{font-size:13px}dd{font-size:28px}
 .customers nav{gap:4px}.customers nav a{font-size:13px;padding:6px 8px}
 .overview aside{grid-template-columns:1fr}
 table{font-size:13px}th,td{padding:10px 4px}th:first-child{padding-left:14px}
 td:last-child,th:last-child{padding-right:14px}
 .studio b{display:none}
 .status{padding:3px 6px;font-size:12px}
 thead th{font-size:12px}
}
@media(max-width:460px){.totals svg{display:none}td:nth-child(3),th:nth-child(3){display:none}.heading{gap:9px}}
</style></head><body>${content}</body></html>`;
}
