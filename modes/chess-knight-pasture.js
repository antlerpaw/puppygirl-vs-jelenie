// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "chess-knight-pasture",
  "name": "♞ Chess Knight Pasture",
  "desc": "Deer move like chess pieces, knights jumping in L shapes, capture the king bone while avoiding rook lanes. Collect bones while 8 deer charge through the hybrid arena.",
  "family": "chess",
  "params": {
    "deer": 8,
    "hearts": 10,
    "bonesToWin": 15,
    "boneCount": 9,
    "dashCd": 1.09,
    "playerSpeed": 1.03,
    "deerSpeed": 0.98,
    "chargeEvery": 0.96,
    "chargeSpeed": 1.03,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 15 bones in the chess arena while 8 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 10 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D chess map geometry stands in the three.js meadow, with 9 bones on the field, dash cooldown 1.09 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The pasture is a raised 3D chessboard. Every ten seconds the nearest deer makes a knight jump in an L, landing beside puppygirl's route instead of charging in a straight line. Read the jump squares, keep dash for the landing, and never camp on a rook lane while the board is thinking."
  },
  "system": {
    "kind": "chess",
    "interval": 10,
    "label": "♞ Chess Knight Pasture"
  }
};
