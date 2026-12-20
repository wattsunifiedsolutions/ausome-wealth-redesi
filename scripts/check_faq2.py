import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        p = await (await b.new_context(viewport={"width":1280,"height":1200})).new_page()
        await p.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await p.wait_for_load_state("networkidle")
        await p.wait_for_timeout(800)
        d = await p.evaluate("""() => {
          const it=document.querySelector('.dcf-faq-item'); const s=getComputedStyle(it);
          const hits=[];
          for (const sheet of document.styleSheets) {
            let rules; try { rules = sheet.cssRules } catch { continue }
            for (const r of rules) {
              if (!r.selectorText) continue;
              try { if (it.matches(r.selectorText) && /background|padding|margin/.test(r.style.cssText)) hits.push([r.selectorText.slice(0,80), r.style.cssText.slice(0,120)]); } catch {}
            }
          }
          return {bg:s.backgroundColor, margin:s.margin, pad:s.padding, hits};
        }""")
        print(d)
        await b.close()
asyncio.run(main())
