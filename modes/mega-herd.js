// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mega-herd",
  "name": "🦌🦌 Mega Herd",
  "desc": "10 deer defend the meadow. 7 hearts, because you will need them, and the census bell counts.",
  "family": "mega-herd",
  "params": {
    "deer": 10,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the mega-herd arena while 10 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mega-herd map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ten deer is not a herd, it is a census problem. A counting bell hangs over the centre. Stand in its ring when it tolls and every deer stops to be counted, grazing while puppygirl takes the bones they were guarding. Outside the ring the bell does nothing and ten sets of antlers remember their job. Route bone to bone through the bell, never across open meadow."
  },
  "system": {
    "kind": "mega-herd",
    "interval": 9,
    "label": "🦌🦌 Mega Herd"
  }
};
