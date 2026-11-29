// Widoki 1 (hero) i 8 (zakończenie + stopka) wzięte z artefaktu „Moja Dotacja scroll-craft”.
// Pozostałe widoki: poprawki-6/render.js.
// Widoki 1 i 8 z artefaktu „Moja Dotacja scroll-craft”, wyrównane do siatki pozostałych widoków
// (treść od 164 px przy szerokości 1440 px). Użycie: node shoot2.js <plik_html> <katalog_wyjściowy>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const [FILE, OUT] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.resolve(FILE), { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: ':root{--sc-maxw:1256px !important} .close__in{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr) !important;gap:3.5rem !important}' });   // 1256 − 2×72 = 1112 px treści, jak w pozostałych widokach
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(-10, -10);
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  const left = await page.evaluate(() => ({ logo: document.querySelector('.brand').getBoundingClientRect().left,
    h1: document.querySelector('.h-hero').getBoundingClientRect().left }));
  console.log('lewa krawędź: logo', left.logo, 'nagłówek', left.h1);
  await page.screenshot({ path: path.join(OUT, 'v1.png') });

  const g = await page.evaluate(() => {
    const s = document.querySelector('#sprawdz'), f = document.querySelector('footer'), b = document.querySelector('.bar');
    return { top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight, fh: f.offsetHeight, bar: b.offsetHeight, vh: innerHeight };
  });
  for (let y = g.top - 600; y <= g.top + 127; y += 30) { await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(30); }
  await page.evaluate(y => window.scrollTo(0, y), g.top + 127);       // mapa: zachód i środek podświetlone, wschód jeszcze nie
  await page.waitForTimeout(1200);
  await page.addStyleTag({ content: '.bar{visibility:hidden}' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, 'v8_stage.png') });
  await page.evaluate(y => window.scrollTo(0, y), g.top + g.h - g.vh + g.fh);
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, 'v8_after.png') });
  fs.writeFileSync(path.join(OUT, 'geom.json'), JSON.stringify(g));
  await browser.close();
})();
