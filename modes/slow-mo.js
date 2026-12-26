// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "slow-mo",
  "name": "🐌 Slow-Mo",
  "desc": "The whole meadow moves in slow motion. Relaxing, until the hourglass turns.",
  "family": "slow-mo",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 0.65,
    "deerSpeed": 0.6,
    "chargeEvery": 1.0,
    "chargeSpeed": 0.6,
    "telegraph": 1.6,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the slow-mo arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D slow-mo map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 1.6 seconds.",
    "special": "Everything moves like honey, including you. A great hourglass turns over the centre ring, and while its sand falls the herd dreams in slow motion. Stand in the ring when it flips and the dream deepens, calming every deer for one long breath. The trap is comfort: slow deer still corner a slow puppygirl who stops planning two bones ahead."
  },
  "system": {
    "kind": "slow-mo",
    "interval": 11,
    "label": "🐌 Slow-Mo"
  }
};
