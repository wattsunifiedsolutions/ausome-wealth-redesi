import ts from "typescript";
import fs from "fs";
const file = "src/content/dra-pages.ts";
const src = ts.createSourceFile(
  file,
  fs.readFileSync(file, "utf8"),
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TS,
);
function nameOf(n) {
  if (!n) return null;
  if (ts.isStringLiteral(n) || ts.isIdentifier(n)) return n.text;
  return null;
}
const want = process.argv[2];
const out = {};
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const key = nameOf(node.name);
    if (key && ts.isObjectLiteralExpression(node.initializer)) {
      for (const p of node.initializer.properties) {
        if (ts.isPropertyAssignment(p) && nameOf(p.name) === "html") {
          const init = p.initializer;
          if (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) {
            out[key] = init.text;
          }
        }
      }
    }
  }
  ts.forEachChild(node, visit);
}
visit(src);
fs.writeFileSync(`scripts/${want}_decoded.html`, out[want] ?? "");
console.log(want, "len", (out[want] ?? "").length);
