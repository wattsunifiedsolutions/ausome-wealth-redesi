import fs from "node:fs";
import ts from "typescript";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const sf = ts.createSourceFile(FILE, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function findEntry(pageKey) {
  let found = null;
  const visit = (node) => {
    if (found) return;
    if (ts.isPropertyAssignment(node)) {
      const nameNode = node.name;
      const keyText =
        ts.isStringLiteral(nameNode) || ts.isIdentifier(nameNode) ? nameNode.text : null;
      if (keyText === pageKey && ts.isObjectLiteralExpression(node.initializer)) {
        for (const prop of node.initializer.properties) {
          if (!ts.isPropertyAssignment(prop)) continue;
          const pn = prop.name;
          const pk = ts.isStringLiteral(pn) || ts.isIdentifier(pn) ? pn.text : null;
          if (pk === "html" && ts.isStringLiteral(prop.initializer)) {
            found = prop.initializer;
            return;
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
}

const lit = findEntry("book-a-consultation");
if (!lit) throw new Error("book-a-consultation html literal not found");
const decoded = lit.text;
const start = lit.getStart(sf);
const end = lit.getEnd();

console.log("literal span", start, end, "decoded len", decoded.length);
console.log("main idx", decoded.indexOf('<main id="main" class="dc-editorial">'));
let st = -1;
let n = 0;
while ((st = decoded.indexOf("<style>", st + 1)) !== -1) {
  n++;
  console.log("style #" + n + " @" + st);
}
console.log("footer idx", decoded.indexOf("<footer"));
console.log("--- 0..260 ---");
console.log(JSON.stringify(decoded.slice(0, 260)));
console.log("--- 4050..4200 ---");
console.log(JSON.stringify(decoded.slice(4050, 4200)));
