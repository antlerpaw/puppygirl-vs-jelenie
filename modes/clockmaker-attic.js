// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "clockmaker-attic",
  "name": "🕰️ Clockmaker Attic",
  "desc": "A hundred clocks tick out of phase. Night, fog, slow deer, collect 11 by the loudest tick.",
  "family": "clockmaker-attic",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.9,
    "playerSpeed": 1.0,
    "deerSpeed": 0.84,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "night": true,
    "fog": [
      2236986,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the clockmaker-attic arena while 5 deer defend the meadow and the special system below keeps changing the route. A hundred clocks tick out of phase. Night, fog, slow deer, collect 11 by the loudest tick.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D clockmaker-attic map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A hundred clocks tick out of phase in the dark and the loudest tick is the only honest one. Pendulum rings swing under the big clocks; be inside one when the loud tick lands and the mechanism, pleased with your timing, returns your dash. The deer are slow because even they respect the attic, and eleven bones by ear in fog is less a shift than a listening exam with antlers."
  },
  "system": {
    "kind": "clockmaker-attic",
    "interval": 6,
    "label": "🕰️ Clockmaker Attic"
  }
};
