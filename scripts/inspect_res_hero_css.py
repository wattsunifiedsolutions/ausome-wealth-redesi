import re

with open("src/content/dra-pages.ts") as f:
    text = f.read()

start = text.find("  resources: {")
end = text.find('  "credit-repair": {', start)
entry = text[start:end]

styles = re.findall(r'<style>(.*?)</style>', entry, re.DOTALL)
print(f"Number of style tags in resources: {len(styles)}")
for i, st in enumerate(styles):
    matches = [line for line in st.split(';') if 'rd2-hero' in line or 'flyer-pair' in line]
    if matches:
        print(f"\n--- Style block {i} (matches: {len(matches)}) ---")
        for m in matches[:10]:
            print("  ", m.strip())
