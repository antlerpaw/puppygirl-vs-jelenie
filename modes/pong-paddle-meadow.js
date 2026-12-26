// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pong-paddle-meadow",
  "name": "🏓 Pong Paddle Meadow",
  "desc": "A paddle deer bounces a rally ball across the meadow while puppygirl collects bones between returns. Collect bones while 5 deer charge through the hybrid arena.",
  "family": "pong",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 6,
    "dashCd": 1.0,
    "playerSpeed": 1.0,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 12 bones in the pong arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pong map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.0 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The meadow is a true 3D pong court with raised rails and a centre net. A rally clock alternates the live half every four seconds. Crossing into the live half before the return resets dash and makes the herd graze for a breath, so position matters as much as bone routing. Missing the return leaves dash on cooldown and the next charge arrives sooner."
  },
  "system": {
    "kind": "pong",
    "interval": 4,
    "label": "🏓 Pong Paddle Meadow"
  }
};
