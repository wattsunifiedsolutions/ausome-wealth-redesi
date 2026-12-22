import re

with open("src/content/dra-pages.ts", "utf8") as f:
    text = f.read()

# Remove the incorrectly placed <style> block after line 156
bad_style_marker = "  },\n<style>\n/* ===== Resources: Pure Luxury Typographic Hero"
if bad_style_marker in text:
    # Find the end of this style block before "credit-repair": {
    cr_marker = '  "credit-repair": {'
    pos_bad = text.find(bad_style_marker)
    pos_cr = text.find(cr_marker, pos_bad)
    
    style_content = text[pos_bad + 5 : pos_cr].strip()
    # Remove the bad style block from after the object
    text = text[:pos_bad + 5] + text[pos_cr:]
    
    # Now find </main> inside the resources entry and put style_content right before </main>
    res_start = text.find("  resources: {")
    res_end = text.find('  "credit-repair": {', res_start)
    res_entry = text[res_start:res_end]
    
    main_end = res_entry.rfind("</main>")
    if main_end > 0:
        res_entry = res_entry[:main_end] + style_content + res_entry[main_end:]
        text = text[:res_start] + res_entry + text[res_end:]
        with open("src/content/dra-pages.ts", "w", encoding="utf8") as f:
            f.write(text)
        print("Fixed: style placed inside resources.html before </main>")
    else:
        print("Error: </main> not found in resources")
else:
    print("bad_style_marker not found")
