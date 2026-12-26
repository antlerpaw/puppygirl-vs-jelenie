// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "last-meadow-stand",
  "name": "🏹 Last Meadow Stand",
  "desc": "Survival at dawn: 7 deer to start, another joins every 30s, 8 bones, 7 hearts.",
  "family": "last-meadow-stand",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.6,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "survival": true
  },
  "rules": {
    "objective": "Survive the last-meadow-stand arena while 7 deer defend the meadow and reinforcements keep arriving.",
    "win": "Last as long as you can: survival has no bone target, another deer joins every 30 seconds, so the score is time and bones gathered before the meadow wins.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D last-meadow-stand map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Dawn, seven deer, eight bones on the field and another deer joining every thirty seconds until the meadow itself runs out of patience. There is no finish line, only the banner and how long you stand under it. Hold the banner ring when the horn sounds and the stand returns your dash and a breath. Wander off alone and the reinforcements will introduce themselves."
  },
  "system": {
    "kind": "last-meadow-stand",
    "interval": 8,
    "label": "🏹 Last Meadow Stand"
  }
};
