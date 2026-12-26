// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "falling-blocks-barn",
  "name": "🧱 Falling Blocks Barn",
  "desc": "Blocks rain into the barn well and stack into obstacles, clear rows by collecting bones before the stack seals. Collect bones while 7 deer charge through the hybrid arena.",
  "family": "falling",
  "params": {
    "deer": 7,
    "hearts": 9,
    "bonesToWin": 14,
    "boneCount": 8,
    "dashCd": 1.06,
    "playerSpeed": 1.02,
    "deerSpeed": 0.97,
    "chargeEvery": 0.94,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 14 bones in the falling arena while 7 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D falling map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.06 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A 3D barn well stands in the arena and a block falls every eight seconds, relocating the oldest bone and shaking the herd into a tired graze. You clear the stack by taking bones before the next drop, planning routes around trees as if they were settled tetrominoes. Slow play means the well, not the deer, decides where food can be."
  },
  "system": {
    "kind": "falling",
    "interval": 8,
    "label": "🧱 Falling Blocks Barn"
  }
};
