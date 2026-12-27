// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "eclipse-camp-totality",
  "name": "🌑 Eclipse Camp Totality",
  "desc": "Two minutes of night at noon. Darkness, fast charges, collect 12 under the corona.",
  "family": "eclipse-camp-totality",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.25,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect 12 bones in the eclipse-camp-totality arena while 7 deer defend the meadow and the special system below keeps changing the route. Two minutes of night at noon. Darkness, fast charges, collect 12 under the corona.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D eclipse-camp-totality map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Two minutes of night at noon and the whole camp holds its breath under the corona. Darkness, seven deer, fast charges, twelve bones to collect before the light comes back and ruins the mood. One great corona ring circles the telescope at the centre of the arena. When totality bell rings, stand inside it and the shadow itself covers you: dash back, herd hushed, a moment of invulnerability. Astronomy rewards the punctual and so does this meadow."
  },
  "system": {
    "kind": "eclipse-camp-totality",
    "interval": 11,
    "label": "🌑 Eclipse Camp Totality"
  }
};
