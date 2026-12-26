// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "aquarium-feeding",
  "name": "🐠 Aquarium Feeding",
  "desc": "Flakes on the water and the herd at the glass. Golden bones glow, collect 15, dash through the splash.",
  "family": "aquarium-feeding",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.45,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 15 bones in the aquarium-feeding arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D aquarium-feeding map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Flakes on the water, the whole herd pressed to the glass and golden bones glowing like the good fish food. Fifteen bones, six deer who have never once been fed on schedule and a splash zone in the middle of everything. Dash through a splash ring when the feeding bell rings and the water throws your dash back with the flakes. Stand dry and sensible at the edge and the herd will tap the glass with antlers until you move."
  },
  "system": {
    "kind": "aquarium-feeding",
    "interval": 8,
    "label": "🐠 Aquarium Feeding"
  }
};
