// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pantry-raid",
  "name": "🧺 Pantry Raid",
  "desc": "The pantry door is open and the herd knows. Golden bones on the good shelf, collect 15.",
  "family": "pantry-raid",
  "params": {
    "deer": 6,
    "hearts": 5,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 15 bones in the pantry-raid arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pantry-raid map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The pantry door is open, the good shelf holds golden bones and six deer have also read the invitation. Raid the shelf ring when the pantry bell rings and the shelves hand your dash back with the jam. Graze the low shelves slowly and the herd will finish the raid and leave you the crumbs and the charges."
  },
  "system": {
    "kind": "pantry-raid",
    "interval": 8,
    "label": "🧺 Pantry Raid"
  }
};
