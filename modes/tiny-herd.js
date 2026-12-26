// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tiny-herd",
  "name": "🐣 Tiny Herd",
  "desc": "Only 2 deer, but they are very fast and charge constantly. Speed gates reward the brave.",
  "family": "tiny-herd",
  "params": {
    "deer": 2,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.35,
    "chargeEvery": 0.55,
    "chargeSpeed": 1.15,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the tiny-herd arena while 2 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tiny-herd map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Two deer, no herd to hide behind, and both of them are sprinters. Three speed gates stand across the meadow. Dash through a gate while a deer is telegraphing and the gate slams your dash back and calms the charger, because the little herd respects a puppygirl who runs at the charge instead of away from it. Miss the gate and you are just two fast deer away from a very short story."
  },
  "system": {
    "kind": "tiny-herd",
    "interval": 7,
    "label": "🐣 Tiny Herd"
  }
};
