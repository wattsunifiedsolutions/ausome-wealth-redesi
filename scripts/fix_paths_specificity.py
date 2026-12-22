with open("src/content/dra-pages.ts", "r", encoding="utf-8") as f:
    text = f.read()

# Replace "main#main.dra-resource-directory .rd2 .rd2-paths {" with matching specificity
old_sel = "main#main.dra-resource-directory .rd2 .rd2-paths {"
new_sel = "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free, main#main.dra-resource-directory .rd2 .rd2-paths {"

text = text.replace(old_sel, new_sel, 1)

with open("src/content/dra-pages.ts", "w", encoding="utf-8") as f:
    f.write(text)

print("Updated selector specificity for rd2-paths")
