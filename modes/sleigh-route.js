// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sleigh-route",
  "name": "🎄 Sleigh Route",
  "desc": "Night delivery run: golden bones are chimneys, bones expire in 14s, collect 15.",
  "family": "sleigh-route",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "night": true,
    "goldenChance": 0.45,
    "goldenValue": 3,
    "boneLifetime": 14
  },
  "rules": {
    "objective": "Collect 15 bones in the sleigh-route arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sleigh-route map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Chimneys dot the snowy night meadow and golden bones are deliveries that expire in fourteen seconds. The sleigh bells ring faster the longer a delivery waits, and the herd of reindeer cousins charges anyone who is late. Route the chimneys in a loop and never cross your own sleigh tracks twice."
  },
  "system": {
    "kind": "sleigh-route",
    "interval": 8,
    "label": "🎄 Sleigh Route"
  }
};
