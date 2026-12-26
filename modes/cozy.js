// New era handcrafted per-mode rules file (rewrite batch 4, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cozy",
  "name": "☕ Cozy",
  "desc": "4 slow deer, 10 hearts, 6 bones, short dash cooldown. Pure comfort, warm blanket included.",
  "family": "cozy",
  "params": {
    "deer": 4,
    "hearts": 10,
    "bonesToWin": 6,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.7,
    "chargeEvery": 1.8,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 6 bones in the cozy arena while 4 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 6 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 10 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cozy map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Four slow deer, ten hearts, six bones and a teapot that never quite empties. Sit in the blanket circle when the kettle sings and the whole meadow exhales with you, dash restored, herd grazing. Cozy is not the absence of danger, it is danger that has been offered a biscuit and accepted."
  },
  "system": {
    "kind": "cozy",
    "interval": 10,
    "label": "☕ Cozy"
  }
};
