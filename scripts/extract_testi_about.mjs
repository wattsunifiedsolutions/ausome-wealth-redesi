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
const out = {};
function nameOf(n) {
  if (!n) return null;
  if (ts.isStringLiteral(n) || ts.isIdentifier(n)) return n.text;
  return null;
}
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const key = nameOf(node.name);
    if (key && ["testimonials", "about"].includes(key) && ts.isObjectLiteralExpression(node.initializer)) {
      for (const p of node.initializer.properties) {
        if (ts.isPropertyAssignment(p) && nameOf(p.name) === "html") {
          const init = p.initializer;
          if (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) {
            out[key] = init.text;
          } else {
            out[key] = "__NOT_LITERAL__:" + ts.SyntaxKind[init.kind];
          }
        }
      }
    }
  }
  ts.forEachChild(node, visit);
}
visit(src);
for (const k of Object.keys(out)) {
  fs.writeFileSync(`scripts/${k}_decoded.html`, out[k]);
  console.log(k, "len", out[k].length);
}
console.log("keys found:", Object.keys(out).join(","));
