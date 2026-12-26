// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "soup-service",
  "name": "🍲 Soup Service",
  "desc": "Serve the night shift: 7 bones on the field, collect 18, deer queue impatiently and charge often.",
  "family": "soup-service",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 18,
    "boneCount": 7,
    "dashCd": 1.7,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.8,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 18 bones in the soup-service arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D soup-service map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Night shift soup service: seven bones on the field, eighteen to serve, a giant pot in the middle and six deer queueing impatiently with charges instead of trays. The serving counters are where the queue respects the ladle. Be at a counter when the service bell rings and the next course hands your dash back, still warm. Cut the queue through the middle and the whole line will charge you for a refill."
  },
  "system": {
    "kind": "soup-service",
    "interval": 8,
    "label": "🍲 Soup Service"
  }
};
