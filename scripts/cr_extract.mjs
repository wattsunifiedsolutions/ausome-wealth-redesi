import ts from "typescript";
import fs from "node:fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const sf = ts.createSourceFile("dra-pages.ts", src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

let entry = null;
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const name = node.name.getText(sf).replace(/^["']|["']$/g, "");
    if (name === "credit-repair") entry = node;
  }
  ts.forEachChild(node, visit);
}
visit(sf);

if (!entry) {
  console.log("NOT FOUND");
  process.exit(1);
}
const obj = entry.initializer;
const props = {};
for (const p of obj.properties) {
  if (ts.isPropertyAssignment(p)) {
    const key = p.name.getText(sf).replace(/^["']|["']$/g, "");
    const init = p.initializer;
    if (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) props[key] = init.text;
    else props[key] = "<<non-literal:" + ts.SyntaxKind[init.kind] + ">>";
  }
}
console.log("KEYS:", Object.keys(props).join(","));
for (const k of Object.keys(props)) console.log(k, "len=", props[k].length);
fs.writeFileSync("scripts/cr_now.html", props.html || "");
fs.writeFileSync("scripts/cr_now.css", props.css || "");
console.log("start line:", sf.getLineAndCharacterOfPosition(entry.getStart(sf)).line + 1);
console.log("end line:", sf.getLineAndCharacterOfPosition(entry.getEnd()).line + 1);
