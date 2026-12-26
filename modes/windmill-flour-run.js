// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "windmill-flour-run",
  "name": "🌾 Windmill Flour Run",
  "desc": "Carry flour sacks past the mill sails: 6 deer, bones expire in 13s, collect 12 before the wind shifts.",
  "family": "windmill-flour-run",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.7,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect bones in the windmill-flour-run arena while 6 deer defend the meadow and the special system below keeps changing the route. Carry flour sacks past the mill sails: 6 deer, bones expire in 13s, collect 12 before the wind shifts.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D windmill-flour-run map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The mill sails sweep the yard on a schedule the wind rewrites whenever it feels artistic. Flour rings mark the safe pockets between sail passes; be in one when the mill bell rings and the miller, dusted white and grateful, returns your dash. Bones expire in thirteen seconds because flour waits for nobody, and twelve sacks past six deer is a bakery's whole morning in one run."
  },
  "system": {
    "kind": "windmill-flour-run",
    "interval": 8,
    "label": "🌾 Windmill Flour Run"
  }
};
