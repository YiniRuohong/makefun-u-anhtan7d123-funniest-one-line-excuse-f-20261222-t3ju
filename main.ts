import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1) problems.push("entry is empty");
  if (text.length > 199) problems.push(`entry is ${text.length} characters, max is 199`);
  if (/\s$/.test(text)) problems.push("entry has trailing whitespace");
  return problems;
}

const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const problems = validateEntry(SENTENCE);

if (problems.length > 0) {
  console.error(`invalid entry: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, SENTENCE + "\n", "utf8");
console.log(`wrote ${target} (${SENTENCE.length} characters)`);
