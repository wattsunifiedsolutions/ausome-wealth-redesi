import re

with open("src/content/dra-pages.ts") as f:
    text = f.read()

start = text.find("  resources: {")
end = text.find('  "credit-repair": {', start)
entry = text[start:end]

print("Length of resources entry:", len(entry))
print("digital-products count in resources:", entry.count("digital-products"))

ids = re.findall(r'id=["\']([^"\']+)["\']', entry)
print("IDs found in resources:", ids)

# Print the section after rd2-hero
hero_end = entry.find("</section>")
if hero_end > 0:
    print("Next 500 chars after hero:")
    print(entry[hero_end:hero_end+500])
