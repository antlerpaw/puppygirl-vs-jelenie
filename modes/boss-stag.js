// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "boss-stag",
  "name": "🦌👑 Boss Stag",
  "desc": "One boss stag, huge, charges in an L. Collect 12 under the antler throne.",
  "family": "boss-stag",
  "params": {
    "deer": 1,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.2,
    "chargeEvery": 0.8,
    "chargeSpeed": 1.3,
    "telegraph": 0.9,
    "invuln": 2.2,
    "deerScale": 2.1
  },
  "rules": {
    "objective": "Collect 12 bones in the boss-stag arena while 1 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D boss-stag map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One boss stag, twice the deer and all of the crown, charges in a knight's L across the throne meadow. Straight dodges walk into the second leg of the L, so the safe move is always diagonal and early. Bait the L through the antler throne arch and the crown catches, stunning the king for a free harvest."
  },
  "system": {
    "kind": "boss-stag",
    "interval": 8,
    "label": "🦌👑 Boss Stag"
  }
};
