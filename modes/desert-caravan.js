// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "desert-caravan",
  "name": "🐪 Desert Caravan",
  "desc": "Load the camels before the heat stands up. Bones are scarce, golden bones pay triple, collect 15 points.",
  "family": "desert-caravan",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1.08,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.55,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the desert-caravan arena while 6 deer defend the meadow and the special system below keeps changing the route. Load the camels before the heat stands up. Bones are scarce, golden bones pay triple, collect 15 points.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D desert-caravan map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Three bones at a time in a whole desert, and more than half of them golden, because the caravan pays triple for shine. Loading rings mark where the camels kneel; stand in one at the caravan bell and the lead camel, who respects punctuality, returns your dash. The heat stands up a little more each bell, the deer have claimed the only shade, and fifteen points is a long walk with good luggage."
  },
  "system": {
    "kind": "desert-caravan",
    "interval": 9,
    "label": "🐪 Desert Caravan"
  }
};
