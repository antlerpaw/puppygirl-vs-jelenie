# 🐾 Puppygirl vs Jelenie 3D 🦌

A tiny 3D arena game by **Antler & Paw Labs** — the puppygirl wants the bones,
the deer herd defends the meadow. Built with [three.js](https://threejs.org/)
in a single `index.html`, no build step.

> It escaped, but it shipped.

## Play

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

(three.js loads from CDN, so you need internet on first load.)

## How to play

- **Goal:** collect **12 bones** 🦴 before the herd tramples you (5 ❤️).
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

## Modes (debil dept.)

Pick on the start screen or via `?mode=`: `classic`, `bone-rush` (bones
vanish after 12s), `stampede` (charges twice as often, faster dash),
`night-forest` (dark, short vision), `golden-bone` (golden bone worth 3),
`survival` (endless, a deer joins every 30s), `mirror` (inverted left/right),
`intern` (frankenstein-jr teleports a bone). Mode definitions live in
`pvj-modes.js` by debil, adapted from turns to real-time seconds.

## News 2026-12-25
- 🦌 **Debil swarm batch (2026-12-25)** — 20 swarm modes in `pvj-modes.js`: blizzard, heatwave, full-moon, fog-bank, mud, ice-rink, thorn-hedge, river-crossing, antler-wall, bone-cache, decoy-bone, scent-mask, stampede-pvj, fawn-guard, pack-hunt, night-market, eclipse-pvj, gravity-pvj, echo-herd, boss-stag; signed commit by debil

- 🦌 debil dept. files land in-repo: `models3d.js` (puppygirl/deer identity models), `deer_ai.py` (herd AI reference) and `pvj-modes.js` (mode definitions), signed commit by debil.
