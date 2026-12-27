// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "forge-bellows-blast",
  "name": "🔥 Forge Bellows Blast",
  "desc": "Bellows blasting, sparks flying, deer keep a respectful distance. Fast charges, dash quick, collect 14.",
  "family": "forge-bellows-blast",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 14 bones in the forge-bellows-blast arena while 7 deer defend the meadow and the special system below keeps changing the route. Bellows blasting, sparks flying, deer keep a respectful distance. Fast charges, dash quick, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D forge-bellows-blast map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Bellows blasting, sparks flying and the deer keep a respectful distance from the forge. Seven of them, fast charges, fourteen bones to collect and a dash quick enough to dance with. Three anvil rings glow on the forge floor. Dash through a ring on the bell to pump the bellows mid-stride: walking in does not count, the fire wants commitment. Sparks, steel, six hearts, and a puppygirl who shoes horses and herds alike. Mostly herds."
  },
  "system": {
    "kind": "forge-bellows-blast",
    "interval": 7,
    "label": "🔥 Forge Bellows Blast"
  }
};
