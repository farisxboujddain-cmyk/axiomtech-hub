export function parseTechServer(raw: string): string[] {
  try { const v = JSON.parse(raw); return Array.isArray(v) ? v.map(String).filter(Boolean) : []; }
  catch { return raw.split(",").map((s) => s.trim()).filter(Boolean); }
}
