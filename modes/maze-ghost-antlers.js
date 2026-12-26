// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "maze-ghost-antlers",
  "name": "👻 Maze Ghost Antlers",
  "desc": "Four ghost deer patrol an antler maze with different chase habits while golden bones turn hunters into prey. Collect bones while 6 deer charge through the hybrid arena.",
  "family": "maze",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 13,
    "boneCount": 7,
    "dashCd": 1.03,
    "playerSpeed": 1.01,
    "deerSpeed": 0.96,
    "chargeEvery": 0.92,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 13 bones in the maze arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D maze map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.03 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Raised antler walls make a 3D maze over the meadow. Every twelve seconds a golden bell rings, puppygirl becomes briefly untouchable and every deer stops to graze. The safe window is for crossing the maze centre, not hiding in a corner, because bones keep spawning across the walls and the herd wakes together."
  },
  "system": {
    "kind": "maze",
    "interval": 12,
    "label": "👻 Maze Ghost Antlers"
  }
};
