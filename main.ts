// Placard from 3026 — make.fun bounty entry.
// Writes one deadpan museum wall card to /output/entry.txt.
// Node 22, standard library only. No network, no secrets, no reads
// outside this repository. Deterministic: the same text every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PLACARD =
  "The microwave oven, in every 2026 kitchen, was a steel box that cooked food with invisible waves and then beeped to announce it was finished, beeping again and again at patient intervals until a human opened the door out of spite, by which time the food was cold.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PLACARD, "utf8");
