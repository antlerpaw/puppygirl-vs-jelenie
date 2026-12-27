// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lighthouse-lamp-round",
  "name": "🗼 Lighthouse Lamp Round",
  "desc": "Light the lamp before the boats round the point. Fog, golden bones, collect 13 while the herd watches the beam.",
  "family": "lighthouse-lamp-round",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [2765892,6,34]
  },
  "rules": {
    "objective": "Collect 13 bones in the lighthouse-lamp-round arena while 6 deer defend the meadow and the special system below keeps changing the route. Light the lamp before the boats round the point. Fog, golden bones, collect 13 while the herd watches the beam.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lighthouse-lamp-round map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Light the lamp before the boats round the point. Fog, golden bones, six deer watching the beam like it owes them money. The lamp room ring circles the lighthouse base and two rock rings mark the shore path. On the fog bell, stand in the lamp ring and trim the wick: the beam swings wide, dash returned, herd calmed in the sweep. Thirteen bones, six hearts, and a coastline that trusts a puppygirl with the light."
  },
  "system": {
    "kind": "lighthouse-lamp-round",
    "interval": 10,
    "label": "🗼 Lighthouse Lamp Round"
  }
};
