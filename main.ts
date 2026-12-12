// Your Wallet the Day After Payday: One Honest Line
// Entry for make.fun bounty u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.
// Writes exactly one line (at most 200 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Yesterday I was a savings account; then rent, a $74 Steam sale, and my cousin's wedding envelope turned me into a loyalty card with 38 cents and confidence.";

// Gate checked locally with ./test.sh: 156 of 200 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
