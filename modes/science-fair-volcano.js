// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "science-fair-volcano",
  "name": "🔬 Science Fair Volcano",
  "desc": "The volcano table erupts on schedule. Mirror controls, bones expire in 11s, golden bones, collect 14.",
  "family": "science-fair-volcano",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 14,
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
    "mirror": true,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the science-fair-volcano arena while 5 deer defend the meadow and the special system below keeps changing the route. The volcano table erupts on schedule. Mirror controls, bones expire in 11s, golden bones, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D science-fair-volcano map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The volcano is papier mache, the eruption is baking soda, and the judges are deer who have seen this project forty times. Mirror controls because the display board is facing the wrong way. When the eruption bell rings, dash through a lava ring and the foam throws your dash back in a spectacular, educational arc. Bones expire in eleven seconds, roughly the half life of a science fair volcano's dignity."
  },
  "system": {
    "kind": "science-fair-volcano",
    "interval": 8,
    "label": "🔬 Science Fair Volcano"
  }
};
