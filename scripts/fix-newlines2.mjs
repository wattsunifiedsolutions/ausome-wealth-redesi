import { readFileSync, writeFileSync } from "node:fs";
const f = "src/content/dra-pages.ts";
let s = readFileSync(f, "utf8");
const key = '"credit-resources": {';
const start = s.indexOf(key);
const end = s.indexOf("\n  },", start);
const block = s.slice(start, end);

// The block may contain literal newlines (bad). Re-encode: find html value and re-encode \n -> \\n.
const htmlKey = "html: ";
const hki = block.indexOf(htmlKey);
const hvs = hki + htmlKey.length;
if (block[hvs] !== "'") throw new Error("not single quoted: " + JSON.stringify(block.slice(hvs, hvs+5)));
const hem = "</main>'";
const hei = block.lastIndexOf(hem);
if (hei === -1) throw new Error("end marker not found");
const he = hei + hem.length;
const raw = block.slice(hvs, he);

// If raw contains a literal newline (not \\n), fix it: convert real \n -> \\n, real \r -> \\r, real \t -> \\t
// but preserve existing \\n etc.
function fix(literal) {
  let body = literal.slice(1, -1); // strip quotes
  // protect existing escapes
  body = body.replace(/\\\\/g, "\u0000");
  body = body.replace(/\\'/g, "\u0001");
  body = body.replace(/\\n/g, "\u0002");
  body = body.replace(/\\r/g, "\u0003");
  body = body.replace(/\\t/g, "\u0004");
  // now convert any real newlines/tabs
  body = body.replace(/\n/g, "\\n");
  body = body.replace(/\r/g, "\\r");
  body = body.replace(/\t/g, "\\t");
  // restore protected
  body = body.replace(/\u0000/g, "\\\\");
  body = body.replace(/\u0001/g, "\\'");
  body = body.replace(/\u0002/g, "\\n");
  body = body.replace(/\u0003/g, "\\r");
  body = body.replace(/\u0004/g, "\\t");
  return "'" + body + "'";
}

const fixed = fix(raw);
const newBlock = block.slice(0, hvs) + fixed + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(f, s, "utf8");

// verify
const out = readFileSync(f, "utf8");
const blk2 = out.slice(out.indexOf(key), out.indexOf("\n  },", out.indexOf(key)));
const hasRealNL = blk2.slice(blk2.indexOf("html: ")).includes("\n");
console.log("block has real newline after fix:", hasRealNL);

// transpile check
const ts = require("typescript");
const r = ts.transpileModule(out, {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
console.log("diagnostics:", r.diagnostics ? r.diagnostics.length : 0);