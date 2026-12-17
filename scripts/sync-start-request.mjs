import fs from "node:fs";

const F = "src/components/DraPage.tsx";
let s = fs.readFileSync(F, "utf8");

const BT = String.fromCharCode(96);
const DOLLAR = String.fromCharCode(36);

const old = [
  '        const echo = page.querySelector("#selectedEcho");',
  "        if (echo?.firstChild) {",
  "          echo.firstChild.textContent = " +
    BT +
    "Selected: " +
    DOLLAR +
    '{card.dataset["service"]}, ' +
    DOLLAR +
    '{card.dataset["price"]}' +
    BT +
    ";",
  "        }",
].join("\n");

const extra = [
  "",
  "        // Carry the chosen return into the tax request form's service preselect.",
  '        const start = page.querySelector<HTMLAnchorElement>("a[data-start-request]");',
  "        if (start) {",
  '          const slug = card.dataset["slug"] || "not-sure";',
  "          start.setAttribute(" +
    '"href", ' +
    BT +
    "/tax-request?service=" +
    DOLLAR +
    "{slug}" +
    BT +
    ");",
  "        }",
].join("\n");

if (!s.includes(old)) throw new Error("anchor not found");
if (s.includes("data-start-request")) throw new Error("already applied");
s = s.replace(old, old + extra);
fs.writeFileSync(F, s);
console.log("OK: synced start-request link");
