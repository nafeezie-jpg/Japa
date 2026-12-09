"""Plays every built Qul day in headless Chromium and reports page errors.
Usage: python3 tests/qul_play.py [first_day] [last_day]
Prints ISSUES: none when every day reaches its end screen without errors."""
import json, sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'qul' / 'index.html').as_uri()
first = int(sys.argv[1]) if len(sys.argv) > 1 else 1
last = int(sys.argv[2]) if len(sys.argv) > 2 else 30
issues = []

def play_day(pg, n):
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    state = {'g': 'f', 'skin': 1, 'outfit': 0, 'seen': {}, 'day': 1, 'les': 0, 'stp': 0,
             'done': {str(k): True for k in range(1, 31)}, 'phase': 'map', 'name': 'Test', 'jv': False}
    pg.goto(URL)
    pg.evaluate("s => localStorage.setItem('qul.v4', JSON.stringify(s))", state)
    pg.goto(URL)
    pg.wait_for_timeout(300)
    for _ in range(3):
        if pg.query_selector(f'.dy[data-n="{n}"]'):
            break
        btn = pg.query_selector('#play button.btn.gold')
        if btn: btn.click(); pg.wait_for_timeout(300)
    pg.click(f'.dy[data-n="{n}"]')
    pg.wait_for_timeout(300)
    steps = 0
    while steps < 400:
        steps += 1
        if pg.query_selector('#mapb'):
            return errs, True
        if pg.query_selector('.verse'):  # root rush
            for t in pg.query_selector_all('.tile:not([disabled])'):
                if t.is_enabled(): t.click(); pg.wait_for_timeout(30)
            pg.wait_for_timeout(200)
        if pg.query_selector('.pairs'):
            Ls = pg.query_selector_all('.pr[data-s="L"]')
            for a in Ls:
                k = a.get_attribute('data-k')
                a.click(); pg.click(f'.pr[data-s="R"][data-k="{k}"]'); pg.wait_for_timeout(40)
            pg.wait_for_timeout(200)
        if pg.query_selector('#fz .forms'):
            for b in pg.query_selector_all('#fz .forms button'):
                if pg.query_selector('#fz .forms') and b.is_visible():
                    try: b.click(timeout=500)
                    except Exception: pass
                    pg.wait_for_timeout(50)
            pg.wait_for_timeout(1000)
            continue
        go = pg.query_selector('#go:not([hidden])')
        if go and go.is_visible():
            go.click(); pg.wait_for_timeout(500); continue
        sk = pg.query_selector('#skipBtn')
        if sk and sk.is_visible():
            sk.click(); pg.wait_for_timeout(1800); continue
        pg.wait_for_timeout(300)
    return errs, False

with sync_playwright() as p:
    b = p.chromium.launch()
    for n in range(first, last + 1):
        pg = b.new_page(viewport={'width': 390, 'height': 844})
        if not (ROOT / 'qul' / 'days' / f'd{n}.js').exists() and n > 1:
            pg.close(); continue
        try:
            errs, ok = play_day(pg, n)
        except Exception as e:
            errs, ok = [str(e)], False
        if errs or not ok:
            issues.append(n); print(f'Day {n}: finished={ok} errors={errs[:3]}')
        else:
            print(f'Day {n}: ok')
        if n == last or n % 10 == 0:
            pg.screenshot(path=str(ROOT.parent / 'work' / f'qul_day{n}.png'))
        pg.close()
    b.close()
print('ISSUES:', 'none' if not issues else issues)
