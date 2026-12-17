import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text message, sent by a houseplant that has gone a week without water.
// The joke is bureaucratic rather than weepy: after seven dry days the plant
// stops waiting politely and reports its owner missing, then describes him
// to the imaginary authorities with the one detail that really stings —
// he owns a watering can, he just treats it as home decor.
const line =
  "day 7: I filed a missing-persons report for you, described you as 'tall, forgetful, owns a watering can he treats as decor.'";

// The grader names the output directory through the environment. There is
// deliberately no fallback folder: if the variable is missing, failing
// loudly beats quietly writing somewhere the grader will never look.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

// The output directory may be owned by another user at grading time, so
// loosening its permissions is best-effort only and must never fail the run.
try {
  chmodSync(outDir, 0o755);
} catch {
  // Not ours to chmod; the write below is what matters.
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
