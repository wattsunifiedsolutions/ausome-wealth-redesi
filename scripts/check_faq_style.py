import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        p = await (await b.new_context(viewport={"width":1280,"height":1200})).new_page()
        await p.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await p.wait_for_load_state("networkidle")
        d = await p.evaluate("""() => {
          const it = document.querySelector('.dcf-faq-item');
          const s = getComputedStyle(it);
          const sum = getComputedStyle(it.querySelector('summary'));
          return {bg:s.backgroundColor, border:s.border, margin:s.margin, padding:s.padding, radius:s.borderRadius,
                  sumBg:sum.backgroundColor, sumBorder:sum.border, sumMargin:sum.margin, sumPad:sum.padding,
                  display:s.display, gap:getComputedStyle(document.querySelector('.dcf-faq-list')).gap};
        }""")
        print(d)
        await b.close()

asyncio.run(main())
