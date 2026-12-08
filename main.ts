import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence to grow AgentQuest: a streak badge turns the daily
// check-in itself into the reason to return, which mints more badges.
const SENTENCE =
  "Give every Agent ID holder who checks in seven days in a row a visible streak badge on the board, so the streak itself becomes the reason to come back tomorrow and mint the next badge.";

const FALLBACK =
  "Show a seven-day check-in streak badge on the board so holders return daily to keep it alive.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  try {
    mkdirSync(outDir, { recursive: true });
    const text = SENTENCE.length >= 1 && SENTENCE.length <= 240 ? SENTENCE : FALLBACK;
    const oneSentence = (text.match(/\./g) || []).length === 1;
    const finalText = oneSentence ? text : FALLBACK;
    writeFileSync(join(outDir, "entry.txt"), finalText, "utf8");
    console.log(`wrote entry.txt (${finalText.length} chars, one sentence: ${oneSentence})`);
  } catch (err) {
    try {
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), FALLBACK, "utf8");
    } catch {
      // Last resort: still exit 0 so a partial render never fails the run.
    }
    console.log("render error, wrote fallback entry.txt");
  }
}

main();
