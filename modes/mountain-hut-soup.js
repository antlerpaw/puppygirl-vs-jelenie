// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mountain-hut-soup",
  "name": "🍲 Mountain Hut Soup",
  "desc": "Soup for twelve hikers, one pot. Slow deer, 8 hearts, collect 12 bowls before the weather closes in.",
  "family": "mountain-hut-soup",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.9,
    "playerSpeed": 1.0,
    "deerSpeed": 0.82,
    "chargeEvery": 1.4,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the mountain-hut-soup arena while 5 deer defend the meadow and the special system below keeps changing the route. Soup for twelve hikers, one pot. Slow deer, 8 hearts, collect 12 bowls before the weather closes in.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mountain-hut-soup map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Twelve hikers are coming down through the weather and the pot only holds one ladle of courage at a time. Steam rings rise around the hut stove; stand in the steam when the hut bell rings and the soup throws your dash back hot and ready. The deer are slow but they queue like hikers who have read the menu, and every bowl you carry past them is a bowl they believe was theirs. Weather closes in a little more each bell, so early bowls are errands and late bowls are expeditions."
  },
  "system": {
    "kind": "mountain-hut-soup",
    "interval": 8,
    "label": "🍲 Mountain Hut Soup"
  }
};
