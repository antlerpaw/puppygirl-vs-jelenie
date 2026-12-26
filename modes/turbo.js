// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "turbo",
  "name": "🚀 Turbo",
  "desc": "Puppygirl and deer at turbo speed. 10 bones, blink and miss the launch pads.",
  "family": "turbo",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 1.8,
    "playerSpeed": 1.35,
    "deerSpeed": 1.25,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.2,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 10 bones in the turbo arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D turbo map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Turbo speed for everyone, ten bones, and launch pads that only work at full sprint. Hit a pad while dashing and it throws you across the meadow with your dash back, a free reposition the deer cannot match. Hit it walking and it is a round rug. At this speed the telegraph is a rumour, so route by pads and never brake in a charge lane."
  },
  "system": {
    "kind": "turbo",
    "interval": 6,
    "label": "🚀 Turbo"
  }
};
