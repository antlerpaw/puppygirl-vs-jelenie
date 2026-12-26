// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "breakout-brick-hedge",
  "name": "🧱 Breakout Brick Hedge",
  "desc": "A brick hedge caps the field and every bone chips a brick, clear the hedge before the paddle deer drops you. Collect bones while 7 deer charge through the hybrid arena.",
  "family": "breakout",
  "params": {
    "deer": 7,
    "hearts": 10,
    "bonesToWin": 19,
    "boneCount": 9,
    "dashCd": 1.21,
    "playerSpeed": 1.07,
    "deerSpeed": 1.02,
    "chargeEvery": 1.04,
    "chargeSpeed": 1.07,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 19 bones in the breakout arena while 7 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 19 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 10 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D breakout map geometry stands in the three.js meadow, with 9 bones on the field, dash cooldown 1.21 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A raised 3D brick hedge caps the far field and puppygirl is the paddle. Every fifth bone chips a whole row, the herd staggers into a graze and dash returns. The win is clearing the hedge bone by bone, so protect the paddle line and never let a charge push you out of the return lane."
  },
  "system": {
    "kind": "breakout",
    "interval": 5,
    "label": "🧱 Breakout Brick Hedge"
  }
};
