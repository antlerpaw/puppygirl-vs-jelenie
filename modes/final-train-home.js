// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "final-train-home",
  "name": "🚉 Final Train Home",
  "desc": "Survival on the platform at dawn: 6 deer to start, golden bones in your pocket, last as long as you can.",
  "family": "final-train-home",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 5,
    "dashCd": 1.7,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.35,
    "goldenValue": 3,
    "survival": true
  },
  "rules": {
    "objective": "Survive the final-train-home arena while 6 deer defend the meadow and reinforcements keep arriving.",
    "win": "Last as long as you can: survival has no bone target, another deer joins every 30 seconds, so the score is time and bones gathered before the meadow wins.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D final-train-home map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Dawn on the platform, the final train home is not coming, six deer are already waiting and another joins every thirty seconds like it missed the same connection. Golden bones in your pocket, seven hearts and no finish line, only the departure board and how long you last under it. Hold the platform ring when the station bell rings and the stand returns your dash and a breath. Wander down the tracks alone and the reinforcements will check your ticket."
  },
  "system": {
    "kind": "final-train-home",
    "interval": 8,
    "label": "🚉 Final Train Home"
  }
};
