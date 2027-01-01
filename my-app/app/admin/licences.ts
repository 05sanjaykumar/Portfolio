// Only public project gateway credentials. The Edge Function independently verifies
// each admin session before allowing any access to the private licensing schema.
const url = "https://ubbxwhxmklsbzimwiykj.supabase.co/functions/v1/triplecad-licensing";
const gateway = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InViYnh3aHhta2xzYnppbXdpeWtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MjM0NjcsImV4cCI6MjExNDI5OTQ2N30.e5TJMFUTMybujfu7oK07LKD4cqu94pzPbONahjHM8II";
const apiKey = "sb_publishable_a8A2c5iO2qtX5SEqUyDXXQ_voeU0iuf";
const escape = (s:string) => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");

type RecordRow = {
  id: string; label: string; suffix: string; expires_at: string;
  suspended: boolean; bound: boolean; last_seen: string | null;
};
const date = (iso:string) => new Date(iso).toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata", dateStyle:"medium", timeStyle:"short"
});

async function service(session: string, payload: object) {
  const result = await fetch(url, {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000),
    headers: { apikey: apiKey, authorization: "Bearer " + gateway,
      "content-type": "application/json", "x-triplecad-session": session },
    body: JSON.stringify(payload),
  });
  if (!result.ok) throw new Error("Licensing unavailable");
  return result.json();
}

export async function change(session: string, form: URLSearchParams) {
  const op = form.get("action") || "";
  if (!["issue","reissue","suspend","resume","renew"].includes(op)) throw new Error("Invalid action");
  return service(session, { op, label: form.get("label"), days: Number(form.get("days")), id: form.get("id") });
}

const days = '<label>Days<input type="number" name="days" value="30" min="1" max="3650" required></label>';
function row(r: RecordRow) {
  const expired = Date.parse(r.expires_at) <= Date.now();
  const status = r.suspended ? "Suspended" : expired ? "Expired" : "Active";
  const id = `<input type="hidden" name="id" value="${escape(r.id)}">`;
  return `<section class="panel info">
    <div class="heading"><h2>${escape(r.label)}</h2><span class="status ${status === "Active" ? "Active" : "Expired"}">${status}</span></div>
    <p>Key ending ${escape(r.suffix)} · ${r.bound ? "1 of 1 device" : "Awaiting activation"} · Expires ${date(r.expires_at)} IST</p>
    ${r.last_seen ? `<p>Last check · ${date(r.last_seen)} IST</p>` : ""}
    <div class="controls">
      <form method="post" action="/admin">${id}${days}<button name="action" value="renew">Extend licence</button></form>
      <form method="post" action="/admin">${id}<button name="action" value="${r.suspended?"resume":"suspend"}">${r.suspended?"Resume":"Suspend"}</button></form>
      <details><summary>Move device or replace key</summary>
        <p>The old key will stop working online. A previously activated device may still work offline for up to seven days.</p>
        <form method="post" action="/admin">${id}<button name="action" value="reissue">Replace key and release device</button></form>
      </details>
    </div></section>`;
}

export async function licences(session: string) {
  let rows: RecordRow[];
  try {
    rows = await service(session, {op:"list"});
  } catch {
    return '<section class="panel info"><h2>Licences unavailable</h2><p>Please log in again or retry later.</p></section>';
  }
  return `<div class="heading"><h1>Licences</h1><span class="status Active">Live</span></div>
    <p>These keys activate the licensed desktop build. Each key covers one computer. Offline access ends after seven days or at expiry, whichever comes first. Suspension takes effect on the next online check.</p>
    <div class="licensing">
      <section class="panel info"><h2>Issue a licence</h2>
        <form method="post" action="/admin">
          <label>Customer reference<input name="label" required maxlength="80" pattern=".*\\S.*" placeholder="e.g. Studio 01"></label>
          ${days}<button name="action" value="issue">Generate key</button>
        </form>
        <p>Time starts when you issue the key. Save it when shown. No payment is collected.</p>
      </section>
      <h2>Issued licences (${rows.length})</h2>
      ${rows.map(row).join("") || "<p>No licences issued yet.</p>"}
    </div>`;
}

export function receipt(key?:string) {
  return `<main class="dash"><section class="panel info">
    ${key ? `<h1>Licence key ready</h1><p>Copy this key now and send it privately to the customer. You can only view it once.</p><code style="user-select:all;overflow-wrap:anywhere">${escape(key)}</code>
      <p>Open the licensed TripleCAD app, paste the key and select Activate.</p>`
    : "<h1>Couldn’t confirm this change</h1><p>Check the list before retrying. Replace the key if the licence was issued but the key was lost.</p>"}
    <a href="/admin?tab=licences">Back to licences →</a>
  </section></main>`;
}
