import re

with open("src/content/dra-pages.ts") as f:
    text = f.read()

def examine_page(key, next_key):
    start = text.find(f'  {key}: {{')
    if start < 0:
        start = text.find(f'  "{key}": {{')
    end = text.find(f'  {next_key}: {{', start)
    if end < 0:
        end = text.find(f'  "{next_key}": {{', start)
    entry = text[start:end]
    print(f"=== {key} ===")
    
    # Find all section tags
    sections = re.findall(r'<section[^>]*class=["\']([^"\']+)["\']', entry)
    print("Sections:", sections)
    
    # Search for hero markup
    hero_search = re.search(r'(<section[^>]*hero[^>]*>.*?</section>)', entry, re.DOTALL | re.IGNORECASE)
    if hero_search:
        print("Hero section snippet (first 1000 chars):")
        print(hero_search.group(1)[:1000])
    else:
        # Search for first section or header
        first_s = re.search(r'(<section[^>]*>.*?</section>)', entry, re.DOTALL)
        if first_s:
            print("First section snippet (first 1000 chars):")
            print(first_s.group(1)[:1000])

examine_page("tax-services", "thank-you")
examine_page("resources", "credit-repair")
