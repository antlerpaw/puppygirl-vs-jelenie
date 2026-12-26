// New era handcrafted per-mode rules file (rewrite batch 4, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "river-crossing",
  "name": "🏞️ River Crossing",
  "desc": "A river splits the meadow: bones far apart, collect 10, bridges are everything.",
  "family": "river-crossing",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1.05,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 10 bones in the river-crossing arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D river-crossing map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A river cuts the meadow in two and only three bones surface at a time, always on the wrong bank. The plank bridges are the whole game: cross a bridge when the ferry bell rings and the current carries your dash back to you. Swim the long way and the deer will be waiting on the far shore, dry and smug."
  },
  "system": {
    "kind": "river-crossing",
    "interval": 8,
    "label": "🏞️ River Crossing"
  }
};
