# Przegląd dostępności: Moja Dotacja

**Standard:** WCAG 2.1 AA (z uwagami do WCAG 2.2) | **Data:** 29.11.2026

**Co sprawdzono:**
- widoki z `Moja-Dotacja-poprawki-8-komplet.pdf` (9 ekranów), pod kątem kolorów, tekstów i wielkości elementów;
- zbudowaną stronę `scrollcraft/builds/moja-dotacja/index.html` (skan axe-core 4.10 na komputerze 1440×900 i telefonie 390×844, w 11 miejscach strony), a także:
  - nawigację klawiaturą,
  - powiększenie 200% i 400%,
  - niski laptop 1366×640,
  - szerokość 320 px,
  - wielkość klikanych elementów,
  - wersję bez animacji.

## Podsumowanie

**Znalezione problemy:** 13 | **Krytyczne:** 1 | **Poważne:** 5 | **Drobne:** 7

Poprawiłam 11 z 13 w kodzie strony. Zostały dwa drobne: kontrast granic województw na mapie (zastępstwem jest lista województw) i linki-atrapy, które czekają na prawdziwe adresy.

Widoki z PDF nie mają problemów z kontrastem tekstu: wszystkie zmierzone pary kolorów mają od 5,9:1 do 12,7:1. Uwagi do projektu dotyczą wielkości linków tekstowych i mapy na końcu strony.

## Ustalenia

### Postrzegalność

| # | Problem | Kryterium WCAG | Waga | Rekomendacja | Stan |
|---|---|---|---|---|---|
| 1 | Przy powiększeniu 200% (1280×720) i 400% (1280×1024) przypięte sekcje (start, „Dla kogo”, „Jak to działa”) ucinały treść. Przy 320 px strona przewijała się w bok o 17 px (przez karty oferty). | 1.4.4 Zmiana rozmiaru tekstu, 1.4.10 Dopasowanie do ekranu | 🔴 Krytyczny | Na niskich ekranach zrezygnować z przypinania. Karty oferty mają się zwężać. | ✅ Poprawione: poniżej 540 px wysokości sekcje są zwykłe, a demo pokazuje gotowy wynik. Przy 320 px nie ma przewijania w bok. |
| 2 | Na laptopie 1366×640 dół sekcji „Jak to działa” (przycisk) wychodził poza ekran. | 1.4.10 | 🟡 Poważny | Zagęścić sekcję na niskich ekranach. | ✅ Poprawione |
| 3 | W „Dla kogo” karty, które dopiero wjeżdżały, były półprzezroczyste. Kontrast tekstu spadał do 2,5:1. | 1.4.3 Kontrast | 🟡 Poważny | Wjazd bez przezroczystości, tylko ruchem. | ✅ Poprawione |
| 4 | Nagłówek „Co obejmuje oferta?” zostawał półprzezroczysty, jeśli zatrzymało się przewijanie w połowie jego pojawiania się. | 1.4.3 | 🟢 Drobny | Pełna widoczność zaraz po wejściu na ekran. | ✅ Poprawione |
| 5 | Mapa w zakończeniu: wybrane województwo różniło się od reszty tylko kolorem (2,9:1). | 1.4.11 Kontrast elementów, 1.4.1 Użycie koloru | 🟢 Drobny | Dodać obrys wybranego regionu. | ✅ Poprawione: biały obrys |
| 6 | Granice województw na mapie mają kontrast 2,85:1. | 1.4.11 | 🟢 Drobny | Mapa jest dodatkiem, a dostępnym sposobem wyboru jest lista. Przy przeprojektowaniu mapy rozjaśnić granice. | ⏳ Do decyzji |

### Funkcjonalność

| # | Problem | Kryterium WCAG | Waga | Rekomendacja | Stan |
|---|---|---|---|---|---|
| 7 | Nie było linku „Przejdź do treści”, więc osoba korzystająca z klawiatury musiała za każdym razem przechodzić przez całe menu. | 2.4.1 Pomijanie bloków (poziom A) | 🟡 Poważny | Dodać link jako pierwszy element strony. | ✅ Poprawione |
| 8 | Przy przechodzeniu klawiszem Tab link „Sprawdź dopasowanie” na końcu przesuwanej sekcji „Dla kogo” był aktywny, ale poza ekranem. | 2.4.7 Widoczny fokus, 2.4.3 Kolejność | 🟡 Poważny | Przesunąć sekcję tak, żeby aktywny element był widoczny. | ✅ Poprawione |
| 9 | Elementy aktywne mogły chować się pod stałym paskiem u góry. | 2.4.11 (WCAG 2.2) | 🟢 Drobny | Zostawić margines na wysokość paska. | ✅ Poprawione |
| 10 | Linki tekstowe miały 25–34 px wysokości: logo, „Moje konto”, „Zobacz, jak to działa”, linki w stopce. To samo jest w projekcie PDF. | 2.5.5 Rozmiar celu (44 px) | 🟢 Drobny | Spełniało WCAG 2.2 AA (24 px), ale dla osób 50+ lepiej 44 px. | ✅ Poprawione: 44 px |

### Zrozumiałość

