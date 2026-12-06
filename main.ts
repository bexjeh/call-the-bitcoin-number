import fs from "node:fs";
import path from "node:path";

const callText =
  "$41,300 at 00:00 UTC on 8 December 2026 — the $42,000 low has been tested twice in two days and is giving way under November's $6.2B of spot-ETF outflows, with no buyers defending $45,000.";

if (callText.length < 1 || callText.length > 280) {
  throw new Error(
    `call must fit the 1-280 character gate, but it is ${callText.length} characters`,
  );
}

const destination =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destination, { recursive: true });
const target = path.join(destination, "entry.txt");
fs.writeFileSync(target, callText, "utf8");
console.log(`call written (${callText.length} chars) to ${target}`);
