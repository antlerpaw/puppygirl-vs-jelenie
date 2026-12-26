// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "one-heart",
  "name": "💔 One Heart",
  "desc": "One hit and it is over. 8 bones, slow dash, long telegraphs, and a glass heart shrine.",
  "family": "one-heart",
  "params": {
    "deer": 5,
    "hearts": 1,
    "bonesToWin": 8,
    "boneCount": 5,
    "dashCd": 2.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.3,
    "invuln": 3
  },
  "rules": {
    "objective": "Collect 8 bones in the one-heart arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 8 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 1 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D one-heart map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.8 seconds and deer charge telegraph 1.3 seconds.",
    "special": "One heart, eight bones, no second draft. A glass heart shrine stands in the centre and it is the only mercy in the mode: reach it untouched and it returns your dash and a breath of invulnerability, exactly once per toll. The telegraphs are long and honest, so every death is a reading comprehension failure. Read the deer, not the bones."
  },
  "system": {
    "kind": "one-heart",
    "interval": 10,
    "label": "💔 One Heart"
  }
};
