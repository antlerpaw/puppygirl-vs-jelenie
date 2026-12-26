// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "last-post-home",
  "name": "🌃 Last Post Home",
  "desc": "Survival on the last delivery round: 6 deer to start, golden bones in your bag, last as long as you can.",
  "family": "last-post-home",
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
    "survival": true,
    "goldenChance": 0.35,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Survive the last-post-home arena while 6 deer defend the meadow and reinforcements keep arriving.",
    "win": "Last as long as you can: survival has no bone target, another deer joins every 30 seconds, so the score is time and bones gathered before the meadow wins.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D last-post-home map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The last delivery round of the night, golden bones in the bag and no finish line on the route card. Six deer to start, another joining every thirty seconds like a house that keeps ordering, seven hearts between puppygirl and the walk home. Hold the postbox ring when the midnight bell rings and the round hands your dash back with a breath. Drift down dark streets alone and the reinforcements will know every shortcut you forgot."
  },
  "system": {
    "kind": "last-post-home",
    "interval": 8,
    "label": "🌃 Last Post Home"
  }
};
