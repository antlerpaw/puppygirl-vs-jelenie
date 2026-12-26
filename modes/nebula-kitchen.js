// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "nebula-kitchen",
  "name": "🍜 Nebula Kitchen",
  "desc": "Soup for the nebula: bones everywhere, golden ladles, collect 18, herd queues twice.",
  "family": "nebula-kitchen",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.35,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 18 bones in the nebula-kitchen arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D nebula-kitchen map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Soup for the whole nebula, eight bones steaming on the pass and golden ladles worth triple in the broth. Six deer queue twice because the first queue was too polite, and eighteen bowls have to go out before the stars cool. Stand at a serving counter when the kitchen bell rings and the chef ladles your dash back with the good stock. Wander the dining room with empty paws and the herd will order you, medium rare."
  },
  "system": {
    "kind": "nebula-kitchen",
    "interval": 8,
    "label": "🍜 Nebula Kitchen"
  }
};
