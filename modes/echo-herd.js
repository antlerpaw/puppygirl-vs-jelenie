// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "echo-herd",
  "name": "👻 Echo Herd",
  "desc": "Ghost deer repeat their moves, solid. 9 deer, 7 hearts, echoes bite.",
  "family": "echo-herd",
  "params": {
    "deer": 9,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.95,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the echo-herd arena while 9 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D echo-herd map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every charge leaves a ghost echo that repeats the same line three seconds later, solid as the original. Nine deer means the meadow fills with yesterday's charges, and the safe lane is always the one nobody used recently. The echo bell at the centre wipes all ghosts when you ring it with a dash."
  },
  "system": {
    "kind": "echo-herd",
    "interval": 8,
    "label": "👻 Echo Herd"
  }
};
