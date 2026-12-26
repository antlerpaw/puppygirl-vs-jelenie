// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "gingerbread-village",
  "name": "🍪 Gingerbread Village",
  "desc": "Sweet streets, scarce bones: only 3 on the field, collect 9, deer guard the bakery.",
  "family": "gingerbread-village",
  "params": {
    "deer": 6,
    "hearts": 5,
    "bonesToWin": 9,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.05,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 9 bones in the gingerbread-village arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 9 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D gingerbread-village map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The village is gingerbread, the streets are icing and only three bones sit on the field at a time, because the bakery guards its stock with six deer. Run the icing crossroads when the oven bell rings and the bakers hand your dash back warm. Linger by the gumdrop fences and you become a decoration."
  },
  "system": {
    "kind": "gingerbread-village",
    "interval": 8,
    "label": "🍪 Gingerbread Village"
  }
};
