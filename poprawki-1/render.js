// Moja Dotacja – runda poprawek 1.
// Ładuje aktualną stronę moja-dotacja.pl, nanosi poprawki w przeglądarce
// i zapisuje każdy widok jako PNG (szerokość 1440 px, gęstość 2x).
// Użycie: node render.js <katalog_wyjściowy>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2] || 'out';
fs.mkdirSync(OUT, { recursive: true });

function applyChanges() {
  const NB = ' ';
  const log = [];
  const byText = (sel, text) => {
    const norm = s => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
    const el = [...document.querySelectorAll(sel)].find(e => norm(e.textContent) === norm(text));
    if (!el) throw new Error('Nie znaleziono: ' + sel + ' :: ' + text);
    return el;
  };
  const setText = (sel, oldText, newText) => { byText(sel, oldText).textContent = newText; };
  // podmienia tylko węzeł tekstowy (zostawia ikony i inne dzieci)
  const setOwnText = (el, oldText, newText) => {
    const node = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.replace(/ /g, ' ').trim() === oldText);
    if (!node) throw new Error('Brak węzła tekstowego: ' + oldText);
    node.textContent = newText;
  };
  const css = document.createElement('style');
  document.head.appendChild(css);
  const addCss = s => { css.textContent += s + '\n'; };

  // ---------- Widok 1: nagłówek i hero ----------
  const header = document.querySelector('header');
  const headerRow = header.firstElementChild;
  const navUl = header.querySelector('nav ul');
  const rightBox = headerRow.lastElementChild;
  const account = rightBox.querySelector('a[href="/app"]');
  rightBox.querySelector('a[href="/ocena"]').remove();          // usuń przycisk z belki
  const li = document.createElement('li');
  li.appendChild(account);                                      // „Moje konto” jako ostatni element menu
  navUl.appendChild(li);
  rightBox.remove();
  headerRow.querySelector('a[href="/"]').classList.remove('mr-auto');
  addCss(`
    header nav { flex: 1 1 auto; margin-left: 72px; }
    header nav ul { justify-content: space-between; align-items: center; }
  `);

  const hero = document.querySelector('main > section');
  hero.querySelector('p.text-eyebrow').remove();                // usuń „Szkolenia z dofinansowaniem”
  const h1 = hero.querySelector('h1');
  h1.textContent = `Sprawdź, czy kwalifikujesz się do projektu z${NB}dofinansowaniem`;
  h1.classList.remove('mt-4');
  h1.style.marginTop = '0';
  h1.nextElementSibling.textContent =
    `Odpowiedz na kilka krótkich pytań, a${NB}od razu pokażemy, czy pasujesz do kryteriów projektów w${NB}Twoim województwie. Bez konta i${NB}bez podawania danych osobowych.`;
  const trust = [...hero.querySelectorAll('ul li')].find(l => l.textContent.trim() === 'Odpowiedzi nie zapisujemy');
  setOwnText(trust, 'Odpowiedzi nie zapisujemy', 'Nie zapisujemy odpowiedzi');
  setText('figure p', 'Nowe Umiejętności 50+', 'Nowe Umiejętności');
  setText('figcaption', 'To przykład. Nazwa projektu i operatora jest zmyślona.',
    `To przykład. Nazwa projektu i${NB}operatora jest wymyślona.`);
  // bez pojedynczych słów w ostatniej linijce
  h1.nextElementSibling.style.textWrap = 'pretty';
  hero.querySelector('figcaption').style.textWrap = 'balance';

  // ---------- Widok 2: Co robimy ----------
  setText('main p', 'Szkolenia z dofinansowaniem prowadzą operatorzy w każdym województwie. Każdy projekt ma własny regulamin, kryteria i terminy naborów.',
    `Projekty z${NB}dofinansowaniem prowadzą operatorzy we wszystkich województwach. Każdy projekt ma własny regulamin, kryteria i${NB}terminy naborów.`);
  setText('main p', 'Moja Dotacja porównuje odpowiedzi z kryteriami projektów i pokazuje, które mogą pasować.',
    `Moja Dotacja porównuje odpowiedzi z${NB}kryteriami projektów i${NB}pokazuje, które mogą do Ciebie pasować.`);

  // ---------- Widok 3: Dla kogo ----------
  const aud = document.querySelector('#dla-kogo');
  aud.querySelector('h2').innerHTML = 'Dla kogo jest <span style="color: var(--gold-600)">Moja Dotacja</span>?';
  const audHead = aud.querySelector('.max-w-measure');
  audHead.classList.remove('max-w-measure');
  const audIntro = audHead.querySelector('p.text-body');
  audIntro.textContent = `Dla osób prywatnych i${NB}firm, które chcą skorzystać z${NB}dofinansowania i${NB}nie wiedzą, od którego projektu zacząć.`;
  audIntro.dataset.oneLine = 'Dla kogo – wstęp';
  setText('#dla-kogo li p', 'Dla osób, które nie pracują, także zarejestrowanych w urzędzie pracy.',
    `Dla osób, które nie pracują, w${NB}tym zarejestrowanych w${NB}urzędzie pracy.`);
  setText('#dla-kogo li p', 'Dla osób w każdym wieku od 18 lat. W części projektów pierwszeństwo mają na przykład osoby w wieku 50+.',
    `Dla osób dorosłych w${NB}każdym wieku. W${NB}części projektów pierwszeństwo mają na przykład osoby w${NB}wieku 50+.`);
  setText('#dla-kogo li p', 'Dla osób mieszkających w każdym z 16 województw. Pokazujemy tylko projekty z wybranego województwa.',
    `Dla osób i${NB}firm będących w${NB}każdym z${NB}16 województw. Pokazujemy tylko projekty z${NB}wybranego województwa.`);

  // ---------- Widok 4: Warunki udziału ----------
  const war = document.querySelector('#warunki');
  const warHead = war.querySelector('.max-w-measure');
  warHead.classList.remove('max-w-measure');
  const warIntro = warHead.querySelector('p.text-body');
  warIntro.textContent = `Wstępną ocenę może sprawdzić każda osoba pełnoletnia. O${NB}udziale w${NB}projekcie decydują kryteria z${NB}jego regulaminu.`;
  warIntro.dataset.oneLine = 'Warunki – wstęp';
  setText('#warunki dd', 'Projekty działają w województwach. Porównujemy odpowiedzi tylko z projektami z wybranego województwa.',
    `Projekty działają regionalnie. Porównujemy odpowiedzi tylko z${NB}projektami z${NB}wybranego województwa.`);
  setText('#warunki dd', 'Każdy operator podaje w regulaminie, dla kogo jest projekt. Najczęściej chodzi o wiek, sytuację zawodową i wykształcenie.',
    `Każdy operator określa w${NB}regulaminie, dla kogo jest projekt. Najczęściej chodzi o${NB}wiek, sytuację zawodową i${NB}wykształcenie.`);
  setText('#warunki dd', 'Niektóre odpowiedzi dają dodatkowe punkty, na przykład mieszkanie na wsi. Pokażemy, które kryteria są spełnione.',
    `Niektóre odpowiedzi dają dodatkowe punkty, na przykład bycie osobą z${NB}niepełnosprawnością. Pokażemy, które kryteria są spełnione.`);
  setText('#warunki dd', 'Spełnienie kryteriów nie gwarantuje miejsca. Liczy się też termin złożenia wniosku.',
    `Spełnienie kryteriów nie gwarantuje dotacji. Liczy się też termin złożenia wniosku.`);
  const pz = [...war.querySelectorAll('dt')].find(d => d.textContent.includes('Profil Zaufany'));
  setOwnText(pz, 'Profil Zaufany', 'Profil Zaufany i podpis kwalifikowany');
  setText('#warunki dd', 'Wielu operatorów wymaga Profilu Zaufanego przy składaniu wniosku. Do wstępnej oceny nie jest potrzebny.',
    `Wielu operatorów wymaga Profilu Zaufanego i${NB}podpisu kwalifikowanego przy składaniu wniosku. Do wstępnej oceny nie są potrzebne.`);

  // ---------- Widok 5: Jak to działa ----------
  setText('#jak-to-dziala h3', 'Proszę wybrać województwo',
    'Wybierz województwo, w którym jesteś zameldowany, mieszkasz, pracujesz lub studiujesz');
  setText('#jak-to-dziala h3', 'Proszę odpowiedzieć na kilka pytań', 'Odpowiedz na kilka pytań');

  // ---------- Widok 6: Oferta ----------
  const offerNote = byText('#oferta p', 'W płatnych planach płaci się raz. Nie ma abonamentu. Jeśli coś nie zadziała po naszej stronie, zwrócimy opłatę.');
  offerNote.classList.remove('max-w-measure');
  offerNote.dataset.oneLine = 'Oferta – dopisek';

  // ---------- Widok 7: Pytania i odpowiedzi ----------
  setText('#pytania details p', 'Nie. To wstępna ocena, nie decyzja. O przyznaniu dofinansowania decyduje operator projektu. Spełnienie kryteriów nie gwarantuje miejsca. Liczy się też termin złożenia wniosku.',
    `Nie. To wstępna ocena, nie decyzja. O${NB}przyznaniu dofinansowania decyduje operator projektu. Spełnienie kryteriów nie gwarantuje dotacji. Liczy się też termin złożenia wniosku.`);
  document.querySelectorAll('#pytania details').forEach((d, i) => {
    d.open = true;                                              // pokaż wszystkie odpowiedzi
    const p = d.querySelector('div > p');
    p.classList.remove('max-w-180');                            // odpowiedź na całą szerokość karty
    p.dataset.oneLine = 'FAQ ' + (i + 1) + ': ' + d.querySelector('summary span').textContent;
  });

  // ---------- Widok 8: zakończenie ----------
  setText('#final-title', 'Proszę sprawdzić, które projekty mogą pasować',
    'Sprawdź, które projekty mogą do Ciebie pasować');
  const finalRow = document.querySelector('#final-title').closest('div.grid');
  addCss(`
    #final-cta-row { grid-template-columns: minmax(0, 1fr) !important; justify-items: start; }
  `);
  finalRow.id = 'final-cta-row';

  return log;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('https://moja-dotacja.pl/', { waitUntil: 'networkidle' });
  await page.evaluate(applyChanges);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  // raport: ile linii zajmują teksty, które mają mieścić się w jednej
  const report = await page.evaluate(() => [...document.querySelectorAll('[data-one-line]')].map(el => {
    const lh = parseFloat(getComputedStyle(el).lineHeight);
    return `${Math.round(el.getBoundingClientRect().height / lh)} linia(e) – ${el.dataset.oneLine}`;
  }));
  console.log(report.join('\n'));

  const box = async sel => {
    const r = await page.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }; }, sel);
    return r;
  };
  const shot = async (name, fromSel, toSel) => {
    const a = await box(fromSel);
    const b = await box(toSel || fromSel);
    await page.screenshot({ path: path.join(OUT, name), fullPage: true, clip: { x: 0, y: a.y, width: 1440, height: b.y + b.h - a.y } });
    console.log('zapisano', name);
  };
  await shot('01-naglowek-i-hero.png', 'header', 'main > section:nth-of-type(1)');
  await shot('02-co-robimy.png', 'main > section:nth-of-type(2)');
  await shot('03-dla-kogo.png', '#dla-kogo');
  await shot('04-warunki-udzialu.png', '#warunki');
  await shot('05-jak-to-dziala.png', '#jak-to-dziala');
  await shot('06-oferta.png', '#oferta');
  await shot('07-pytania-i-odpowiedzi.png', '#pytania');
  await shot('08-zakonczenie-i-stopka.png', 'main > section:last-of-type', 'footer');
  await page.screenshot({ path: path.join(OUT, '00-cala-strona.png'), fullPage: true });
  console.log('zapisano 00-cala-strona.png');
  await browser.close();
})();
