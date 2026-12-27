// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cider-press-splash",
  "name": "🍎 Cider Press Splash",
  "desc": "First cider press run and everyone is sticky. Golden bones, fast dash, collect 15 before the wasps arrive.",
  "family": "cider-press-splash",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 15 bones in the cider-press-splash arena while 6 deer defend the meadow and the special system below keeps changing the route. First cider press run and everyone is sticky. Golden bones, fast dash, collect 15 before the wasps arrive.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cider-press-splash map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "First cider press run of the season and everyone is already sticky. Golden bones in the pomace, fifteen to collect, fast dash and charges that smell of apples. Three splash rings shine around the press. When the press bell rings, stand in a splash ring and take the first cup straight from the spout: dash back, herd calmed, wasps still en route. Collect before the wasps arrive, because the herd is competition enough without an air force."
  },
  "system": {
    "kind": "cider-press-splash",
    "interval": 8,
    "label": "🍎 Cider Press Splash"
  }
};
