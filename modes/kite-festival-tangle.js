// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kite-festival-tangle",
  "name": "🪁 Kite Festival Tangle",
  "desc": "Five kites, one tangle, deer holding strings. Fast charges, dash recharges in 1.2s, collect 13.",
  "family": "kite-festival-tangle",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.68,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 13 bones in the kite-festival-tangle arena while 7 deer defend the meadow and the special system below keeps changing the route. Five kites, one tangle, deer holding strings. Fast charges, dash recharges in 1.2s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kite-festival-tangle map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Five kites, one tangle, and the deer are holding the strings like they paid for them. Three string rings mark where the lines cross low over the meadow. Dash through a ring exactly when the festival bell rings and the tangle loosens one knot at a time, returning your dash with interest. Stand still in the ring and nothing happens, the festival rewards motion. Thirteen bones, seven deer, fast charges, and a sky full of other people's hobbies."
  },
  "system": {
    "kind": "kite-festival-tangle",
    "interval": 8,
    "label": "🪁 Kite Festival Tangle"
  }
};
