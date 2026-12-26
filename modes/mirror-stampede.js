// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mirror-stampede",
  "name": "🪞🦌 Mirror Stampede",
  "desc": "Inverted controls AND constant charges. Good luck, brain, the mirror gates grade you.",
  "family": "mirror-stampede",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.55,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "mirror": true
  },
  "rules": {
    "objective": "Collect 12 bones in the mirror-stampede arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mirror-stampede map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Mirror controls and a stampede at the same time, because the orgia loves you. Two mirror gates grade your confusion: cross to the mirrored quadrant when the gates chime and your dash returns, proof your brain flipped in time. Think in deer, not directions. The charge you dodge left is the one your hands send you right into, until the gates teach you."
  },
  "system": {
    "kind": "mirror-stampede",
    "interval": 7,
    "label": "🪞🦌 Mirror Stampede"
  }
};
