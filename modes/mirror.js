// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mirror",
  "name": "🪞 Mirror Forest",
  "desc": "Left and right controls are inverted. Management accepts no responsibility, the gates do.",
  "family": "mirror",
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
    "mirror": true
  },
  "rules": {
    "objective": "Collect 12 bones in the mirror arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mirror map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Left and right are swapped in the Mirror Forest and the arena says so out loud: two mirrored arches stand facing each other across the grass. Every eight seconds the mirror gates check puppygirl position. Standing in a mirrored quadrant, where her x and z signs disagree, returns her dash, a small prize for thinking in reflections. The deer are not mirrored at all, which is the whole joke and the whole danger. Slow down, steer by landmarks, and let muscle memory lose the argument early."
  },
  "system": {
    "kind": "mirror",
    "interval": 8,
    "label": "🪞 Mirror Forest"
  }
};
