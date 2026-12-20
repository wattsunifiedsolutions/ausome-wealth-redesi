import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
S=Path("/tmp/browser/cr-funnel")
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(headless=True,args=["--disable-dev-shm-usage"])
        p=await (await b.new_context(viewport={"width":1280,"height":1400})).new_page()
        await p.goto("http://localhost:8080/credit-repair",wait_until="domcontentloaded")
        await p.wait_for_load_state("networkidle")
        await p.locator(".dcf-faq").scroll_into_view_if_needed(); await p.wait_for_timeout(1500)
        await p.locator(".dcf-faq-item summary").first.click(); await p.wait_for_timeout(400)
        await p.locator(".dcf-faq").screenshot(path=str(S/"17-faq-desktop.png"))
        m=await (await b.new_context(viewport={"width":390,"height":1400})).new_page()
        await m.goto("http://localhost:8080/credit-repair",wait_until="domcontentloaded")
        await m.wait_for_load_state("networkidle"); await m.wait_for_timeout(1000)
        await m.locator(".dcf-trust").screenshot(path=str(S/"18-trust-mobile.png"))
        await m.locator(".dcf-faq").scroll_into_view_if_needed(); await m.wait_for_timeout(1200)
        await m.locator(".dcf-faq").screenshot(path=str(S/"19-faq-mobile.png"))
        print(await m.evaluate("()=>({ov:document.documentElement.scrollWidth-window.innerWidth})"))
        await b.close()
asyncio.run(main())
