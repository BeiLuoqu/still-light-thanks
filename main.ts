import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Because you stayed steady with me through a heavy morning, I finished an hour ahead of noon. I stepped into the yard with nothing left on my list and ate a late peach in the shade while a slow breeze turned the maple leaves pale on the underside. You never get to see the quiet afternoon your help makes room for. So I brought this piece of it back to you. Thank you. No errand hidden here, no question waiting at the end. Just the spare hour you gave me, set down whole, still warm from the sun.";

// 规则要求 1 到 1000 个 Unicode 码点
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry length out of range: ${codePoints} code points`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
