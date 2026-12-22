with open("src/content/dra-pages.ts", "r", encoding="utf-8") as f:
    text = f.read()

start = text.find("  resources: {")
end = text.find('  "credit-repair": {', start)
res = text[start:end]

with open("/tmp/resources_entry.txt", "w", encoding="utf-8") as out:
    out.write(res)

print("Saved resources entry, length:", len(res))
