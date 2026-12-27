// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "dumpling-steamer-clouds",
  "name": "🥟 Dumpling Steamer Clouds",
  "desc": "Steam clouds hide the herd at the night market. Night, fog, golden bones, collect 14.",
  "family": "dumpling-steamer-clouds",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3,
    "fog": [2763326,6,32],
    "night": true
  },
  "rules": {
    "objective": "Collect 14 bones in the dumpling-steamer-clouds arena while 6 deer defend the meadow and the special system below keeps changing the route. Steam clouds hide the herd at the night market. Night, fog, golden bones, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D dumpling-steamer-clouds map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Steam clouds hide the herd at the night market and the bamboo steamers are stacked like small pagodas. Night, fog and golden bones, fourteen to collect while six deer browse the stalls. Three steamer rings breathe around the stacks. On the market bell, stand in a ring and lift the lid: the steam cloud swallows you whole, dash returned and a breath of invulnerability while the herd sniffs the wrong dumpling. Delicious cover, zero calories."
  },
  "system": {
    "kind": "dumpling-steamer-clouds",
    "interval": 8,
    "label": "🥟 Dumpling Steamer Clouds"
  }
};
