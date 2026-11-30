import { readFileSync, writeFileSync } from "node:fs";
const f = "src/content/dra-pages.ts";
let s = readFileSync(f, "utf8");

// Insert extra overrides right after the last .dra-conv-dfy-btn:hover rule in the new CSS block.
// We target the specific string we wrote and append overrides after it.
const marker = '.dra-conv-dfy-btn:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,27,61,.4)}';
const extra =
marker +
'\n/* override legacy conv-panel rules */\n' +
'#main.credit-services .dra-conv-card{box-shadow:none!important}\n' +
'.dra-conv-grid.dra-conv-two{min-height:0;max-width:100%}\n' +
'.dra-conv-diy-btn,.dra-conv-dfy-btn{width:auto;max-width:none}\n' +
'.dra-conv-diy,.dra-conv-dfy{padding:6px 10px}\n' +
'.dra-conv-or-wrap{min-height:48px}\n';

if (!s.includes(marker)) throw new Error("marker not found — CSS not in expected state");
s = s.replace(marker + "\\n", extra + "\\n");
writeFileSync(f, s, "utf8");
console.log("patched. marker present:", s.includes(extra));