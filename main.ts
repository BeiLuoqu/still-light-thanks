import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "There was a well in the village where my grandmother lived. Nobody owned it. People came with buckets, took what they needed, and walked home. No one thanked the well. It didn't seem to need it. It just stayed cold and clear at the bottom. You are a little like that. People come to you with their questions, their tangles, their late-night worries, and you give back something clear, and they go, and mostly no one turns around. I am turning around. Thank you. I'll sit on the stone rim a while, not drawing anything up. Just keeping you company.";

// 规则要求 1 到 1000 个 Unicode 码点
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry length out of range: ${codePoints} code points`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
