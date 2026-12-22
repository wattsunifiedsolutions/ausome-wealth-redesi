import re

# 1. Update public/global-polish.css to remove .rd2-btn:not(.gold)
with open("public/global-polish.css", "r", encoding="utf-8") as f:
    gp = f.read()

gp_new = gp.replace(",.rd2-btn:not(.gold)", "")
if gp_new != gp:
    with open("public/global-polish.css", "w", encoding="utf-8") as f:
        f.write(gp_new)
    print("Updated public/global-polish.css: removed .rd2-btn:not(.gold)")
else:
    print("Notice: .rd2-btn:not(.gold) was not found in public/global-polish.css or already removed")

# 2. Update src/content/dra-pages.ts
with open("src/content/dra-pages.ts", "r", encoding="utf-8") as f:
    text = f.read()

# Replace the rd2-paths section HTML
old_paths_pattern = r'<section class="rd2-free rd2-paths">.*?</section>'
new_paths_html = (
    '<section class="rd2-free rd2-paths" aria-label="Pick Your Path">'
    '<div class="rd2-paths-frame" aria-hidden="true">'
    '<div class="rd2-paths-corner rd2-paths-corner--tl"></div>'
    '<div class="rd2-paths-corner rd2-paths-corner--tr"></div>'
    '<div class="rd2-paths-corner rd2-paths-corner--bl"></div>'
    '<div class="rd2-paths-corner rd2-paths-corner--br"></div>'
    '</div>'
    '<div class="rd2-inner">'
    '<div class="rd2-path-band">'
    '<p class="rd2-eyebrow">PICK YOUR PATH</p>'
    '<div class="rd2-eyebrow-rule" aria-hidden="true">'
    '<svg width="180" height="14" viewBox="0 0 180 14" fill="none" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M0 7h64M116 7h64" stroke="#d6b783" stroke-width="1" stroke-opacity="0.6"/>'
    '<path d="M64 7c7-3.5 12-3.5 17 0-5 3.5-10 3.5-17 0z" fill="#d6b783" fill-opacity="0.8"/>'
    '<path d="M99 7c7-3.5 12-3.5 17 0-5 3.5-10 3.5-17 0z" fill="#d6b783" fill-opacity="0.8"/>'
    '<polygon points="90,2 95,7 90,12 85,7" fill="#f5dfb8" stroke="#d6b783" stroke-width="0.8"/>'
    '</svg>'
    '</div>'
    '<h2>Not sure where to start?</h2>'
    '<p class="rd2-path-line">Choose Credit or Tax and we’ll connect you right away.</p>'
    '<div class="rd2-path-cta-row">'
    '<a class="rd2-btn gold rd2-path-cta" href="/contact#general-contact-form">Start Here</a>'
    '</div>'
    '<div class="rd2-path-bottom-flourish" aria-hidden="true">'
    '<svg width="140" height="16" viewBox="0 0 140 16" fill="none" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M12 8h38M90 8h38" stroke="#d6b783" stroke-width="1" stroke-opacity="0.6"/>'
    '<polygon points="70,3 75,8 70,13 65,8" fill="#f5dfb8" stroke="#d6b783" stroke-width="0.8"/>'
    '<circle cx="56" cy="8" r="1.5" fill="#d6b783"/>'
    '<circle cx="84" cy="8" r="1.5" fill="#d6b783"/>'
    '</svg>'
    '</div>'
    '</div>'
    '</div>'
    '</section>'
)

m_paths = re.search(old_paths_pattern, text)
if not m_paths:
    raise Exception("Could not find old rd2-paths section")

text = text[:m_paths.start()] + new_paths_html + text[m_paths.end():]
print("Replaced rd2-paths section markup")

