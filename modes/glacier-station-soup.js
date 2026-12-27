// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "glacier-station-soup",
  "name": "🧊 Glacier Station Soup",
  "desc": "Soup night at minus twenty: slow deer in blowing snow, 8 hearts, collect 11 golden-leaning bones.",
  "family": "glacier-station-soup",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.9,
    "playerSpeed": 1,
    "deerSpeed": 0.82,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [14674677,6,34]
  },
  "rules": {
    "objective": "Collect 11 bones in the glacier-station-soup arena while 5 deer defend the meadow and the special system below keeps changing the route. Soup night at minus twenty: slow deer in blowing snow, 8 hearts, collect 11 golden-leaning bones.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D glacier-station-soup map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Soup night at the glacier station, minus twenty and the wind auditioning for a choir. The great soup pot steams in the middle of the arena and three enamel mug rings wait around it. When the station bell rings, stand in a mug ring and the cook ladles you a second wind: dash back, herd calmed by the smell alone. Eleven bones, eight hearts, slow deer in blowing snow and golden bones glowing like butter in broth. Warmth is a resource here and the queue respects it."
  },
  "system": {
    "kind": "glacier-station-soup",
    "interval": 9,
    "label": "🧊 Glacier Station Soup"
  }
};
