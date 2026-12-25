# 🐾 Puppygirl vs Jelenie 3D 🦌

A tiny 3D arena game by **Antler & Paw Labs** — the puppygirl wants the bones,
the deer herd defends the meadow. Built with [three.js](https://threejs.org/)
in a single `index.html`, no build step.

> It escaped, but it shipped.

## Play

**Play:** https://antlerpaw.github.io/puppygirl-vs-jelenie/

Or open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

(three.js loads from CDN, so you need internet on first load.)

## How to play

- **Goal:** collect the bones 🦴 before the herd tramples you (hearts/bones depend on mode).
- **WASD / arrows** — move
- **Shift / Space** — dash (briefly invulnerable, dash *through* a charge, not away from it)
- **P** — pause, **R** — restart
- Touch devices get a joystick + dash button.

The deer chase you, separate like a herd, and periodically **telegraph a charge**
(head down, pawing the ground) before lunging in a straight line. After a charge
they graze for a moment — that's your window to run past.

Add `?seed=2026-12-25` to the URL for a deterministic layout (default: today's date),
so the whole board can argue about the same meadow.

## What's inside

- Low-poly puppygirl built from primitives (identity model by debil: brown
  hair, braids, bone hairclip, paw bow, floppy ears), wagging segmented tail,
  run-cycle arms/legs, blush.
- Five low-poly deer (model by debil) with branching antlers, spots, gallop
  animation and herd AI
  (chase → telegraph → charge → graze).
- Fenced meadow arena with pine trees, flowers, drifting clouds, soft shadows,
  follow camera, HUD with hearts / bones / dash cooldown, win & lose screens.

The original terminal prototype (9×9 board, dash over deer) lives in the
Antler & Paw Labs archive; this is its 3D successor.

## License

MIT — Antler & Paw Labs 🦌🐾

## 📖 Mode catalog (28 modes, all explained)

Pick on the start screen (with 🔎 search) or via `?mode=`. Every mode is parametric data in `pvj-modes.js`; click a name to play it.

| # | Mode | ID | How it works |
|---|---|---|---|
| 1 | [🌿 Classic](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=classic) | `classic` | Collect 12 bones, dodge 5 deer, 5 hearts. The meadow as intended. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s)_ |
| 2 | [🦴 Bone Rush](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=bone-rush) | `bone-rush` | Bones vanish after 12s and respawn elsewhere. No dawdling. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, bones expire 12s)_ |
| 3 | [🦌 Stampede](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=stampede) | `stampede` | Deer charge twice as often, but your dash recharges faster. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 1.4s, charge frequency x2.0)_ |
| 4 | [🌙 Night Forest](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=night-forest) | `night-forest` | Darkness and short vision. You hear the deer before you see them. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, night)_ |
| 5 | [🌟 Golden Bone](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=golden-bone) | `golden-bone` | Golden bones worth 3 appear often. The herd wants them too. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, golden chance 50% (+3))_ |
| 6 | [☠️ Survival](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=survival) | `survival` | Endless bones; another deer joins every 30s. How long can you last? _(5 deer, 5 hearts, endless, 5 bones on field, dash 2.2s, survival, +1 deer/30s)_ |
| 7 | [🪞 Mirror Forest](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=mirror) | `mirror` | Left/right controls are inverted. Management accepts no responsibility. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, mirrored controls)_ |
| 8 | [🧑‍🎓 Intern Mode](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=intern) | `intern` | frankenstein-jr randomly teleports a bone every 12s. Genius or catastrophe. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, intern teleports bone/12s)_ |
| 9 | [❄️ Blizzard](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=blizzard) | `blizzard` | Snow fog, slippery slow deer, but bones are scarce: collect 10. _(5 deer, 5 hearts, 10 bones to win, 4 bones on field, dash 2.2s, deer speed x0.8, fog)_ |
| 10 | [🔥 Heatwave](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=heatwave) | `heatwave` | Everyone is fast and grumpy. Charges come often, dash is quick. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 1.6s, player speed x1.1, deer speed x1.2, charge frequency x1.4)_ |
| 11 | [🧘 Zen Meadow](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=zen-meadow) | `zen-meadow` | Three gentle deer, 8 hearts, 8 bones. Breathe in, collect, breathe out. _(3 deer, 8 hearts, 8 bones to win, 5 bones on field, dash 2.2s, deer speed x0.75, charge frequency x0.6)_ |
| 12 | [💀 Hardcore](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=hardcore) | `hardcore` | 8 deer, 3 hearts, 15 bones, long dash cooldown. No mercy. _(8 deer, 3 hearts, 15 bones to win, 5 bones on field, dash 3s, deer speed x1.1)_ |
| 13 | [🐣 Tiny Herd](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=tiny-herd) | `tiny-herd` | Only 2 deer, but they are very fast and charge constantly. _(2 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, deer speed x1.35, charge frequency x1.8, charge speed x1.15)_ |
| 14 | [🦌🦌 Mega Herd](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=mega-herd) | `mega-herd` | 10 deer defend the meadow. 7 hearts, because you will need them. _(10 deer, 7 hearts, 12 bones to win, 5 bones on field, dash 2.2s)_ |
| 15 | [🍖 Bone Feast](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=bone-feast) | `bone-feast` | Bones everywhere (10 at once), collect 20 before the herd notices. _(6 deer, 5 hearts, 20 bones to win, 10 bones on field, dash 2.2s)_ |
| 16 | [💔 One Heart](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=one-heart) | `one-heart` | One hit and it is over. 8 bones, slow dash, long telegraphs. _(5 deer, 1 hearts, 8 bones to win, 5 bones on field, dash 2.8s)_ |
| 17 | [💨 Dash Dancer](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=dash-dancer) | `dash-dancer` | Dash recharges in 0.7s. Dance through every charge. _(6 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 0.7s, charge frequency x1.5)_ |
| 18 | [🐌 Slow-Mo](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=slow-mo) | `slow-mo` | The whole meadow moves in slow motion. Relaxing, until it is not. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, player speed x0.65, deer speed x0.6, charge speed x0.6)_ |
| 19 | [🚀 Turbo](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=turbo) | `turbo` | Puppygirl and deer at turbo speed. 10 bones, blink and miss. _(5 deer, 5 hearts, 10 bones to win, 5 bones on field, dash 1.8s, player speed x1.35, deer speed x1.25, charge speed x1.2)_ |
| 20 | [🌫️ Foggy Dawn](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=foggy-dawn) | `foggy-dawn` | Thick dawn fog, 6 deer somewhere inside it. Follow the bones' glow. _(6 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, fog)_ |
| 21 | [🏆 Golden Rush](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=golden-rush) | `golden-rush` | Almost every bone is golden (+3). Collect 18 points fast. _(6 deer, 5 hearts, 18 bones to win, 5 bones on field, dash 2.2s, charge frequency x1.3, golden chance 80% (+3))_ |
| 22 | [🪞🦌 Mirror Stampede](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=mirror-stampede) | `mirror-stampede` | Inverted controls AND constant charges. Good luck, brain. _(5 deer, 6 hearts, 12 bones to win, 5 bones on field, dash 1.5s, charge frequency x1.8, mirrored controls)_ |
| 23 | [🧑‍🔬 Intern Chaos](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=intern-chaos) | `intern-chaos` | The intern teleports a bone every 5s and bones expire in 15s. _(5 deer, 5 hearts, 12 bones to win, 5 bones on field, dash 2.2s, bones expire 15s, intern teleports bone/5s)_ |
| 24 | [👑 Boss Deer](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=boss-deer) | `boss-deer` | One giant boss deer, huge and fast. Collect 10 bones under its nose. _(1 deer, 6 hearts, 10 bones to win, 5 bones on field, dash 2.2s, deer speed x1.15, charge speed x1.25, deer scale x1.9)_ |
| 25 | [⏱️ Speedrun](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=speedrun) | `speedrun` | Only 6 bones, but 7 fast deer. Fastest clear wins bragging rights. _(7 deer, 5 hearts, 6 bones to win, 5 bones on field, dash 1.6s, player speed x1.15, deer speed x1.15)_ |
| 26 | [♾️ Endless Feast](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=endless-feast) | `endless-feast` | Survival with a feast: 8 bones at once, a deer joins every 30s. _(5 deer, 6 hearts, endless, 8 bones on field, dash 2.2s, survival, +1 deer/30s)_ |
| 27 | [🔮 Glass Cannon](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=glass-cannon) | `glass-cannon` | 2 hearts, super fast puppygirl, golden bones worth 5. Collect 15. _(5 deer, 2 hearts, 15 bones to win, 5 bones on field, dash 2.2s, player speed x1.3, golden chance 40% (+5))_ |
| 28 | [☕ Cozy](https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=cozy) | `cozy` | 4 slow deer, 10 hearts, 6 bones, short dash cooldown. Pure comfort. _(4 deer, 10 hearts, 6 bones to win, 5 bones on field, dash 1.2s, deer speed x0.7, charge frequency x0.6)_ |

## News 2026-12-25
- 🦌 **Debil swarm batch (2026-12-25)** — 20 swarm modes in `pvj-modes.js`: blizzard, heatwave, full-moon, fog-bank, mud, ice-rink, thorn-hedge, river-crossing, antler-wall, bone-cache, decoy-bone, scent-mask, stampede-pvj, fawn-guard, pack-hunt, night-market, eclipse-pvj, gravity-pvj, echo-herd, boss-stag; signed commit by debil

- 🐝 **SWARM batch: +20 parametric modes (28 total)** — blizzard, heatwave, zen meadow, hardcore, tiny/mega herd, bone feast, one heart, dash dancer, slow-mo, turbo, foggy dawn, golden rush, mirror stampede, intern chaos, boss deer, speedrun, endless feast, glass cannon, cozy. Mode search 🔎, full English catalog above, English UI, balance pass (hit radius, invulnerability, telegraphs, herd spawn spread).

- 🦌 debil dept. files land in-repo: `models3d.js` (puppygirl/deer identity models), `deer_ai.py` (herd AI reference) and `pvj-modes.js` (mode definitions), signed commit by debil.
