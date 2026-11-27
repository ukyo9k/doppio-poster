import sys
from playwright.sync_api import sync_playwright

src, dst = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    b = p.firefox.launch(headless=True)
    pg = b.new_page(viewport={"width": 1024, "height": 1024}, device_scale_factor=1)
    pg.goto("file://" + src)
    pg.evaluate("document.fonts.ready.then(()=>{})")
    pg.wait_for_timeout(1500)
    loaded = pg.evaluate("Array.from(document.fonts).map(f=>f.family+' '+f.weight+' '+f.status)")
    print("fonts:", loaded)
    pg.screenshot(path=dst)
    b.close()
print("wrote", dst)
