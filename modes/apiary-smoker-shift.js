// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "apiary-smoker-shift",
  "name": "🐝 Apiary Smoker Shift",
  "desc": "Smoker in one paw, veil on, bees negotiating. Bones expire in 12s, mirror controls, collect 12.",
  "family": "apiary-smoker-shift",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "mirror": true,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect 12 bones in the apiary-smoker-shift arena while 6 deer defend the meadow and the special system below keeps changing the route. Smoker in one paw, veil on, bees negotiating. Bones expire in 12s, mirror controls, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D apiary-smoker-shift map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Smoker in one paw, veil on, bees negotiating terms. Mirror controls, bones expiring in twelve seconds, six deer pretending they are not afraid of the hives. Three hive rings hum around the apiary. When the shift bell rings, stand in a hive ring and puff the smoker: calm smoke rolls out, dash returned, herd suddenly very reasonable. Twelve bones, six hearts, and honey that tastes like diplomacy."
  },
  "system": {
    "kind": "apiary-smoker-shift",
    "interval": 8,
    "label": "🐝 Apiary Smoker Shift"
  }
};
