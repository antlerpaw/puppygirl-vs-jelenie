// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "dice-race-track",
  "name": "🎲 Dice Race Track",
  "desc": "A dice roll moves a rival deer token around the race loop, reach the finish bone first. Collect bones while 9 deer charge through the hybrid arena.",
  "family": "dice",
  "params": {
    "deer": 9,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.12,
    "playerSpeed": 1.04,
    "deerSpeed": 0.99,
    "chargeEvery": 0.98,
    "chargeSpeed": 1.04,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 16 bones in the dice arena while 9 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D dice map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A 3D race loop circles the meadow. Every nine seconds the dice roll in the open: high rolls refresh dash and move a bone to the finish straight, low rolls teleport a bone away and wake the herd. It is a race against variance, so bank bones early and do not save dash for a perfect lap that may never come."
  },
  "system": {
    "kind": "dice",
    "interval": 9,
    "label": "🎲 Dice Race Track"
  }
};
