import re

with open("/tmp/resources_entry.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Find rd2-hero
m_hero = re.search(r'(<section class="rd2-hero".*?</section>)', text, re.DOTALL)
if m_hero:
    print("=== HERO MARKUP ===")
    print(m_hero.group(1))

# Find rd2-products
m_prod = re.search(r'(<section class="rd2-products".*?</section>)', text, re.DOTALL)
if m_prod:
    print("\n=== PRODUCTS MARKUP ===")
    print(m_prod.group(1))

# Find rd2-paths or bottom band
m_paths = re.search(r'(<section class="[^"]*rd2-paths[^"]*".*?</section>)', text, re.DOTALL)
if m_paths:
    print("\n=== PATHS / CTA BAND MARKUP ===")
    print(m_paths.group(1))
