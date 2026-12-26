// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "post-office-sorting",
  "name": "📮 Post Office Sorting",
  "desc": "Sort the midnight mail: bones expire in 12s, collect 14, deer keep misfiling themselves.",
  "family": "post-office-sorting",
  "params": {
    "deer": 6,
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
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect 14 bones in the post-office-sorting arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D post-office-sorting map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Midnight mail sorting: every bone is a parcel that expires in twelve seconds, fourteen must reach the right pigeonholes and six deer keep misfiling themselves into your route. The sorting wall on the north side is where the stamps get licked and the dash gets returned. Be at the wall when the sorting bell rings and the postmaster hands your dash back with the urgent sack. Let parcels expire in the middle and the herd will deliver itself to you instead."
  },
  "system": {
    "kind": "post-office-sorting",
    "interval": 8,
    "label": "📮 Post Office Sorting"
  }
};
