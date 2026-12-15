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

### 14. Startpagina en "het product in beeld" hadden geen printstijlen · S

**Gevonden na de eerste eindmeting**, bij het aflopen van "licht, donker en print kloppen op
alle pagina's". De drie juridische pagina's en de 404 printten netjes (die delen
`pagina.css`), maar de twee hoofdpagina's hadden geen enkele printregel: de navigatie, de
knoppen en de hele voet gingen mee naar papier, op een grijze achtergrond, met een
basisgrootte van 16 px.

**Opgelost.** Beide pagina's hebben nu hetzelfde printblok als `pagina.css`: wit papier,
zwarte tekst, 10,5 pt, bedieningselementen verborgen, koppen blijven bij hun tekst, en
afbeeldingen hoogstens 11 cm hoog zodat een scherm niet over twee bladzijden valt. Externe
links krijgen hun adres achter de tekst — een verwijzing zonder adres is op papier een dood
woord.

**Eén valkuil onderweg:** het printblok belandde eerst in het `<noscript>`-blok onderaan de
stijl (ik voegde het vóór de láátste `</style>` in). Daar geldt het alleen als javascript
uitstaat, dus in de meting veranderde er niets. Gemeten, niet aangenomen — anders was dit
ongemerkt doorgegaan.
---

## Resultaat

### Scores (Lighthouse mobiel, mediaan van drie rondes)

| | startpagina voor → na | voorwaarden voor → na |
| --- | --- | --- |
| Performance | 98 → **99** | 99 → **100** |
| Toegankelijkheid | 100 → **100** | 100 → **100** |
| Best practices | 100 → **100** | 100 → **100** |
| SEO | 100 → **100** | 100 → **100** |

axe (WCAG 2.2 AA), vijf pagina's × 360/1280 px × licht/donker: **0 fouten**, voor en na.
Horizontale overloop vanaf 320 px: **geen**. Alles bedienbaar met alleen het toetsenbord.

### Te kleine tekst — de grootste winst

| pagina | voor | na |
| --- | --- | --- |
| start | **60** | **3** |
| privacy | 15 | 1 |
| voorwaarden | 15 | 2 |
| disclaimer | 13 | 2 |
| 404 | 6 | 1 |

Wat overblijft is bewust: het label boven een sectie (eyebrow, 12 px hoofdletters) en de
rekenregel onder een getal. Die horen klein — ze zijn geen lopende tekst.

### Paginahoogte (px)

| pagina | 1024 voor → na | 1280 voor → na |
| --- | --- | --- |
| start | 10.838 → 10.859 | 9.346 → 9.901 |
| voorwaarden | 2.469 → 2.737 | 2.482 → 2.749 |

De pagina's zijn iets **langer** geworden, en dat is de bedoeling: grotere letters en meer
witruimte tussen regels kosten hoogte. Leesbaarheid gaat hier voor compactheid.

### Wat ik heb gedaan, per bevinding

| # | Wat | Waarom |
| --- | --- | --- |
| 1 | Eén typografieschaal; broodtekst 16 px, kaarten 15 px, niets eronder behalve labels | 60 stukken tekst onder 15 px lazen als kleine lettertjes — precies het tegendeel van wat een nuchter vakbedrijf uitstraalt |
| 2 | De bewijsketen stapelt nu onder 1000 px in plaats van 680 px | Tussen 1000 en 1100 px brak hij af met een pijl aan het regeleinde die nergens heen wees |
| 3 | Grids vanaf 1024 px: de vier stappen 2×2, de foto naast de tekst, het Fase 1-blok in drie kolommen | Op laptopbreedte stond een uitgerekte mobiele indeling met een lege rechterhelft |
| 4 | Eén spacingschaal (4/8/12/16/24/32/48/64/96) overal toegepast | De sectiepadding wisselde per sectie; dat leest als onrust zonder dat je ziet waarom |
| 5 | Eén leesbreedte van ±65 tekens voor alle lopende tekst | In "Wie zit erachter" was de eerste alinea smaller dan de rest |
| 6 | `<title>` en meta description uitgeschreven | "HelderBeveiligd" alleen zegt een zoeker niets |
| 7 | FAQ op volle breedte | Hij stond op driekwart zonder reden |
| 8 | Roadmap compacter: drie kaarten naast elkaar in plaats van groot onder elkaar | De roadmap woog zwaarder dan het pilotaanbod, terwijl die dingen nog niet bestaan |
| 9 | FAQPage- en Organization-structured data (JSON-LD, met de bestaande teksten letterlijk) | Zoekmachines konden de FAQ niet als FAQ lezen |
| 10 | Eén hover- en focusregel voor knoppen, kaarten en FAQ-rijen; zichtbare focusring overal | Het gedrag verschilde per onderdeel; met het toetsenbord was niet altijd te zien waar je was |
| 11 | Onderschriften en rekenregels naar 13 px met hoger contrast | Ze waren 11–12 px en te licht om te lezen |
| 12 | Zachte overgang tussen secties met dezelfde achtergrond | Twee secties met dezelfde tint liepen in elkaar over |
| 13 | `prefers-reduced-motion` dekt nu ook de inschuifanimaties en het scrollgedrag | De instelling werd maar half gerespecteerd |
| 14 | Printstijlen voor de startpagina en "het product in beeld" | Die twee printten de navigatie, de knoppen en de voet mee op een grijze achtergrond |

### Tekstvoorstellen — oud → nieuw

Deze heb ik **niet** doorgevoerd; dat is aan jou.

| Waar | Oud | Voorstel | Waarom |
| --- | --- | --- | --- |
| Hero, eyebrow | AI SECURITY & COMPLIANCE COCKPIT — BOLLENSTREEK MKB | AI-COMPLIANCECOCKPIT VOOR HET MKB IN DE BOLLENSTREEK | De enige Engelse zin op een site die verder nuchter Nederlands spreekt, en meteen de eerste die je leest |
| Hero, knop | Bekijk het product in beeld | Bekijk de schermen | Korter, en "in beeld" staat al in de naam van de pagina |
| Contact, kop | Praat met mij over een pilot | Doe mee aan de eerste pilot | "Praat met mij" vraagt een gesprek; dit vraagt een beslissing |
| Contact, e-mail | levihekman21@gmail.com | een adres op helderbeveiligd.nl | Een gmail-adres bij een product dat over compliance gaat, is de eerste indruk bij "mail me" |
| Roadmap, kop | Drie uitbreidingen die nog niet bestaan | Wat er nog niet is | Dezelfde boodschap, minder woorden |

### Echte productbeelden — voorstel

Er staan nu mini-schermafdrukken op de startpagina. Waar een groter, echt beeld het meeste
zou opleveren:

1. **Onder "Elke score is te herleiden naar een document"** staat al het beeld met de
   toetsvragen en citaten. Dat is de sterkste van allemaal; laat die staan.
2. **Bij "Wat er vandaag werkt", de kaart Maandrapport** — een uitsnede van een vastgelegd
   rapport mét de SHA-256 in beeld. Dat maakt "het verandert niet meer" zichtbaar in plaats
   van beweerd.
3. **Bij het Fase 1-blok** — het overzichtsscherm met de score 35/100, groot. Nu staat daar
   alleen tekst, terwijl dit het moment is waarop iemand wil zien wat hij krijgt.

Alle drie bestaan al als opname in `img/product/`; er hoeft niets nieuws te worden gemaakt.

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
