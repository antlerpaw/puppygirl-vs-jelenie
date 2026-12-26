// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sokoban-crate-stable",
  "name": "📦 Sokoban Crate Stable",
  "desc": "Push crates onto bone pads, crates cannot be pulled and corners are deadly. Collect bones while 8 deer charge through the hybrid arena.",
  "family": "sokoban",
  "params": {
    "deer": 8,
    "hearts": 7,
    "bonesToWin": 20,
    "boneCount": 6,
    "dashCd": 1.24,
    "playerSpeed": 1.08,
    "deerSpeed": 1.03,
    "chargeEvery": 1.06,
    "chargeSpeed": 1.08,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 20 bones in the sokoban arena while 8 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 20 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sokoban map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.24 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Crates and bone pads form a 3D stable yard. Every six seconds a crate settles onto a pad if puppygirl is near a tree line, refreshing dash and calming the nearest deer. Corners are still deadly because deer charges pin you there, so push from open lanes and keep an exit behind every crate."
  },
  "system": {
    "kind": "sokoban",
    "interval": 6,
    "label": "📦 Sokoban Crate Stable"
  }
};
