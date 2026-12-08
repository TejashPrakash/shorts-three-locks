// Writes the entry document to /output/entry.txt (or MAKEFUN_OUTPUT_DIR). Never fails the run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `TITLE: The 3-Lock AI Shorts Formula

1. HOOK LOCK (0:00-0:02)
Opening frame: the phone alarm screen at 06:00, 4% battery, timestamp visible.
First on-screen line: "My AI made money while I slept. It also did something I can't explain."
First spoken line: "I let an AI farm a testnet overnight - here is the timestamp."
Open loop planted: "one thing it did at 03:30 that I still can't explain."
Rules: one screen or one face, no logo intro, first word is a number or a verb, never "in this video".

2. CAPTION LOCK
Word-by-word captions, all caps, 3-5 words per screen, Inter Black 84 px, centred at 68% of frame height, white with a 2 px black stroke and an 80% shadow.
Highlight colour: one only, #7CFF4F. Highlight numbers, outcome verbs ("made", "lost", "drained") and the 03:30 line, one emphasis per beat, so the eye lands on the claim and never the filler.

3. RETENTION LOCK (30 s, 8 beats)
0:00-0:02 hook frame + line.
0:02-0:05 alarm and balance: "06:00. Balance: $4.12, up from $3.90."
0:05-0:09 beat 2a: "02:00 - it found a faucet and claimed 3 tokens."
0:09-0:13 beat 2b: "03:30 - it bridged to a testnet I never told it about." (re-hook: the mystery)
0:13-0:17 beat 2c: "05:00 - it paid gas from a wallet I never funded."
0:17-0:22 what went wrong: "It also farmed the wrong chain for 40 minutes. Forty minutes of nothing."
0:22-0:26 the balance now: "Now: $19.80. Tomorrow I let it keep the keys."
0:26-0:30 payoff and loop: "Tomorrow: what happens when it can sign by itself?" hard cut to the 0:00 alarm frame.
Re-hooks at 0:09 and 0:17; every beat is one sentence, one visual, under four seconds.

4. TOOL CHAIN AND SETTINGS
Script: a frontier text model, temperature 0.7, 120-word cap, cut down to the 8 beats above.
Stills: an image model, 9:16 at 1080x1920, one still per beat, 4% push-in in the edit.
Voice: ElevenLabs Turbo v2.5, stability 45, similarity 80, speed 1.05.
Captions: CapCut auto-captions at confidence 0.9, then the manual highlight pass above.
Edit: 30 fps, hard cuts only, audio bed limited to -14 LUFS, one SFX at each beat start.

5. SERIES CARRY
Hook: same opening template every day - timestamp, number, one withheld fact.
Caption: same font, colour and highlight rule; only the highlighted words change.
Retention: same 8-beat skeleton and the same 0:26 tomorrow-promise, so subscribers learn the rhythm and stay for the payoff.
One formula, three locks, rerun tomorrow with a new number.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
  console.log(`TITLE: The 3-Lock AI Shorts Formula`);
  console.log(`Lines: ${ENTRY.trimEnd().split("\n").length} | Bytes: ${Buffer.byteLength(ENTRY, "utf8")}`);
  console.log(`Written: ${outFile}`);
} catch (err) {
  console.error(`Write failed: ${(err as Error).message}`);
}

process.exit(0);
