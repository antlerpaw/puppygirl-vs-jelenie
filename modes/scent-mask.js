// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "scent-mask",
  "name": "🌸 Scent Mask",
  "desc": "After each bone deer lose your scent: slow deer, quick dash, flower cover.",
  "family": "scent-mask",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1.0,
    "deerSpeed": 0.82,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the scent-mask arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D scent-mask map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Flower beds across the meadow scrub your scent clean. Cross a bed after every bone and the herd loses the trail, charges at shadows and mills about confused. Stay in open grass too long and your scent builds until every deer knows exactly where the puppygirl is."
  },
  "system": {
    "kind": "scent-mask",
    "interval": 8,
    "label": "🌸 Scent Mask"
  }
};
