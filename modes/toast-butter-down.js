// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "toast-butter-down",
  "name": "🍞 Toast Butter Down",
  "desc": "Murphy runs the meadow: bones expire in 8s, mirror controls, but golden bones are everywhere.",
  "family": "toast-butter-down",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "mirror": true,
    "boneLifetime": 8,
    "goldenChance": 0.5,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 14 bones in the toast-butter-down arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D toast-butter-down map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Murphy's law is the house rule: the toast always lands butter down, your controls are mirrored, bones expire in eight seconds and half of them are golden to tempt you anyway. Fourteen points on a breakfast plate guarded by five deer who know exactly which way you meant to go. Land in the mirrored quadrant when the plate bell rings and Murphy relents, returning your dash. Trust your instincts and you will steer butter-first into the herd."
  },
  "system": {
    "kind": "toast-butter-down",
    "interval": 8,
    "label": "🍞 Toast Butter Down"
  }
};
