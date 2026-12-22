with open("src/content/dra-pages.ts", "r", encoding="utf-8") as f:
    text = f.read()

old_eb = """main#main.dra-resource-directory .rd2 .rd2-paths .rd2-eyebrow {
  font: 700 12px/1.4 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.18em !important;
  text-transform: uppercase !important;
  color: #d6b783 !important;
  margin: 0 auto 8px !important;
  display: block !important;
  text-align: center !important;
}"""

new_eb = """main#main.dra-resource-directory .rd2 .rd2-paths .rd2-eyebrow {
  font: 700 12.5px/1.4 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.18em !important;
  text-transform: uppercase !important;
  color: #d6b783 !important;
  margin: 0 auto 10px !important;
  display: inline-block !important;
  width: auto !important;
  border: none !important;
  border-bottom: none !important;
  padding: 0 !important;
  text-align: center !important;
}"""

if old_eb in text:
    text = text.replace(old_eb, new_eb)
    with open("src/content/dra-pages.ts", "w", encoding="utf-8") as f:
        f.write(text)
    print("Fixed eyebrow border in dra-pages.ts")
else:
    print("Warning: old_eb not found verbatim")
