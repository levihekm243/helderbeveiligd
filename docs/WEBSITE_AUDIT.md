# Website-audit — 14 december 2026

Marketingsite: startpagina, privacybeleid, voorwaarden, disclaimer en 404. Nulmeting in
`docs/audit/voor/` (50 afdrukken op 360/768/1024/1280/1440 px, licht en donker, plus
`meting.md`).

**Prioriteit:** P1 = valt een bezoeker op of kost vertrouwen · P2 = merkbaar beter ·
P3 = afwerking. **Moeite:** S = onder een uur · M = een paar uur · L = meer.

---

## Nulmeting

| | startpagina (mobiel) | voorwaarden (mobiel) |
| --- | --- | --- |
| Performance | 98 | 99 |
| Toegankelijkheid | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Mediaan van drie rondes op een rustige machine. **Let op:** een eerdere meting gaf 51 met
een blokkeringstijd van 15,9 s — dat was ruis van ander werk op dezelfde laptop. Eén ronde
zegt hier niets; drie rondes mediaan wel.

axe (WCAG 2.2 AA) op vijf pagina's × 360/1280 px × licht/donker: **0 fouten**. Horizontale
overloop vanaf 320 px: **geen**.

| pagina | 360 | 768 | 1024 | 1280 | 1440 | tekst < 15 px |
| --- | --- | --- | --- | --- | --- | --- |
| start | 16.688 | 11.559 | 10.838 | 9.346 | 9.401 | **60** |
| privacy | 4.142 | 2.835 | 2.812 | 2.825 | 2.825 | 15 |
| voorwaarden | 3.667 | 2.566 | 2.469 | 2.482 | 2.482 | 15 |
| disclaimer | 3.541 | 2.335 | 2.287 | 2.299 | 2.299 | 13 |
| 404 | 1.400 | 1.067 | 970 | 982 | 982 | 6 |

---

## P1 — valt op of kost vertrouwen

### 1. Te veel kleine tekst · M
Zestig alinea's en lijstitems op de startpagina staan onder 15 px: kaartteksten en
opsommingen op 13,5 en 13 px, de rekenregels onder de normenkaders op 11,5 px, FAQ-antwoorden
op 13,5 px, onderschriften op 12 px. Op een laptop van 1440 px is dat klein; voor een lezer
van vijftig is het vervelend. Broodtekst hoort op 16 px, kaarttekst niet onder 15.

### 2. De bewijsketen breekt verkeerd tussen 1000 en 1100 px · S
Op 1024 px staat "Gedeeltelijk" op een eigen regel mét een pijl ervoor die nergens naar
wijst. Onder 1000 px staat de keten verticaal (goed), daarboven horizontaal — precies in dat
gat wringt het. Zelfde fout als eerder op mobiel, maar één breedte hoger.

### 3. Laptopbreedte krijgt de mobiele indeling · M
Vier secties klappen al bij 1060 px naar één kolom, terwijl er op 1024 px ruim plaats is voor
twee: "Wie zit erachter" (foto belandt ónder de tekst), het donkere Fase 1-blok (drie cijfers
klein linksonder, halve breedte leeg), "Voor wie" en de probleemsectie. Het gevolg is precies
wat je zei: een uitgerekte mobiele pagina op een laptop.

### 4. Geen vast verticaal ritme · M
De sectie-afstand komt uit één `clamp()`, maar daarbovenop staan losse marges: 30 px onder de
lus, 40/24 px rond het bewijsblok, 20 px boven de brede kaart, 32 px boven de voetregel. Het
resultaat is ongelijke witruimte tussen secties. Eén schaal, overal toegepast.

### 5. Twee leesbreedtes in dezelfde tekst · S
In "Wie zit erachter" heeft de eerste alinea `max-width: 62ch` en de drie daarna geen limiet.
Op 1440 px loopt alinea 1 tot halverwege en lopen 2 tot 4 door tot de rand. Dat leest als een
fout, en dat is het ook.

