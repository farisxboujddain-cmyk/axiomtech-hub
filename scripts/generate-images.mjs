// Generates original navy placeholder artwork for each seeded project (no external assets).
import fs from "node:fs";
import path from "node:path";
const OUT = path.join(process.cwd(), "public", "projects");
fs.mkdirSync(OUT, { recursive: true });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const projects = [
  ["axiomtech-ai-hub", "AXIOMTECH AI Hub", "AI"],
  ["axiomtech-prompt-studio", "AXIOMTECH Prompt Studio", "PS"],
  ["orgaai", "OrgaAI", "OA"],
  ["kraken", "Kraken", "KR"],
  ["android-ai", "Android AI", "AA"],
  ["white-label-ai-library", "White-label AI Library", "WL"],
  ["axiomtech-web-services", "AXIOMTECH Web Services", "WS"],
  ["future-projects", "Future Projects", "FP"],
  ["axiomtech-company-hub", "AXIOMTECH Company Hub", "AX"],
];
for (const [slug, name, mark] of projects) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
<rect width="960" height="540" fill="#0b1f3a"/>
<rect x="48" y="48" width="864" height="444" rx="24" fill="none" stroke="#2f67a3" stroke-width="2"/>
<polygon points="480,140 600,230 480,320 360,230" fill="none" stroke="#dbeafe" stroke-width="6"/>
<polygon points="480,185 560,230 480,275 400,230" fill="#2563eb"/>
<text x="480" y="395" font-family="Arial,sans-serif" font-size="44" font-weight="700" fill="#ffffff" text-anchor="middle">${esc(name)}</text>
<text x="480" y="440" font-family="Arial,sans-serif" font-size="20" fill="#b3cdea" text-anchor="middle">AXIOMTECH · ${mark} · placeholder media</text>
</svg>`;
  fs.writeFileSync(path.join(OUT, slug + ".svg"), svg);
}
console.log("generated", projects.length, "project images");
