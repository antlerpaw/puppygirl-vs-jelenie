// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bone-rush",
  "name": "🦴 Bone Rush",
  "desc": "Bones vanish after 12s and respawn elsewhere. No dawdling, and the fresh trail pays the fast.",
  "family": "rush",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect 12 bones in the rush arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D rush map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every bone in this meadow is on a twelve second fuse and blinks before it escapes. A scent trail of paw prints is painted across the grass in true 3D. Every six seconds the trail checks where puppygirl stands: close to a living bone, her dash refreshes and the rush continues; far from every bone, the trail goes cold and nothing is refunded. The mode is a route planning race, not a waiting room. Chain pickups, never cross the whole arena for one bone, and let the expiring ones go."
  },
  "system": {
    "kind": "rush",
    "interval": 6,
    "label": "🦴 Bone Rush"
  }
};
