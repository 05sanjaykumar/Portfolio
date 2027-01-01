// Illustrative records only. Do not use this fixture for billing or access control.
type Studio = {
  name: string;
  city: string;
  status: "Active" | "Trial" | "Expired";
  payment: number;
  credits: number[];
};
const studios: Studio[] = [
  { name: "Aster Studio", city: "Chennai", status: "Active", payment: 1499, credits: [12, 8, 20, 10, 17, 8, 4] },
  { name: "Blue Oak Plans", city: "Coimbatore", status: "Trial", payment: 0, credits: [0, 0, 0, 2, 5, 1, 2] },
  { name: "Contour Works", city: "Kochi", status: "Active", payment: 999, credits: [10, 23, 10, 12, 24, 10, 3] },
  { name: "Dune Architects", city: "Bengaluru", status: "Active", payment: 1499, credits: [6, 22, 15, 31, 36, 29, 17] },
  { name: "Elm Design", city: "Madurai", status: "Expired", payment: 0, credits: [8, 6, 0, 0, 0, 0, 0] },
  { name: "Field & Form", city: "Hyderabad", status: "Trial", payment: 0, credits: [0, 3, 6, 4, 1, 2, 4] },
  { name: "Grove Engineers", city: "Salem", status: "Active", payment: 999, credits: [17, 11, 8, 19, 25, 18, 17] },
  { name: "Halo Spaces", city: "Pune", status: "Active", payment: 999, credits: [5, 14, 6, 22, 7, 4, 3] },
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const daily = days.map((_, i) => sum(studios.map(s => s.credits[i])));
const money = (value: number) => "₹" + value.toLocaleString("en-IN");
const filters = ["All", "Active", "Trial", "Expired"];
const count = (status: string) => studios.filter(s => status === "All" || s.status === status).length;

function metric(label: string, value: string | number, path: string) {
  return `<div><dt><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${label}</dt><dd>${value}</dd></div>`;
}

export function overview(params: URLSearchParams) {
  const filter = filters.find(f => f === params.get("status")) || "All";
  const rows = studios.filter(s => filter === "All" || s.status === filter);
  const peak = Math.max(...daily);
  return `<div class="heading">
    <h1>Dashboard</h1><span class="sample">Demo data</span>
  </div>
  <p class="explain">Sample businesses and activity for one week. No live accounts or payments are shown.</p>
  <dl class="panel totals">
    ${metric("Customers", studios.length, "M3 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M9.5 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7M16 4a3 3 0 0 1 0 6M18 14q4 1 3 6")}
    ${metric("Active licences", count("Active"), "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6")}
    ${metric("AI credits used", sum(daily), "M10 3Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-10ZM19 2v6M16 5h6")}
    ${metric("Payments received", money(sum(studios.map(s => s.payment))), "M5 4h14M5 9h14M8 4c9 0 9 10 0 10H6l9 7")}
  </dl>
  <div class="grid overview">
    <section class="panel customers">
      <div class="bar"><h2>Customers</h2><nav aria-label="Filter customers by licence">
        ${filters.map(f=>`<a href="/admin?status=${f}" ${f===filter?'aria-current="true"':""}>${f} <span>${count(f)}</span></a>`).join("")}
      </nav></div>
      <table aria-label="Sample customers"><thead><tr><th>Business</th><th>Licence</th><th>AI credits used</th><th>Paid</th></tr></thead>
      <tbody>${rows.map(s=>`<tr><th scope="row"><div class="studio"><b aria-hidden="true">${s.name[0]}</b><div>${s.name.replaceAll("&","&amp;")}<span>${s.city}</span></div></div></th>
        <td><span class="status ${s.status}">${s.status}</span></td>
        <td>${sum(s.credits)}</td><td>${money(s.payment)}</td></tr>`).join("")}</tbody></table>
    </section>
    <aside>
      <section class="panel usage">
        <h2>AI credit usage</h2><p>Across all customers</p>
        <div class="chart">${daily.map((n,i)=>`<div><strong>${n}</strong><i style="height:${Math.round(118*n/peak)}px" class="${n===peak?"peak":""}"></i><span>${days[i]}</span></div>`).join("")}</div>
      </section>
      <section class="panel info breakdown">
        <h2>Licence status</h2>
        <div class="distribution" aria-hidden="true">${filters.slice(1).map(f=>`<i class="${f}" style="flex:${count(f)}"></i>`).join("")}</div>
        ${filters.slice(1).map(f=>`<a href="/admin?status=${f}"><i class="${f}"></i>${f}<strong>${count(f)}</strong></a>`).join("")}
      </section>
    </aside>
  </div>`;
}
