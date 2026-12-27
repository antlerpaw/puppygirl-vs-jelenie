// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cable-car-cloud-sea",
  "name": "🚠 Cable Car Cloud Sea",
  "desc": "Above a sea of cloud the herd still finds you. Fog, survival, 7 deer to start, golden bones.",
  "family": "cable-car-cloud-sea",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [15265524,6,36],
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the cable-car-cloud-sea arena while 7 deer defend the meadow and the special system below keeps changing the route. Above a sea of cloud the herd still finds you. Fog, survival, 7 deer to start, golden bones.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cable-car-cloud-sea map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Above a sea of cloud the herd still finds you, because deer have no respect for altitude. Fog, survival, seven deer to start and golden bones glinting through the white. Three tower rings mark the cable car pylons. On the departure bell, stand in a tower ring and ride the cabin shadow across: dash returned, herd calmed, breath caught. There is no finish line up here, only the next cabin and a herd that commutes."
  },
  "system": {
    "kind": "cable-car-cloud-sea",
    "interval": 10,
    "label": "🚠 Cable Car Cloud Sea"
  }
};