| # | Problem | Kryterium WCAG | Waga | Rekomendacja | Stan |
|---|---|---|---|---|---|
| 11 | Komunikat „Wybierz województwo, żeby zacząć.” nie był powiązany z polem i pole nie było oznaczone jako błędne. | 3.3.1 Identyfikacja błędu | 🟢 Drobny | Powiązać komunikat z polem i oznaczyć pole jako błędne. | ✅ Poprawione |
| 12 | „Moje konto” i linki w stopce nigdzie nie prowadzą. | 3.2.4 Spójna identyfikacja (pośrednio) | 🟢 Drobny | Podpiąć prawdziwe adresy. | ⏳ Czeka na treść |

### Solidność

| # | Problem | Kryterium WCAG | Waga | Rekomendacja | Stan |
|---|---|---|---|---|---|
| 13 | Przykładowy test w „Jak to działa” jest ukryty przed czytnikami ekranu, bo zmienia się przy przewijaniu. Czytnik dostaje za to jedno zdanie z całym przykładem. Brakowało tego zdania w wersji bez przypinania. | 4.1.2 Nazwa, rola, wartość | 🟡 Poważny | W wersji bez przypinania pokazać czytnikowi gotowy wynik. | ✅ Poprawione |

## Kontrast kolorów

Widoki z PDF zmierzyłam na obrazie w rozdzielczości 200 dpi, a stronę na jej kolorach z kodu.

| Element | Tekst | Tło | Kontrast | Wymagane | Wynik |
|---|---|---|---|---|---|
| Tekst zwykły szary (PDF) | #3d4b58 | #fbfcfe | 8,7:1 | 4,5:1 | ✅ |
| Nadtytuł „CO ROBIMY” (PDF) | #9c4c15 | #fbfcfe | 5,9:1 | 4,5:1 | ✅ |
| Plakietka „Dobrze pasuje” (PDF) | #296351 | #ddf2eb | 6,0:1 | 4,5:1 | ✅ |
| Plakietka „W przygotowaniu” (PDF) | #753f11 | #fef7e7 | 8,0:1 | 4,5:1 | ✅ |
| „Ten plan przygotowujemy.” (PDF) | #545e6a | #ffffff | 6,6:1 | 4,5:1 | ✅ |
| Podtytuł na granacie (PDF) | #c0cce6 | #0f1b33 | 10,6:1 | 4,5:1 | ✅ |
| Tekst szary (strona) | #46577a | #f7f9fc | 6,9:1 | 4,5:1 | ✅ |
| Plakietka „Dobrze pasuje” (strona) | #0d7a5e | #dcf2ea | 4,5:1 | 4,5:1 | ✅ (na granicy) |
| Napis na przycisku | #1d1300 | #f5a30a | 8,8:1 | 4,5:1 | ✅ |
| Fokus na granacie | #f5a30a | #0e1b33 | 8,3:1 | 3:1 | ✅ |
| Fokus na jasnym tle | #1f3866 | #f7f9fc | 11,0:1 | 3:1 | ✅ |
| Granice województw na mapie | #0e1b33 | #3f62a3 | 2,85:1 | 3:1 | ❌ (ustalenie 6) |

## Nawigacja klawiaturą

| Element | Kolejność Tab | Enter/Spacja | Escape | Strzałki |
|---|---|---|---|---|
| Przejdź do treści | 1 | przechodzi do treści | – | – |
| Logo, menu, Moje konto | 2–8 | przejście do sekcji | – | – |
| Sprawdź dopasowanie (start) | 9 | przewija na koniec strony i ustawia kursor na liście województw | – | – |
| Link w „Dla kogo” | po starcie | sekcja przesuwa się do linku | – | – |
| Pytania i odpowiedzi | 7 pozycji | rozwija i zwija | – | – |
| Lista województw | po pytaniach | otwiera listę | zamyka listę | wybór |
| Mapa województw | pomijana (dodatek do listy) | – | – | – |

Każdy element ma widoczną ramkę fokusu.

## Czytnik ekranu

| Element | Odczytywany jako | Uwagi |
|---|---|---|
| Karta na starcie | artykuł „Przykładowy wynik” z nagłówkiem | ok |
| Przykładowy test | grupa „Przykład działania na wymyślonych danych” i jedno zdanie z całym przebiegiem i wynikiem | animacja jest ukryta, treść podana tekstem |
| Kroki 1–5 | lista numerowana | ok |
| Mapa w zakończeniu | obraz „Mapa Polski z 16 województwami…” | wybór przez listę z etykietą |
| Komunikat formularza | ogłaszany na żywo, powiązany z polem | ok |

## Czego nie sprawdziłam

- Prawdziwego czytnika ekranu (VoiceOver, NVDA): sprawdziłam tylko strukturę kodu.
- Prawdziwego telefonu i obsługi dotykiem.
- Trybu wysokiego kontrastu w Windows.

## Priorytety (stan po poprawkach)

1. **Powiększanie strony** (ustalenie 1): poprawione. Bez tego osoby, które powiększają tekst, czyli często osoby 50+, traciły treść.
2. **Link „Przejdź do treści” i fokus w przesuwanej sekcji** (ustalenia 7 i 8): poprawione.
3. **Do zrobienia:** podpiąć prawdziwe adresy linków i rozjaśnić granice województw przy następnej wersji mapy.

## Testy

Test przejścia przez stronę (`tests/test_flow.py`) uruchamia się skillem webapp-testing:

```bash
python .claude/skills/webapp-testing/scripts/with_server.py \
  --server "node .claude/skills/scroll-craft/scripts/serve.mjs --root scrollcraft/builds/moja-dotacja --port 4510" \
  --port 4510 -- python scrollcraft/builds/moja-dotacja/tests/test_flow.py
```
