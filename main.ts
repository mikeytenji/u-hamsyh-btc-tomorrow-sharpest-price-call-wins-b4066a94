import * as fs from "fs";
import * as path from "path";

const ENTRY = "Tomorrow BTC falls back to $44,000 as record $1.8B weekly ETF outflows keep selling into Wednesday's Fed hike. Invalidated above $50,000.";
const NEWLINE = String.fromCharCode(10);

if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error("entry length out of range");
}

if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace only");
}

for (const ch of ENTRY) {
  const code = ch.codePointAt(0) as number;
  if ((code < 32 && code !== 10) || code === 127) {
    throw new Error("control character in entry");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outEnv = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outDir = path.isAbsolute(outEnv) ? outEnv : path.join(botDir, outEnv);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + NEWLINE, "utf8");
fs.chmodSync(path.join(outDir, "entry.txt"), 0o644);
process.stdout.write(ENTRY + NEWLINE);
