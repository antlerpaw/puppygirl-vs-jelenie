// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "allotment-pumpkin-weigh",
  "name": "🎃 Allotment Pumpkin Weigh",
  "desc": "Pumpkin weigh in at the allotments, scales groaning. Bones everywhere, collect 18, herd entered a marrow.",
  "family": "allotment-pumpkin-weigh",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 18 bones in the allotment-pumpkin-weigh arena while 6 deer defend the meadow and the special system below keeps changing the route. Pumpkin weigh in at the allotments, scales groaning. Bones everywhere, collect 18, herd entered a marrow.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D allotment-pumpkin-weigh map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Pumpkin weigh-in at the allotments and the scales are already groaning. Bones everywhere, eight on the field, eighteen to collect, and the herd has entered a marrow out of spite. Three scale rings mark the judging table. When the weigh bell rings, stand in a scale ring and heave your pumpkin onto the platform: dash back, herd calmed, judges impressed. Seven hearts, six deer, and glory measured in kilograms and gossip."
  },
  "system": {
    "kind": "allotment-pumpkin-weigh",
    "interval": 9,
    "label": "🎃 Allotment Pumpkin Weigh"
  }
};
