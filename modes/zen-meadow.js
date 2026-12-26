// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "zen-meadow",
  "name": "🧘 Zen Meadow",
  "desc": "Three gentle deer, 8 hearts, 8 bones. Breathe in, collect, breathe out, ring the circle.",
  "family": "zen",
  "params": {
    "deer": 3,
    "hearts": 8,
    "bonesToWin": 8,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.75,
    "chargeEvery": 1.6,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 8 bones in the zen arena while 3 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 8 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D zen map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Three gentle deer, eight hearts, eight bones, and a breathing circle of pale stones at the centre of the meadow. Every ten seconds the circle completes one slow breath. If puppygirl is inside it, the herd grazes in sympathy and her dash returns, because calm is contagious and the mode keeps score of that too. Outside the circle nothing punishes her; Zen Meadow is a lesson, not a trap. Collect at walking pace, return to the circle to breathe, and finish unhurried on purpose."
  },
  "system": {
    "kind": "zen",
    "interval": 10,
    "label": "🧘 Zen Meadow"
  }
};