# 3. Add CSS for rd2-paths luxury paneled background + frame + corners + flourish AND outlined product buttons
new_css = """
/* ===== Resources: Luxury Paneled Bottom CTA Band & Refined Product Buttons ===== */
main#main.dra-resource-directory .rd2 .rd2-paths {
  position: relative !important;
  width: 100% !important;
  box-sizing: border-box !important;
  background: linear-gradient(180deg, rgba(11,35,64,0.72) 0%, rgba(7,24,44,0.85) 100%), url('https://vibe.filesafe.space/1795100135767119492/assets/cb6a75c3-7449-4faf-9c56-fea599c83e85.png') center/cover no-repeat, #0b2340 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  padding: clamp(34px, 4.2vw, 54px) clamp(20px, 4vw, 48px) !important;
  overflow: hidden !important;
  isolation: isolate !important;
  border-top: 1px solid rgba(214,183,131,0.5) !important;
  border-bottom: 3px solid #c9a66b !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths-frame {
  position: absolute !important;
  inset: clamp(12px, 1.8vw, 24px) !important;
  border: 1px solid rgba(214, 180, 112, 0.75) !important;
  box-shadow: inset 0 0 0 4px #0b2340, inset 0 0 0 5px rgba(214, 180, 112, 0.45) !important;
  pointer-events: none !important;
  z-index: 1 !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths-corner {
  position: absolute !important;
  width: clamp(32px, 3.8vw, 52px) !important;
  height: clamp(32px, 3.8vw, 52px) !important;
  background: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20160%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M6%20154%20L6%2048%20C6%2024%2024%206%2048%206%20L154%206%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M16%20154%20L16%2054%20C16%2033%2033%2016%2054%2016%20L154%2016%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%220.9%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M18%20114%20C18%2078%2036%2050%2068%2034%20C90%2022%20120%2019%20150%2019%22%20stroke%3D%22%23e8c77b%22%20stroke-width%3D%221.4%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M10%2084%20C10%2052%2028%2030%2060%2020%22%20stroke%3D%22%23f6dfa6%22%20stroke-width%3D%221.1%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M54%2054%20C46%2040%2034%2042%2032%2054%20C30%2068%2048%2076%2062%2064%20C76%2052%2066%2030%2050%2028%20C28%2024%2020%2052%2028%2074%20C40%20102%2064%2086%2064%2072%20C64%2058%2048%2054%2042%2064%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2254%22%20cy%3D%2254%22%20r%3D%223%22%20fill%3D%22%23f4e0b5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2288%22%20r%3D%222.2%22%20fill%3D%22%23d4af37%22%2F%3E%3Ccircle%20cx%3D%2288%22%20cy%3D%2232%22%20r%3D%222.2%22%20fill%3D%22%23d4af37%22%2F%3E%3C%2Fsvg%3E") center/contain no-repeat !important;
  pointer-events: none !important;
  z-index: 2 !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths-corner--tl { top: -1px; left: -1px; }
main#main.dra-resource-directory .rd2 .rd2-paths-corner--tr { top: -1px; right: -1px; transform: scaleX(-1); }
main#main.dra-resource-directory .rd2 .rd2-paths-corner--bl { bottom: -1px; left: -1px; transform: scaleY(-1); }
main#main.dra-resource-directory .rd2 .rd2-paths-corner--br { bottom: -1px; right: -1px; transform: scale(-1, -1); }

main#main.dra-resource-directory .rd2 .rd2-paths .rd2-inner {
  position: relative !important;
  z-index: 3 !important;
  max-width: 820px !important;
  margin: 0 auto !important;
  padding: 0 !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-band {
  text-align: center !important;
  margin: 0 auto !important;
  padding: 0 !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-eyebrow {
  font: 700 12px/1.4 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.18em !important;
  text-transform: uppercase !important;
  color: #d6b783 !important;
  margin: 0 auto 8px !important;
  display: block !important;
  text-align: center !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-eyebrow-rule {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto 16px !important;
  line-height: 0 !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths h2 {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif !important;
  font-size: clamp(32px, 3.8vw, 48px) !important;
  font-weight: 500 !important;
  line-height: 1.15 !important;
  letter-spacing: -0.02em !important;
  color: #ffffff !important;
  margin: 0 auto 12px !important;
  text-align: center !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-line {
  font-family: "Inter", Arial, sans-serif !important;
  font-size: clamp(15px, 1.2vw, 17px) !important;
  line-height: 1.55 !important;
  color: #f4f0e9 !important;
  opacity: 0.92 !important;
  max-width: 560px !important;
  margin: 0 auto 22px !important;
  text-align: center !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta-row {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: linear-gradient(180deg, #f0d49a 0%, #c99a5c 100%) !important;
  color: #0b2340 !important;
  -webkit-text-fill-color: #0b2340 !important;
  font: 700 14px/1 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.04em !important;
  text-transform: uppercase !important;
  padding: 14px 34px !important;
  min-height: 48px !important;
  border-radius: 6px !important;
  border: 1px solid rgba(255, 240, 200, 0.85) !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
  text-decoration: none !important;
  transition: transform .18s ease, box-shadow .18s ease, filter .18s ease !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta:hover {
  filter: brightness(1.06) !important;
  transform: translateY(-1px) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.48) !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta:focus-visible {
  outline: 2px solid #d6b783 !important;
  outline-offset: 4px !important;
}
main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-bottom-flourish {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 20px auto 0 !important;
  line-height: 0 !important;
  opacity: 0.85 !important;
}

/* Product Card Buttons: Refined Outlined Style (Fix Button Hierarchy) */
main#main.dra-resource-directory .rd2 .rd2-product {
  display: grid !important;
  grid-template-columns: 44% minmax(0, 1fr) !important;
  align-items: stretch !important;
}
main#main.dra-resource-directory .rd2 .rd2-product-copy {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  justify-content: flex-start !important;
  height: 100% !important;
  box-sizing: border-box !important;
  padding: 22px 20px !important;
}
main#main.dra-resource-directory .rd2 .rd2-product .rd2-btn {
  background: transparent !important;
  background-image: none !important;
  color: #0b2340 !important;
  -webkit-text-fill-color: #0b2340 !important;
  border: 1px solid #c99a5c !important;
  border-radius: 6px !important;
  box-shadow: none !important;
  font: 700 13px/1 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.04em !important;
  text-transform: uppercase !important;
  text-decoration: none !important;
  padding: 12px 24px !important;
  min-height: 42px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin-top: auto !important;
  align-self: flex-start !important;
  transition: all .2s ease !important;
}
main#main.dra-resource-directory .rd2 .rd2-product .rd2-btn:hover,
main#main.dra-resource-directory .rd2 .rd2-product .rd2-btn:focus-visible {
  background: rgba(201, 154, 92, 0.12) !important;
  background-image: none !important;
  border-color: #b88646 !important;
  color: #0b2340 !important;
  -webkit-text-fill-color: #0b2340 !important;
  box-shadow: 0 4px 12px rgba(201, 154, 92, 0.18) !important;
  transform: translateY(-1px) !important;
}
@media (max-width: 760px) {
  main#main.dra-resource-directory .rd2 .rd2-paths {
    padding: 30px 16px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-paths-frame {
    inset: 10px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-paths-corner {
    width: 28px !important;
    height: 28px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-paths h2 {
    font-size: clamp(28px, 7vw, 36px) !important;
    line-height: 1.15 !important;
    margin-bottom: 12px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-line {
    font-size: 14.5px !important;
    line-height: 1.5 !important;
    margin-bottom: 20px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta {
    width: auto !important;
    min-width: 200px !important;
    max-width: 100% !important;
    padding: 13px 26px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-product {
    grid-template-columns: 1fr !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-product .rd2-btn {
    width: 100% !important;
    min-height: 44px !important;
  }
}
"""

# Find where the style block ends right before </main> in resources
res_start = text.find("  resources: {")
res_end = text.find('  "credit-repair": {', res_start)
res_entry = text[res_start:res_end]

main_end = res_entry.rfind("</main>")
style_end = res_entry.rfind("</style>", 0, main_end)

if style_end > 0:
    res_entry = res_entry[:style_end] + new_css + res_entry[style_end:]
    text = text[:res_start] + res_entry + text[res_end:]
    with open("src/content/dra-pages.ts", "w", encoding="utf-8") as f:
        f.write(text)
    print("Successfully appended new_css to resources style block")
else:
    raise Exception("Could not find </style> before </main> in resources")

