// GET-only HTTP smoke checks. Server must be running (npm start). Point BASE_URL elsewhere if needed.
const BASE = process.env.BASE_URL || "http://localhost:3000";
const checks = [
  ["/login", 200],
  ["/register", 200],
  ["/", 307], // unauthenticated -> redirect to /login (Next may send 307)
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
// Sign in as seeded admin via the login Server Action is not GET-able; verify protected pages
// redirect when logged out, and rely on the action flow being exercised by Vitest + manual check.
const dash = await get("/projects");
const okDash = [301, 302, 303, 307, 308].includes(dash.status);
console.log(`${okDash ? "PASS" : "FAIL"} GET /projects logged-out -> ${dash.status} (redirect to login expected)`);
if (!okDash) fail++;
console.log(fail ? `\n${fail} smoke check(s) FAILED` : "\nAll smoke checks passed");
process.exit(fail ? 1 : 0);
