import { readFileSync } from "node:fs";
const required = ["API_URL", "NODE_ENV", "PORT"];
const lines = readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
const keys = new Set(lines.map((l) => JSON.parse(l).key as string));
const missing = required.filter((k) => !keys.has(k));
if (missing.length > 0) {
  console.log("--- schema\n+++ actual");
  for (const k of missing) console.log(`-${k}`);
  process.exit(1);
}