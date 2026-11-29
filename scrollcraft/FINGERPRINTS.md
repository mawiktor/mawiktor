# Fingerprints

Every site you build with **scroll-craft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| moja-dotacja | Objaśniana usługa (new: trust document with one live demonstration) | Fixed white bar as an index of the visitor's questions, current section underlined (scrollspy) | Short pin (1.45vh): stacked sample-result cards separating in depth (far map, mid ghost cards, result card, amber region tag), pointer depth on desktop | pin(1.45) > flow+reveal > pan(2.7) > flow > pin(4.6, peak) > flow+kinetic > flow > pin(1.25); 8 acts, 14.5vh desktop | Pinned navy close: the map of Poland lights up west to east, a real first-step input (voivodeship select + map pick), footer outside; on phones and short screens it becomes a flow section | A sample assessment that runs itself under the scroll: region picked on a 16-voivodeship map, three questions answered with "why we ask", match computed in page code from sample criteria to "około 75%" | Code-drawn product UI on paper/tint/navy grounds, no photography | 4500 |

---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- **Grammar "Objaśniana usługa"** (trust document + exactly one live demo act). Taken by moja-dotacja.
- **Nav as a scrollspy index of the visitor's questions.** Taken by moja-dotacja.
- **Close as a real first-step input over a map that lights region by region.** Taken by moja-dotacja.
- **Signature: a scroll-driven self-completing sample assessment with a computed score.** Taken by moja-dotacja.
- **Band: 8 acts at ~14.5vh with a 4.6vh peak pin in fifth position.** Taken by moja-dotacja.

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scroll-craft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
