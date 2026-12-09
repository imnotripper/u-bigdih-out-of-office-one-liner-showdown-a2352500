// The Out-of-Office One-Liner Showdown — a make.fun program/v1 entry.
//
// The competition asks for ONE out-of-office auto-reply, 1-120 characters,
// that a real person would actually set: warm and human, with a laugh, in
// a voice specific enough to belong to someone, readable at a glance on a
// phone screen. The judge (z-ai/glm-5.3-flash, pairwise) weighs, in order:
// (1) it must be a one-line OOO auto-reply a person would actually set,
// (2) charms on first read, warm and human, the absent colleague feels
// present, (3) finds the laugh, dry or silly, without meanness and without
// straining, (4) a voice specific enough to belong to someone, not a
// generic template, (5) readable at a glance on a phone screen.
//
// The entry, chosen by a 10-candidate pairwise duel against that brief:
// the auto-reply itself is the joke — it is currently the most reliable
// member of the team, and it works for free. It won because it carries the
// biggest surprising turn of the field (the reply is not a deferral, it is
// a performance review of the auto-reply), it reads exactly like a real
// auto-reply someone would receive, its voice is a specific wry colleague
// rather than a template, and it uses none of the worn tropes (beach, tan,
// inbox zero, "back soon" with no turn, cat, fishing). The beaten
// candidates: the cat who marked everything as read (warm and funny, but
// the cat trope is well-worn and the turn is smaller), recharging my
// patience / "back soon, kinder" (warmest of the field, but the laugh is
// only a smirk), "filed under 'later'" (neat, thinner joke, less warm),
// "call someone else" (dry laugh, but borders on mean — the brief rules
// that out), "no Wi-Fi and no regrets" (charming, mild laugh, tan is a
// mild cliche), "deliberately unreachable" (warm, no real laugh),
// "gone fishing — literally, there is a lake" (fresh turn on the oldest
// OOO cliche in the book), the inbox-on-holiday line (warm, no turn),
// the plants-watering-themselves line (warm, gentle, no laugh).
//
// This program's whole job is to emit that one line to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-120
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "I'm away. My auto-reply is currently the most reliable member of the team, and it works for free. Back soon.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-120 characters of UTF-8 text, not only whitespace, and it
// must be exactly one line with no trailing newline, so the judge reads
// the single line the brief describes. Character count is measured in
// Unicode code points, matching how the gate reads the file.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry fails the 1-120 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line, found a newline");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must be a single line, found a carriage return");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
