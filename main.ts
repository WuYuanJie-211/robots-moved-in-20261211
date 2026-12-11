import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Our kettle had already boiled at 6:02, the Roomba had mapped the hallway while we slept, and now the Bosch dishwasher will not start until somebody rates its last rinse cycle.";

if (line.length < 1 || line.length > 240 || line.includes("\n")) {
  throw new Error(`entry gate failed: ${line.length} chars`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);
