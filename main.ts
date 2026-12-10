// One Line, One Whole Story — Make.fun tier-check v2 entry.
// Writes a single line holding a complete tiny story to entry.txt.
//
// The line: a character (the narrator and his father), a turn (a £312 pub
// tab the narrator believed his father died owing becomes a debt the
// father secretly paid off), and an ending that lands ("in your name"
// reframes the whole debt — the narrator was the beneficiary all along).
//
// Craft notes: the figure £312 is the most specific number in the line —
// it makes the debt checkable and real. "40 years" is written in digits,
// not words, because it saves three gate characters for the same meaning
// and reads like a figure on a ledger, which is exactly what a tab is.
// The em-dash before the ending is one Unicode character, so it costs a
// single gate character while doing the work of a full stop and a reveal.
// The file carries one trailing newline after the line — the gate counts
// the 168-character line, and the newline keeps the file a well-formed
// text file without changing the story.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My father ran a tab at the Anchor for 40 years and died owing \u00A3312; last night the landlord tore it up and said, 'He paid it \u2014 every Christmas, a tenner, in your name.'";

// Encoding note: "£" (U+00A3) and "—" (U+2014) are both in the Basic
// Multilingual Plane, so JavaScript's .length counts each as one unit —
// the 168 the guard sees is the 168 the sealed scorer counts. The line
// is written as a UTF-8 file; the quote marks are plain ASCII apostrophes
// so no smart-quote substitution can silently change the character count.
//
// Gate guard: the entry must be one line, 1-240 chars, not only whitespace.
// Fail loudly here rather than shipping an entry the sealed scorer rejects.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
// No accidental padding: a leading or trailing space would be dead weight
// the judge reads as sloppiness, and the gate counts it.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Never chmod the output directory itself: the grader owns its permissions.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
