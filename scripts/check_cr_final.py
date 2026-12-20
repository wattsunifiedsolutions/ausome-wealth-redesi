import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
S = Path("/tmp/browser/cr-funnel")

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        p = await (await b.new_context(viewport={"width":1280,"height":1400})).new_page()
        errs=[]
        p.on("pageerror", lambda e: errs.append(str(e)))
        await p.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await p.wait_for_load_state("networkidle")
        await p.locator(".dcf-faq").scroll_into_view_if_needed()
        await p.wait_for_timeout(1500)
        await p.locator(".dcf-faq").screenshot(path=str(S/"14-faq-final.png"))
        info = await p.evaluate("""() => {
          const it=document.querySelector('.dcf-faq-item'); const s=getComputedStyle(it);
          const sum=document.querySelector('.dcf-faq-item summary');
          return {bg:s.backgroundColor, margin:s.margin, pad:s.padding, border:s.borderBottom,
                  sumH:Math.round(sum.getBoundingClientRect().height),
                  overflow:document.documentElement.scrollWidth-window.innerWidth,
                  mains:document.querySelectorAll('main').length, footers:document.querySelectorAll('footer').length};
        }""")
        print("desktop", info)
        m = await (await b.new_context(viewport={"width":390,"height":1400})).new_page()
        await m.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await m.wait_for_load_state("networkidle")
        await m.wait_for_timeout(1200)
        await m.locator(".dcf-trust").screenshot(path=str(S/"15-mobile-trust-final.png"))
        await m.locator(".dcf-faq").scroll_into_view_if_needed()
        await m.wait_for_timeout(1200)
        await m.locator(".dcf-faq").screenshot(path=str(S/"16-mobile-faq-final.png"))
        minfo = await m.evaluate("""() => ({
          overflow: document.documentElement.scrollWidth-window.innerWidth,
          trustH: Math.round(document.querySelector('.dcf-trust').getBoundingClientRect().height),
          heroBtnH: [...document.querySelectorAll('.dcf-hero .dcf-actions a')].map(a=>Math.round(a.getBoundingClientRect().height)),
          faqH: [...document.querySelectorAll('.dcf-faq-item summary')].map(s=>Math.round(s.getBoundingClientRect().height)),
          cardW: [...document.querySelectorAll('.dcf-select-card')].map(c=>Math.round(c.getBoundingClientRect().width)),
          prices: [...document.querySelectorAll('.dcf-select-cost strong')].map(e=>e.textContent.trim()),
          links: [...document.querySelectorAll('.dcf-select-card a')].map(a=>a.getAttribute('href'))
        })""")
        print("mobile", minfo)
        print("errors", errs[:5])
        await b.close()

asyncio.run(main())
