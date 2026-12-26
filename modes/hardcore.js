// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hardcore",
  "name": "💀 Hardcore",
  "desc": "8 deer, 3 hearts, 15 bones, long dash cooldown. No mercy, one last stand banner.",
  "family": "hardcore",
  "params": {
    "deer": 8,
    "hearts": 3,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 3.0,
    "playerSpeed": 1.0,
    "deerSpeed": 1.1,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 15 bones in the hardcore arena while 8 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 3 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D hardcore map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 3.0 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Eight deer, three hearts, fifteen bones and a dash that takes its time: Hardcore does not negotiate. A torn last stand banner hangs over the centre ring. Every eleven seconds the banner checks puppygirl hearts. Down to her last heart, it grants a breath of invulnerability and her dash back, a final courtesy from a mode with no others. Above one heart it does nothing at all. Spend hearts like currency, route around the herd instead of through it, and let the banner be a story, not a plan."
  },
  "system": {
    "kind": "hardcore",
    "interval": 11,
    "label": "💀 Hardcore"
  }
};
