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
