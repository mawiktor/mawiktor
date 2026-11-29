// Moja Dotacja – runda poprawek 8 (zawiera też rundy 1–6; runda 7 to widoki 1 i 8 z artefaktu).
// Ładuje aktualną stronę moja-dotacja.pl, nanosi poprawki w przeglądarce
// i zapisuje każdy widok jako PNG (szerokość 1440 px, gęstość 2x).
// Użycie: node render.js <katalog_wyjściowy>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2] || 'out';
fs.mkdirSync(OUT, { recursive: true });

function applyRound1() {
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

function applyRound2() {
  const NB = ' ';
  const $ = s => document.querySelector(s);
  const css = document.createElement('style');
  document.head.appendChild(css);
  const addCss = s => { css.textContent += s + '\n'; };

  // ---------- Widok 1: hero – oprawa graficzna ----------
  const hero = $('main > section');
  hero.classList.add('md-hero');
  const h1 = hero.querySelector('h1');
  h1.innerHTML = `Sprawdź, czy kwalifikujesz się do${NB}projektu <span class="md-hl">z${NB}dofinansowaniem</span>`;
  const lead = h1.nextElementSibling;
  lead.style.textWrap = 'pretty';
  hero.querySelector('ul.mt-4').classList.add('md-trust');

  // kolumna z kartą: zamiast przypadkowych kwadratów – stos kart „kolejnych wyników” i poświata
  const cardCol = hero.querySelector('figure').parentElement;
  cardCol.querySelector(':scope > svg').remove();
  const fig = cardCol.querySelector('figure');
  const stack = document.createElement('div');
  stack.className = 'md-stack';
  stack.innerHTML = '<span class="md-ghost md-ghost-2"></span><span class="md-ghost md-ghost-1"></span>';
  fig.replaceWith(stack);
  stack.appendChild(fig);
  fig.classList.add('md-card');
  const cap = fig.querySelector('figcaption');
  cap.style.textWrap = 'wrap';                                   // pełna pierwsza linijka, reszta niżej

  addCss(`
    .md-hero { position: relative; overflow: hidden;
      background:
        radial-gradient(760px 520px at 92% 18%, rgba(245,158,11,.22), rgba(245,158,11,0) 62%),
        radial-gradient(620px 420px at 4% 108%, rgba(48,128,255,.14), rgba(48,128,255,0) 64%),
        var(--navy-900); }
    .md-hero::before { content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(rgba(255,255,255,.10) 1.1px, transparent 1.6px);
      background-size: 24px 24px;
      -webkit-mask-image: linear-gradient(105deg, rgba(0,0,0,.9), rgba(0,0,0,.25) 55%, rgba(0,0,0,.7));
              mask-image: linear-gradient(105deg, rgba(0,0,0,.9), rgba(0,0,0,.25) 55%, rgba(0,0,0,.7)); }
    .md-hero > div { position: relative; z-index: 1; }
    .md-hero h1 { line-height: 52px; letter-spacing: -1px; margin-bottom: 26px !important; }
    .md-hl { position: relative; color: var(--gold-500); white-space: nowrap; }
    .md-hl::after { content: ''; position: absolute; left: 2px; right: -4px; bottom: -9px; height: 14px;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 14' preserveAspectRatio='none'%3E%3Cpath d='M3 10.5 C 70 4.5, 170 2.5, 297 6.5' stroke='%23f59e0b' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat center / 100% 100%; }
    .md-trust { gap: 10px !important; margin-top: 22px !important; }
    .md-trust { display: flex; flex-wrap: wrap; }
    .md-trust li { display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px 5px 9px; border-radius: 999px;
      font-size: 15px; line-height: 22px;
      background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10); color: #dbe4f1; }
    .md-trust li svg { width: 18px; height: 18px; }
    .md-stack { position: relative; margin-left: auto; max-width: 440px; }
    .md-stack::before { content: ''; position: absolute; inset: 8% -6% -4% 6%; border-radius: 40px;
      background: radial-gradient(closest-side, rgba(245,158,11,.38), rgba(245,158,11,0)); filter: blur(30px); }
    .md-ghost { position: absolute; inset: 0; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); }
    .md-ghost-1 { transform: translate(18px, -18px); background: rgba(255,255,255,.10); }
    .md-ghost-2 { transform: translate(36px, -36px); background: rgba(255,255,255,.05); }
    .md-card { position: relative; box-shadow: 0 30px 60px -24px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.15) !important; }
  `);

  // ---------- Widok 3: Dla kogo ----------
  $('#dla-kogo h2').textContent = 'Dla kogo jest Moja Dotacja?';   // bez wyróżnienia kolorem
  const card4 = [...document.querySelectorAll('#dla-kogo li p')].find(p => p.textContent.includes('będących'));
  card4.textContent = `Dla osób i${NB}firm będących w${NB}każdym z${NB}16${NB}województw. Pokazujemy tylko projekty z${NB}wybranego województwa.`;

  // ---------- Widok 4: Warunki udziału ----------
  const pz = [...document.querySelectorAll('#warunki dt')].find(d => d.textContent.includes('Profil Zaufany'));
  const node = [...pz.childNodes].find(n => n.nodeType === 3 && n.textContent.includes('Profil Zaufany'));
  const span = document.createElement('span');
  span.innerHTML = 'Profil Zaufany<br>i podpis kwalifikowany';
  node.replaceWith(span);

  // ---------- Widok 5: Jak to działa ----------
  const step1 = [...document.querySelectorAll('#jak-to-dziala h3')].find(h => h.textContent.startsWith('Wybierz województwo'));
  step1.textContent = 'Wybierz województwo';
  step1.nextElementSibling.textContent =
    'Od tego zaczynamy, bo każdy projekt działa w określonych regionach. Możesz sprawdzić województwo, w którym jesteś zameldowany, mieszkasz, pracujesz lub studiujesz.';

  // ---------- Widok 7: Pytania i odpowiedzi – oddech od prawej krawędzi ----------
  addCss(`
    #pytania details > div > p { padding-right: 96px; text-wrap: pretty; }
  `);
  document.querySelectorAll('#pytania details p').forEach(p => { p.textContent = p.textContent.replace(/około (\d)/g, `około${NB}$1`); });

  // ---------- Widok 8: zakończenie + stopka – uporządkowany układ ----------
  const finalSec = $('#final-title').closest('section');
  finalSec.classList.add('md-final');
  const finalRow = $('#final-cta-row');
  const btn = finalRow.querySelector(':scope > a');
  const actions = document.createElement('div');
  actions.className = 'md-final-actions';
  btn.replaceWith(actions);
  actions.appendChild(btn);
  const trustClone = hero.querySelector('.md-trust').cloneNode(true);
  trustClone.className = 'md-trust md-final-trust';
  actions.appendChild(trustClone);

  const footer = $('footer');
  const inner = footer.firstElementChild;
  const note = inner.querySelector('p[role="note"]');
  const navLinks = inner.querySelector('nav');
  const bottom = inner.lastElementChild;
  const brandOld = inner.querySelector('p.font-display');
  const top = document.createElement('div');
  top.className = 'md-foot-top';
  const brand = document.createElement('a');
  brand.href = '/';
  brand.className = 'md-foot-brand';
  brand.appendChild(document.querySelector('header a[href="/"] svg').cloneNode(true));
  brand.appendChild(document.createTextNode('Moja Dotacja'));
  top.append(brand, navLinks);
  brandOld.parentElement.remove();
  inner.innerHTML = '';
  inner.append(top, note, bottom);
  inner.classList.add('md-foot');
  note.classList.add('md-foot-note');
  bottom.classList.add('md-foot-bottom');

  addCss(`
    .md-final { position: relative; overflow: hidden;
      background:
        radial-gradient(640px 360px at 96% 0%, rgba(245,158,11,.20), rgba(245,158,11,0) 64%),
        var(--navy-900); }
    .md-final::before { content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(rgba(255,255,255,.09) 1.1px, transparent 1.6px);
      background-size: 24px 24px;
      -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.15), rgba(0,0,0,.8));
              mask-image: linear-gradient(90deg, rgba(0,0,0,.15), rgba(0,0,0,.8)); }
    .md-final > div { position: relative; z-index: 1; padding-top: 64px !important; padding-bottom: 64px !important; gap: 0 !important; }
    .md-final-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 28px; }
    .md-final-trust { margin-top: 0 !important; }
    footer { padding-top: 48px !important; padding-bottom: 28px !important; }
    .md-foot { gap: 28px !important; }
    .md-foot-top { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .md-foot-brand { display: inline-flex; align-items: center; gap: 12px; color: var(--color-white);
      font-family: var(--font-display); font-weight: 700; font-size: 22px; }
    .md-foot-brand svg { width: 40px; height: 40px; }
    .md-foot-brand svg rect:first-child { fill: var(--navy-800); }
    .md-foot-top ul { display: flex !important; gap: 36px !important; }
    .md-foot-note { align-items: center; padding: 14px 20px !important; font-size: 16px !important; line-height: 24px !important;
      background: rgba(255,255,255,.04) !important; border-color: rgba(255,255,255,.10) !important; color: #c9d4e4 !important; }
    .md-foot-bottom { padding-top: 20px !important; border-color: rgba(255,255,255,.10) !important; }
  `);

  // ---------- Cała strona: bez pojedynczych liter na końcu linii ----------
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const t = n.textContent.replace(/(?<=^|[\s („"])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1 ');
    if (t !== n.textContent) n.textContent = t;
  }
}

function applyRound3() {
  const NB = ' ';
  const $ = s => document.querySelector(s);
  const css = document.createElement('style');
  document.head.appendChild(css);
  const addCss = s => { css.textContent += s + '\n'; };

  // ---------- Belka: logo | menu na środku | Moje konto na końcu ----------
  const header = $('header');
  const row = header.firstElementChild;
  row.classList.add('md-head');
  const accLi = header.querySelector('nav ul a[href="/app"]').closest('li');
  const accBox = document.createElement('div');
  accBox.className = 'md-head-account';
  accBox.appendChild(accLi.firstElementChild);
  accLi.remove();
  row.appendChild(accBox);
  addCss(`
    header .md-head { display: grid !important; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); align-items: center; }
    header .md-head > a[href="/"] { justify-self: start; }
    header .md-head nav { margin-left: 0; flex: none; }
    header .md-head nav ul { justify-content: center; gap: 44px; margin-left: 2px; } /* korekta optyczna: równe odstępy liczone od liter */
    header .md-head .md-head-account { justify-self: end; }
  `);

  // ---------- Warunki udziału: punkt 05 ----------
  const pz = [...document.querySelectorAll('#warunki dt')].find(d => d.textContent.includes('Profil Zaufany'));
  pz.querySelector('span:not([aria-hidden])').textContent = 'Profil Zaufany';
  const pzDd = pz.nextElementSibling;
  pzDd.textContent = `Wielu operatorów wymaga Profilu Zaufanego i${NB}podpisu kwalifikowanego przy składaniu wniosku. Do wstępnej oceny nie jest potrzebny.`;

  // ---------- Jak to działa: krok 4 ----------
  const step4 = [...document.querySelectorAll('#jak-to-dziala li p')].find(p => p.textContent.startsWith('Po jednorazowej opłacie'));
  step4.innerHTML = `Po jednorazowej opłacie pokażemy terminy naborów, dokumenty i${NB}kolejne kroki aż do${NB}złożenia wniosku.<br>Tę część przygotowujemy.`;

  // ---------- Pytania i odpowiedzi: odpowiedzi otwierają się po kliknięciu ----------
  document.querySelectorAll('#pytania details').forEach(d => { d.open = false; });

  // ---------- Zakończenie: nagłówek + przycisk w prawym górnym rogu, pod spodem plakietki i zastrzeżenie ----------
  const finalRow = $('#final-cta-row');
  const h2 = finalRow.querySelector('h2');
  const sub = finalRow.querySelector('h2 + p');
  const btn = finalRow.querySelector('.md-final-actions > a');
  const trust = finalRow.querySelector('.md-final-trust');
  const note = $('footer p[role="note"]');
  note.className = 'md-final-note';
  finalRow.innerHTML = '';
  finalRow.classList.add('md-final-grid');
  finalRow.append(h2, btn, sub, trust, note);
  addCss(`
    #final-cta-row.md-final-grid { display: grid !important; grid-template-columns: minmax(0,1fr) auto !important;
      column-gap: 40px !important; row-gap: 0 !important; align-items: center; justify-items: start; }
    .md-final-grid > h2 { grid-column: 1; grid-row: 1; }
    .md-final-grid > a { grid-column: 2; grid-row: 1; justify-self: end; }
    .md-final-grid > p, .md-final-grid > ul { grid-column: 1 / -1; }
    .md-final-grid > h2 + a + p { margin-top: 2px !important; }
    .md-final-grid > .md-final-note { margin-top: 18px !important; }
    .md-final-grid > .md-final-trust { margin-top: 26px !important; }
    .md-final-note { display: flex; align-items: center; gap: 8px; margin-top: 18px; font-size: 14px; line-height: 20px; color: #9fb0c8; }
    .md-final-note svg { width: 16px; height: 16px; flex: none; }
  `);

  // ---------- Stopka: bez logo, linki w miejscu zastrzeżenia ----------
  $('footer .md-foot-brand').remove();
  addCss(`
    footer { padding-top: 36px !important; }
    .md-foot { gap: 24px !important; }
    .md-foot-top { justify-content: flex-start !important; }
  `);

  // ---------- bez pojedynczych liter na końcu linii (także w nowych tekstach) ----------
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const t = n.textContent.replace(/(?<=^|[\s („"])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1 ');
    if (t !== n.textContent) n.textContent = t;
  }
}

function applyRound4() {
  // Belka: menu na środku przestrzeni między logo a „Moje konto” (równe odstępy z obu stron)
  const css = document.createElement('style');
  css.textContent = `
    header .md-head { display: flex !important; }
    header .md-head nav { flex: 1 1 auto; }
    header .md-head nav ul { justify-content: center; gap: 44px; margin-left: 2px; } /* korekta optyczna: równe odstępy liczone od liter */
  `;
  document.head.appendChild(css);
}

function applyRound5() {
  const NB = ' ';
  const norm = s => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const byText = (sel, text) => {
    const el = [...document.querySelectorAll(sel)].find(e => norm(e.textContent) === norm(text));
    if (!el) throw new Error('Nie znaleziono: ' + sel + ' :: ' + text);
    return el;
  };
  const setText = (sel, oldText, newText) => { byText(sel, oldText).textContent = newText; };

  // ---------- Dla kogo: karta z województwami ----------
  const card4 = [...document.querySelectorAll('#dla-kogo li p')].find(p => norm(p.textContent).includes('16 województw'));
  card4.textContent = `Dla osób mieszkających w${NB}każdym z${NB}16${NB}województw. Pokazujemy tylko projekty z${NB}wybranego regionu.`;

  // ---------- Warunki udziału: „Profil Zaufany” lekko niżej ----------
  const pz = [...document.querySelectorAll('#warunki dt')].find(d => d.textContent.includes('Profil Zaufany'));
  pz.style.paddingTop = '3px';

  // ---------- Oferta (cennik) ----------
  setText('#oferta p', 'Sprawdzenie, które projekty mogą pasować.', 'Sprawdzenie, które projekty mogą pasować do Twojej sytuacji.');
  setText('#oferta li span', 'Każdy projekt w województwie: nazwa, operator i dopasowanie do kryteriów.',
    'Każdy projekt w danym województwie: nazwa, operator i dopasowanie do kryteriów.');
  setText('#oferta li span', 'Pytania bez zakładania konta.', 'Bez zakładania konta.');
  setText('#oferta li span', 'Kryteria, które trzeba spełnić, i odpowiedzi do uzupełnienia.', 'Kryteria premiujące i odpowiedzi do uzupełnienia.');
  setText('#oferta li span', 'E-mail, gdy operator ogłosi albo otworzy nabór.', 'E-mail, gdy operator ogłosi nabór.');
  setText('#oferta li span', 'Lista kroków do złożenia wniosku.', 'Lista kroków aż do złożenia wniosku.');
  // zamiana kolejności: „Sprawdzenie przygotowanych dokumentów…” przed „Poradnik zakładania Profilu Zaufanego”
  const poradnik = byText('#oferta li span', 'Poradnik zakładania Profilu Zaufanego.').closest('li');
  const sprawdzenie = byText('#oferta li span', 'Sprawdzenie przygotowanych dokumentów i kontakt z naszym zespołem.').closest('li');
  poradnik.parentElement.insertBefore(sprawdzenie, poradnik);
  document.querySelectorAll('#oferta li span, #oferta p').forEach(el => { el.style.textWrap = 'pretty'; }); // bez pojedynczych słów w ostatniej linijce

  // ---------- bez pojedynczych liter na końcu linii ----------
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const t = n.textContent.replace(/(?<=^|[\s („"])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1 ');
    if (t !== n.textContent) n.textContent = t;
  }
}

function applyRound6() {
  // Warunki udziału: wszystkie wiersze tej samej wysokości, tytuł i opis wyśrodkowane w pionie
  const rows = [...document.querySelectorAll('#warunki dl > div')];
  rows.forEach(r => { r.querySelector('dt').style.paddingTop = ''; r.style.alignItems = 'center'; });
  const h = Math.max(...rows.map(r => r.getBoundingClientRect().height));
  rows.forEach(r => { r.style.minHeight = h + 'px'; });
  window.__warunki = () => rows.map(r => { const b = r.getBoundingClientRect(); return { top: b.top + scrollY, h: b.height }; });
}

function applyRound8() {
  const NB = ' ';
  const norm = s => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  // Dla kogo: karta z województwami
  const card4 = [...document.querySelectorAll('#dla-kogo li p')].find(p => norm(p.textContent).includes('16 województw'));
  card4.textContent = `Dla osób i${NB}firm z${NB}każdego z${NB}16${NB}województw. Pokazujemy tylko projekty z${NB}wybranego regionu.`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('https://moja-dotacja.pl/', { waitUntil: 'networkidle' });
  await page.evaluate(applyRound1);
  await page.evaluate(applyRound2);
  await page.evaluate(applyRound3);
  await page.evaluate(applyRound4);
  await page.evaluate(applyRound5);
  await page.evaluate(applyRound6);
  await page.evaluate(applyRound8);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  const info = await page.evaluate(() => {
    const r = el => el.getBoundingClientRect();
    const sq = document.querySelector('header a[href="/"] svg');
    const nav = document.querySelector('header nav ul');
    const row = document.querySelector('header .md-head');
    const navMid = (r(nav).left + r(nav).right) / 2;
    const rowMid = (r(row).left + r(row).right) / 2;
    const step4 = [...document.querySelectorAll('#jak-to-dziala li p')].find(p => p.textContent.startsWith('Po jednorazowej'));
    const lh = parseFloat(getComputedStyle(step4).lineHeight);
    return {
      logoLeft: r(sq).left,
      textLeft: r(document.querySelector('main > section h1')).left,
      navCenterOffset: Math.round(navMid - rowMid),
      step4Lines: Math.round(r(step4).height / lh),
    };
  });
  console.log(JSON.stringify(info));
  const rowsInfo = await page.evaluate(() => {
    const sec = document.querySelector('#warunki').getBoundingClientRect();
    return window.__warunki().map(r => ({ top: r.top - (sec.top + scrollY), h: r.h }));
  });
  console.log('wiersze Warunków (od góry sekcji, wysokość):', rowsInfo.map(r => `${Math.round(r.top)}/${Math.round(r.h)}`).join('  '));
  require('fs').writeFileSync(path.join(require('os').tmpdir(), 'warunki-rows.json'), JSON.stringify(rowsInfo));

  const box = async sel => page.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }; }, sel);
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

  // podgląd: pytanie po kliknięciu
  await page.click('#pytania details:first-of-type summary');
  await page.waitForTimeout(200);
  await shot('07a-pytania-po-kliknieciu.png', '#pytania');
  await browser.close();
})();
