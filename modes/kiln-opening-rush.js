// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kiln-opening-rush",
  "name": "🏺 Kiln Opening Rush",
  "desc": "Kiln opening morning: warm pots, curious deer, no touching the glaze. Fast charges, collect 14.",
  "family": "kiln-opening-rush",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.7,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 14 bones in the kiln-opening-rush arena while 7 deer defend the meadow and the special system below keeps changing the route. Kiln opening morning: warm pots, curious deer, no touching the glaze. Fast charges, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kiln-opening-rush map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Kiln opening morning and the whole meadow smells of warm clay and anticipation. Seven deer charge fast between the shelves, fourteen bones to collect, and nobody, absolutely nobody, touches the glaze. Three cooling rings wait around the kiln mouth. When the kiln bell rings, stand in a ring and lift a pot with both paws: dash returned, herd calmed by the reveal, one perfect bowl. Fast charges, quick dash, and pottery that survived the night deserves a puppygirl who survives the morning."
  },
  "system": {
    "kind": "kiln-opening-rush",
    "interval": 8,
    "label": "🏺 Kiln Opening Rush"
  }
};
