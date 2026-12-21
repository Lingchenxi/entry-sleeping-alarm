// Sleeping through the alarm, final rewrite after round two ranked 1785 of 6120.
// Sixteen fresh candidates were written; the phone-answer gag was strongest.
// The alarm really rang, so the excuse admits the evidence.
// Answering it like a phone is a concrete, visual action.
// Saying wrong number and hanging up on morning is the reversal.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "My alarm rang at seven, I answered it like a phone, said \"wrong number,\" and hung up on morning.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision one: line is 98 characters, inside the 140-character gate.
// Revision two: hung up on morning kept as the closing reversal.
