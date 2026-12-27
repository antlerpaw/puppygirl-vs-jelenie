// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "chess-club-blitz",
  "name": "♟️ Chess Club Blitz",
  "desc": "Blitz night in the meadow: mirror controls, bones expire in 10s, collect 12 before your flag falls.",
  "family": "chess-club-blitz",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "mirror": true,
    "boneLifetime": 10
  },
  "rules": {
    "objective": "Collect 12 bones in the chess-club-blitz arena while 6 deer defend the meadow and the special system below keeps changing the route. Blitz night in the meadow: mirror controls, bones expire in 10s, collect 12 before your flag falls.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D chess-club-blitz map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Blitz night in the meadow and the club clock is merciless: mirror controls, bones expiring in ten seconds, six deer playing the Sicilian. Two clock rings flank the great board. Dash into a ring on the bell to press your clock, flag saved, dash returned, herd politely annoyed. Walking in does not count, blitz is blitz. Twelve bones before your flag falls, and every deer here has read the same opening book twice."
  },
  "system": {
    "kind": "chess-club-blitz",
    "interval": 7,
    "label": "♟️ Chess Club Blitz"
  }
};
