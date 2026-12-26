// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mirror-lake",
  "name": "🪞 Mirror Lake",
  "desc": "Reflections invert left and right on the lake ice. Slow deer, quick dash, collect 10.",
  "family": "mirror-lake",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.1,
    "deerSpeed": 0.85,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "mirror": true
  },
  "rules": {
    "objective": "Collect 10 bones in the mirror-lake arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mirror-lake map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The lake is a mirror, your reflection runs the controls and left is right until your brain files a complaint. The deer are slow and your dash is quick, which is the lake being merciful. Skate the mirrored quadrant when the surface bell rings and the reflection hands your dash back. Trust your instincts and you will steer into the herd with confidence."
  },
  "system": {
    "kind": "mirror-lake",
    "interval": 8,
    "label": "🪞 Mirror Lake"
  }
};