### 6. `<title>` is alleen "HelderBeveiligd" · S
Geen propositie, geen regio, geen onderscheid met de andere pagina's in een tabbladenrij of
zoekresultaat. (Titel en beschrijving mag ik aanpassen; de rest van de teksten niet.)

---

## P2 — merkbaar beter

### 7. FAQ staat op driekwart breedte · S
`max-width: 760px` in een kolom van 1024 px. De vragen zijn kort, de antwoorden lang; op
volle breedte leest het rustiger en wordt de sectie compacter.

### 8. De roadmap weegt zwaarder dan het aanbod · M
Drie grote kaarten met beeldvullende opsommingen voor dingen die **niet bestaan**, direct
boven het pilotaanbod. Visueel wint daarmee wat er niet is van wat je aanbiedt. Compacter
maken: minder hoogte, kortere kaarten, de "Op de roadmap"-aanduiding blijft.

### 9. Geen FAQPage-structured data · S
`Organization` staat er (zonder verzonnen velden). `FAQPage` ontbreekt, terwijl er vijf echte
vragen en antwoorden staan. Die mogen letterlijk mee.

### 10. Hover- en focusgedrag is ongelijk · S
Knoppen en links in kaarten hebben hover; FAQ-rijen en kaarten niet. De focusring is er wel
(2 px goud) maar valt op de duimnagels binnen de kaart weg — dat is eerder al naar binnen
gezet; de rest is nog niet nagelopen.

### 11. Onderschriften en rekenregels te klein en te licht · S
12 px in `--slate-soft`. Haalt AA, maar is de kleinste tekst op de pagina en staat juist
onder de cijfers die je wilt laten narekenen.

---

## P3 — afwerking

### 12. Overgang tussen secties · S
Twee opeenvolgende secties met dezelfde achtergrondtint lopen in elkaar over zodra er een
kaart tussen staat. Een haarlijn of een duidelijker tintverschil scheidt ze.

### 13. `prefers-reduced-motion` dekt niet alles · S
De `.reveal`-animaties en de hover-overgangen staan uit; de `card-in`-animatie van het
herokader loopt nog wel.

---

## Al opgelost in de ronde hiervoor (jouw lijst was van de vorige stand)

| Jouw punt | Stand nu |
| --- | --- |
| Hamburgermenu al op 1054 px | Drempel staat op **1000 px**; op 1024 px en breder staan de vijf links. Nagemeten op 1024, 1180, 1280 en 1440. |
| Zwevend goud "H"-rondje over de scorekaart | Weg. De hero toont nu een echte schermafdruk van het overzicht in een vensterkader. |
| Alleen mini-mockups, geen echt productbeeld | De hero en alle zes kaarten in "Wat er vandaag werkt" tonen echte schermafdrukken uit de draaiende demo, op 2,5× opgenomen en via `srcset` in twee maten. |
| Vier stappen als smalle lijst links | Staat sinds de vorige ronde 2×2 onder 1060 px. Blijft een punt bóven 1060: daar kan het 4 naast elkaar (zie P1-3). |

---

## Buiten scope

- **Testopstelling van het product.** Kwam ik tegen (de e2e-ronde struikelde over een te
  korte wachttijd); niet aangeraakt in deze ronde.
- **De cockpit zelf, de demo-data, de scans en de productcode.**

## Alleen signaleren, niet aangepast

- **De Engelse eyebrow** "AI SECURITY & COMPLIANCE COCKPIT — BOLLENSTREEK MKB" op een site
  die verder consequent nuchter Nederlands spreekt. Voorstel staat in het rapport.
- **Het contactadres op gmail.com** bij een product dat over compliance gaat. Dat is de
  eerste indruk bij "mail me over de pilot".
- **`docs/` wordt na een merge publiek** (GitHub Pages serveert de hele repo). De
  auditbeelden zijn 8,9 MB. Overweeg ze buiten `main` te houden.
