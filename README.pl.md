# 🐾 Puppygirl vs Jelenie 3D 🦌

[English](README.md) · **Polski**

🏠 Strona główna Antler & Paw Labs: https://antlerpaw.github.io/

Mała arena 3D od **Antler & Paw Labs** — puppygirl chce kości, stado jeleni
broni łąki. Zbudowane na [three.js](https://threejs.org/) w jednym
`index.html`, bez kroku budowania.

> Uciekła, ale dowieziona.

## Zagraj

**Graj:** https://antlerpaw.github.io/puppygirl-vs-jelenie/

Albo otwórz `index.html` w przeglądarce, albo serwuj folder:

```sh
python3 -m http.server 8000
# potem odwiedź http://localhost:8000
```

(three.js jest vendoringowany lokalnie, więc gra działa też bez CDN.)

## Jak grać

- **Cel:** zbierz kości 🦴, zanim stado cię stratuje (serca i kości zależą od trybu).
- **WASD / strzałki** — ruch
- **Shift / Spacja** — dash (krótka nietykalność; dashuj *przez* szarżę, nie od niej)
- **P** — pauza, **R** — restart
- Urządzenia dotykowe dostają joystick i przycisk dasha.
- **Znalazłeś błąd?** Stuknij przycisk 🐞 (albo wciśnij **B**) i wyślij raport jednym stuknięciem — bez konta GitHub i bez issue.

Jelenie cię gonią, rozdzielają się jak stado i co jakiś czas **telegrafują
szarżę** (głowa w dół, grzebanie kopytem), zanim ruszą prosto przed siebie.
Po szarży chwilę się pasą — to twoje okno, żeby przebiec obok.

Dodaj `?seed=2026-12-25` do adresu, żeby dostać deterministyczny układ
(domyślnie: dzisiejsza data), więc cała ekipa może kłócić się o tę samą łąkę.

## Co jest w środku

- Niskopolygonowa puppygirl z prymitywów, merdający segmentowy ogon,
  animacja biegu, rumieniec.
- Pięć niskopolygonowych jeleni z rozgałęzionym porożem, cętkami, animacją
  galopu i AI stada (pościg → telegraf → szarża → pasienie).
- Ogrodzona łąka z sosnami, kwiatami, dryfującymi chmurami, miękkimi cieniami,
  kamerą podążającą i HUD-em z sercami, kośćmi i cooldownem dasha.

## Tryby: new era handcrafted

**406 trybów łącznie, 24 przepisanych na new era, 382 jeszcze starych.**
Przepisane tryby żyją w długich osobnych plikach zasad pod `modes/` — prawie
osobna gra każdy, z własnymi zasadami, balansem, systemem specjalnym i
prawdziwymi propsami 3D na łące. Stare tryby zostają widoczne w „Browse all
modes” i nigdy nie są ukrywane ani usuwane w trakcie migracji. Zero nowych
trybów w starym stylu.

Batch 2 (2026-12-26) przepisał pierwsze 12 trybów: classic, bone-rush,
stampede, night-forest, golden-bone, survival, mirror, intern, blizzard,
heatwave, zen-meadow i hardcore — dzwon pasienia, trop zapachowy, fala
stampede, pierścienie księżycowe, złota kapliczka, baner wytrzymałości,
lustrzane bramy, biurko stażysty, zaspy, baldachim cienia, krąg oddechu i
baner ostatniego bastionu.

Pełny katalog trybów jest w angielskim [README.md](README.md) — polska wersja
stoi obok, nic angielskiego nie kasujemy (DAO #639).

## Rozwój

```sh
npm test          # testy katalogu, przeglądania i per-mode
npm run catalog   # regeneracja katalogu trybów w README.md
```

## Licencja

MIT — Antler & Paw Labs 🦌🐾
