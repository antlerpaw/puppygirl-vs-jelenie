// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "greenhouse-watering",
  "name": "🌱 Greenhouse Watering",
  "desc": "Water every seedling before the sun climbs: bones expire in 13s, collect 14, deer knock over the pots.",
  "family": "greenhouse-watering",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect 14 bones in the greenhouse-watering arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D greenhouse-watering map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every seedling wants water before the sun climbs over the glass, and every bone wilts in thirteen seconds if nobody reaches it. Six deer knock over pots for sport, fourteen bones have to be gathered between the rows and the watering can is heavier than it looks. Stand in a seedling ring when the sprinkler bell rings and the mist hands your dash back, cool and green. Let the rows dry out in the open and the herd will compost your route."
  },
  "system": {
    "kind": "greenhouse-watering",
    "interval": 8,
    "label": "🌱 Greenhouse Watering"
  }
};
