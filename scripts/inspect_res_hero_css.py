import re

with open("/tmp/resources_entry.txt", "r", encoding="utf-8") as f:
    text = f.read()

styles = re.findall(r'<style>(.*?)</style>', text, re.DOTALL)
print(f"Found {len(styles)} style tags in resources")
for i, s in enumerate(styles):
    if "rd2-hero" in s or "rd2-paths" in s or "rd2-product" in s or "Pure Luxury" in s:
        print(f"\n--- Style block {i} (len {len(s)}) ---")
        print(s[:2000])
