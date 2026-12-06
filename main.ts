import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: ETF outflows are the causal driver, thin weekend books amplify
// the $47,000 break, and the $45,000-$45,800 shelf sizes the landing zone —
// so $45,640 is a ~2.9% slip below support, not a capitulation low.
const ENTRY =
  "Bitcoin will trade at $45,640 at 00:00 UTC on 8 December 2026 because $380M of spot-ETF outflows into thin weekend liquidity will break $47,000 support, trigger stop-losses, and leave dip buyers defending only the $45,000-$45,800 shelf.";

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 code points, got ${length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim() || text.trim().length === 0) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
  if (!/\$\d{2},\d{3}/.test(text)) {
    throw new Error("entry must state a definite dollar price");
  }
}

validate(ENTRY);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
