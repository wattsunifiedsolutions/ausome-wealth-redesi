import fs from "fs";

const FILE = "src/components/DraPage.tsx";
let src = fs.readFileSync(FILE, "utf8");

const importAnchor = 'import { ServicesMenu } from "./ServicesMenu";';
if (!src.includes(importAnchor)) {
  console.log("ERR: import anchor missing");
  process.exit(1);
}
if (!src.includes("installTaxBookScroll")) {
  src = src.replace(
    importAnchor,
    importAnchor + '\nimport { installTaxBookScroll } from "../lib/tax-book-scroll";',
  );
}

const effectAnchor = `    root.addEventListener("change", scrollToCalendar);
    return () => root.removeEventListener("change", scrollToCalendar);
  }, [name]);`;
if (!src.includes(effectAnchor)) {
  console.log("ERR: effect anchor missing");
  process.exit(1);
}
const effect = `${effectAnchor}

  // Tax page: booking CTAs scroll smoothly to the in-page calendar (#book-tax).
  useEffect(() => {
    if (name !== "tax-services") return;
    const root = pageRef.current;
    if (!root) return;
    return installTaxBookScroll(root);
  }, [name]);`;

if (!src.includes("installTaxBookScroll(root)")) {
  src = src.replace(effectAnchor, effect);
}

fs.writeFileSync(FILE, src);
const v = fs.readFileSync(FILE, "utf8");
console.log("import added:", v.includes('from "../lib/tax-book-scroll"'));
console.log("effect added:", v.includes("installTaxBookScroll(root)"));
