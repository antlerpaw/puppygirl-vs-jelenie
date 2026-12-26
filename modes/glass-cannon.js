// New era handcrafted per-mode rules file (rewrite batch 4, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "glass-cannon",
  "name": "🔮 Glass Cannon",
  "desc": "2 hearts, super fast puppygirl, golden bones worth 5. Collect 15, shatter nothing.",
  "family": "glass-cannon",
  "params": {
    "deer": 5,
    "hearts": 2,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.3,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 5
  },
  "rules": {
    "objective": "Collect 15 bones in the glass-cannon arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 2 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D glass-cannon map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Two hearts, ridiculous speed, golden bones worth five: a cannon made of glass in a meadow full of hooves. The crystal shrine in the centre rings when you pass through it at a dash, and the resonance steadies your aim and returns your dash. Stand still admiring the shine and the herd will finish the sculpture for you."
  },
  "system": {
    "kind": "glass-cannon",
    "interval": 7,
    "label": "🔮 Glass Cannon"
  }
};
