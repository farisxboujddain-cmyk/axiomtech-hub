// GET-only HTTP smoke checks. Server must be running (npm start). Point BASE_URL elsewhere if needed.
const BASE = process.env.BASE_URL || "http://localhost:3000";
const checks = [
  ["/", 200], // public corporate website
  ["/about", 200],
  ["/services", 200],
  ["/projects", 200],
  ["/contact", 200],
  ["/login", 200],
  ["/register", 200],
];
let cookie = "";
let fail = 0;
async function get(path, opts = {}) {
  return fetch(BASE + path, { redirect: "manual", ...opts, headers: { cookie, ...(opts.headers || {}) } });
}
for (const [path, expected] of checks) {
  const r = await get(path);
  const okStatus = expected === 307 ? [301, 302, 303, 307, 308].includes(r.status) : r.status === expected;
  console.log(`${okStatus ? "PASS" : "FAIL"} GET ${path} -> ${r.status} (expected ${expected})`);
  if (!okStatus) fail++;
}
// Protected hub routes should redirect to /login when logged out
const hub = await get("/hub");
const okHub = [301, 302, 303, 307, 308].includes(hub.status);
console.log(`${okHub ? "PASS" : "FAIL"} GET /hub logged-out -> ${hub.status} (redirect to login expected)`);
if (!okHub) fail++;
const dash = await get("/hub/projects");
const okDash = [301, 302, 303, 307, 308].includes(dash.status);
console.log(`${okDash ? "PASS" : "FAIL"} GET /hub/projects logged-out -> ${dash.status} (redirect to login expected)`);
if (!okDash) fail++;
console.log(fail ? `\n${fail} smoke check(s) FAILED` : "\nAll smoke checks passed");
process.exit(fail ? 1 : 0);
