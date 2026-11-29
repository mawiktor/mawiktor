"""Smoke test of the Moja Dotacja page: the path from the first button to the voivodeship choice.

Run it with the webapp-testing skill's server helper, from the repository root:

    python .claude/skills/webapp-testing/scripts/with_server.py \
      --server "node .claude/skills/scroll-craft/scripts/serve.mjs --root scrollcraft/builds/moja-dotacja --port 4510" \
      --port 4510 -- python scrollcraft/builds/moja-dotacja/tests/test_flow.py

Set MD_URL to test another address and CHROME to use another browser binary.
"""
import os
import sys

from playwright.sync_api import sync_playwright

URL = os.environ.get("MD_URL", "http://localhost:4510/")
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
failures = []


def check(cond, what):
    print(("OK   " if cond else "FAIL ") + what)
    if not cond:
        failures.append(what)


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=CHROME)
    for name, viewport in (("komputer", {"width": 1440, "height": 900}), ("telefon", {"width": 390, "height": 844})):
        print(f"\n— {name} {viewport['width']}×{viewport['height']}")
        page = browser.new_page(viewport=viewport)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errors.append(m.text))
        page.goto(URL)
        page.wait_for_load_state("networkidle")

        check(page.locator("h1").inner_text().startswith("Sprawdź, czy kwalifikujesz się"), "nagłówek strony")
        check(page.locator("a.skip").count() == 1, "link „Przejdź do treści”")

        page.locator(".hero .btn--primary").click()
        page.wait_for_timeout(1500)
        check(page.evaluate("document.activeElement.id") == "woj", "przycisk na starcie prowadzi do wyboru województwa")

        page.locator(".start button[type=submit]").click()
        check(page.locator("#woj-status").inner_text() == "Wybierz województwo, żeby zacząć.", "komunikat przy pustym wyborze")
        check(page.locator("#woj").get_attribute("aria-invalid") == "true", "pole oznaczone jako błędne")

        page.select_option("#woj", "pomorskie")
        selected = page.evaluate("[...document.querySelectorAll('[data-map=close] use.base.is-sel')].map(u => u.dataset.name)")
        check(selected == ["pomorskie"], "mapa pokazuje wybrane województwo")
        check(page.locator("#woj").get_attribute("aria-invalid") is None, "błąd znika po wyborze")

        page.locator(".start button[type=submit]").click()
        check("pomorskie" in page.locator("#woj-status").inner_text(), "wysłanie z wybranym województwem")

        page.locator("#pytania summary").first.click()
        check(page.locator("#pytania details[open]").count() == 1, "pytania i odpowiedzi się rozwijają")

        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        check(overflow <= 0, f"brak przewijania w bok ({overflow}px)")
        check(not errors, "brak błędów w konsoli" + (f": {errors}" if errors else ""))
        page.close()
    browser.close()

print(f"\n{'Wszystko działa.' if not failures else str(len(failures)) + ' błędów.'}")
sys.exit(1 if failures else 0)
