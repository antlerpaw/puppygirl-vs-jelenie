// New era handcrafted per-mode rules file (rewrite batch 4, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-rink",
  "name": "🧊 Ice Rink",
  "desc": "Everyone slides: fast movement, long charges, slippery dash across the frozen rink.",
  "family": "ice-rink",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.6,
    "playerSpeed": 1.15,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.2,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the ice-rink arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice-rink map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The whole meadow is a rink and nobody brought brakes. You glide fast, charges run long, and the dash takes its sweet time coming back. Carve through the centre circle at speed when the skate bell chimes and the edge you hold returns your dash. Stop in the middle to think and physics will think for you."
  },
  "system": {
    "kind": "ice-rink",
    "interval": 7,
    "label": "🧊 Ice Rink"
  }
};
