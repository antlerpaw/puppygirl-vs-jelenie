// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bookbinder-gold-leaf",
  "name": "👑 Bookbinder Gold Leaf",
  "desc": "Gold leaf on the spine and the herd wants a signed copy. Night, golden bones, collect 13 by lamplight.",
  "family": "bookbinder-gold-leaf",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.45,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect 13 bones in the bookbinder-gold-leaf arena while 6 deer defend the meadow and the special system below keeps changing the route. Gold leaf on the spine and the herd wants a signed copy. Night, golden bones, collect 13 by lamplight.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bookbinder-gold-leaf map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Gold leaf on the spine and the herd wants a signed copy. Night work by lamplight, golden bones pressed between pages, thirteen to collect before the glue sets. Three lamp rings glow around the bindery bench. When the binder bell rings, stand in a lamp ring and lay the leaf without breathing on it: dash back, herd hushed like a reading room. Six deer, six hearts, and a book so beautiful even the charges slow down to look. Almost."
  },
  "system": {
    "kind": "bookbinder-gold-leaf",
    "interval": 10,
    "label": "👑 Bookbinder Gold Leaf"
  }
};
