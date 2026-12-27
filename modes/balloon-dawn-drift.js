// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "balloon-dawn-drift",
  "name": "🎈 Balloon Dawn Drift",
  "desc": "Dawn drift over the meadow, chase crew lost already. Survival, 6 deer to start, golden bones in the mist.",
  "family": "balloon-dawn-drift",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [15265524,6,36],
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the balloon-dawn-drift arena while 6 deer defend the meadow and the special system below keeps changing the route. Dawn drift over the meadow, chase crew lost already. Survival, 6 deer to start, golden bones in the mist.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D balloon-dawn-drift map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Dawn drift over a misty meadow and the chase crew lost the balloon before breakfast. Survival in fog, six deer to start, golden bones glinting somewhere below the basket. Three basket-shadow rings drift across the field. When the burner bell rings, stand in a shadow ring and ride the warm air for a breath: dash back, herd calmed, altitude regained. There is no finish line up here, only the next thermal and a herd that has somehow learned to look up. Pex i senis, whispered the wind, whatever that means at altitude."
  },
  "system": {
    "kind": "balloon-dawn-drift",
    "interval": 10,
    "label": "🎈 Balloon Dawn Drift"
  }
};
