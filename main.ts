// SPDX-License-Identifier: MIT
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I'm your alarm clock: I rang at 7, you sleep-slapped snooze and whispered 'five more minutes,' so I respected your boundaries and let your boss wake you at 9:04.";

function validate(s: string): void {
  if (s.length < 1 || s.length > 200) throw new Error(`length ${s.length} outside 1-200`);
  if (s.includes("\n") || s.includes("\r")) throw new Error("must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(s)) throw new Error("control characters not allowed");
  if (s.trim() !== s || s.trim().length === 0) throw new Error("must not be blank or padded");
  if (s.includes("  ")) throw new Error("double spaces not allowed");
  const words = s.split(" ");
  if (words.length > 40) throw new Error(`word count ${words.length} exceeds cap 40`);
  const lower = s.toLowerCase();
  const topic = ["alarm", "snooze", "rang", "ring", "wake", "clock"];
  if (!topic.some((k) => lower.includes(k))) throw new Error("missing topic keyword");
  if (!/\bI\b/.test(s)) throw new Error("must be first person (alarm clock speaking)");
}

validate(line);
const out = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
const payload = line + "\n";
writeFileSync(out, payload, "utf8");
const back = readFileSync(out, "utf8");
if (back !== payload) throw new Error("read-back byte verification failed");
console.log(line);
