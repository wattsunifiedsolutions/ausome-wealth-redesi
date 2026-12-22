with open("src/content/dra-pages.ts", "r", encoding="utf-8") as f:
    text = f.read()

# 1. Replacement HTML
old_html = '<ul class="ab-v3-facts" aria-label="Company details"><li>7+ Years<br>Experience</li><li>Buford, GA</li><li>Nationwide<br>Virtual</li></ul>'

new_html = (
    '<div class="ab-v3-facts-wrap">'
    '<div class="ab-facts-trim ab-facts-trim--top" aria-hidden="true">'
    '<svg viewBox="0 0 1000 18" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M0 11 H1000" stroke="#c29b53" stroke-width="1"/>'
    '<path d="M12 17 C22 13 32 6 42 4 H958 C968 6 978 13 988 17" stroke="#c29b53" stroke-width="1.4"/>'
    '</svg>'
    '</div>'
    '<ul class="ab-v3-facts" aria-label="Company details">'
    '<li class="ab-v3-fact-item">'
    '<span class="ab-v3-fact-val">7+ Years</span>'
    '<span class="ab-v3-fact-lbl">EXPERIENCE</span>'
    '</li>'
    '<li class="ab-v3-fact-item">'
    '<span class="ab-v3-fact-val">Buford, GA</span>'
    '<span class="ab-v3-fact-lbl">HEADQUARTERS</span>'
    '</li>'
    '<li class="ab-v3-fact-item">'
    '<span class="ab-v3-fact-val">Nationwide</span>'
    '<span class="ab-v3-fact-lbl">VIRTUAL SERVICES</span>'
    '</li>'
    '</ul>'
    '<div class="ab-facts-trim ab-facts-trim--bottom" aria-hidden="true">'
    '<svg viewBox="0 0 1000 18" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M12 1 C22 5 32 12 42 14 H958 C968 12 978 5 988 1" stroke="#c29b53" stroke-width="1.4"/>'
    '<path d="M0 7 H1000" stroke="#c29b53" stroke-width="1"/>'
    '</svg>'
    '</div>'
    '</div>'
)

if old_html not in text:
    raise Exception("Could not find old_html in dra-pages.ts")

text = text.replace(old_html, new_html, 1)
print("Replaced stats HTML successfully")

# 2. Add targeted CSS inside about page
about_pos = text.find("about: {")
about_end = text.find("  },\n  contact: {", about_pos)

# CSS to inject into about page
new_css = """<style>
/* About: Stats Bar on Ivory with Antique Bronze Labels */
#main .ab-v3-facts-wrap {
  width: 100% !important;
  max-width: 720px !important;
  margin: 32px auto 0 !important;
  position: relative !important;
}
#main .ab-facts-trim {
  width: 100% !important;
  height: 14px !important;
  display: block !important;
  line-height: 0 !important;
}
#main .ab-facts-trim svg {
  width: 100% !important;
  height: 100% !important;
  display: block !important;
}
#main section.ab-v3-story .ab-v3-facts,
#main .ab-v3-facts {
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  list-style: none !important;
  margin: 0 !important;
  padding: 16px 0 18px !important;
  text-align: center !important;
  background: transparent !important;
  border-block: none !important;
  box-shadow: none !important;
}
#main section.ab-v3-story .ab-v3-facts li,
#main .ab-v3-facts li {
  padding: 0 clamp(8px, 1.5vw, 18px) !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  background: transparent !important;
  color: #001b3d !important;
  border-left: none !important;
  min-width: 0 !important;
}
#main section.ab-v3-story .ab-v3-facts li + li,
#main .ab-v3-facts li + li {
  border-left: 1px solid rgba(194, 155, 83, 0.55) !important;
}
#main .ab-v3-fact-val {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif !important;
  font-size: clamp(21px, 2.3vw, 30px) !important;
  font-weight: 600 !important;
  line-height: 1.15 !important;
  color: #001b3d !important;
  margin-bottom: 5px !important;
  letter-spacing: -0.01em !important;
  white-space: nowrap !important;
}
#main .ab-v3-fact-lbl {
  font-family: system-ui, -apple-system, "Montserrat", Arial, sans-serif !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  color: #8c6223 !important;
  letter-spacing: 0.14em !important;
  text-transform: uppercase !important;
  line-height: 1.3 !important;
  display: block !important;
  white-space: nowrap !important;
}
@media (max-width: 640px) {
  #main .ab-v3-facts-wrap {
    margin-top: 24px !important;
  }
  #main .ab-v3-fact-val {
    font-size: clamp(16px, 4.4vw, 22px) !important;
    white-space: normal !important;
  }
  #main .ab-v3-fact-lbl {
    font-size: 11px !important;
    letter-spacing: 0.12em !important;
    white-space: normal !important;
  }
  #main section.ab-v3-story .ab-v3-facts li,
  #main .ab-v3-facts li {
    padding: 0 4px !important;
  }
}
</style>"""

# Insert new_css right before the closing of the about html entry
last_closing = text.rfind("</main>", about_pos, about_end)
if last_closing != -1:
    text = text[:last_closing] + new_css + text[last_closing:]
    print("Injected CSS before </main> in about page")
else:
    raise Exception("Could not find </main> in about page")

with open("src/content/dra-pages.ts", "w", encoding="utf-8") as f:
    f.write(text)

print("Updated dra-pages.ts successfully")
