import { readdirSync, readFileSync, writeFileSync, statSync } from "fs";
import { join } from "path";

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    if (!name.endsWith(".json")) continue;
    const buf = readFileSync(p);
    if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
      writeFileSync(p, buf.subarray(3));
      console.log(`stripped BOM: ${p}`);
    }
  }
}

const roots = ["data", "app"];
for (const r of roots) {
  try { walk(r); } catch { /* missing dir */ }
}