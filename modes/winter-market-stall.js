// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "winter-market-stall",
  "name": "🎪 Winter Market Stall",
  "desc": "Set up the stall in fog and fairy lights. Six deer browse aggressively, collect 13, long telegraphs.",
  "family": "winter-market-stall",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.35,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "fog": [
      15134194,
      7,
      36
    ]
  },
  "rules": {
    "objective": "Collect bones in the winter-market-stall arena while 6 deer defend the meadow and the special system below keeps changing the route. Set up the stall in fog and fairy lights. Six deer browse aggressively, collect 13, long telegraphs.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D winter-market-stall map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 1.35 seconds.",
    "special": "Fog, fairy lights, and six deer browsing aggressively with long telegraphs, like shoppers who announce every charge in advance. The stall only opens when you stand in its lantern ring at the market bell; opened on time, the first customer is always kind and your dash comes back with change. Thirteen bones of stock, seven hearts of patience, and a queue that believes haggling is a contact sport."
  },
  "system": {
    "kind": "winter-market-stall",
    "interval": 9,
    "label": "🎪 Winter Market Stall"
  }
};
