// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mailbag-heavy",
  "name": "🎒 Heavy Mailbag",
  "desc": "The bag drags: slow puppygirl, patient deer, 8 hearts, collect 12 deliveries.",
  "family": "mailbag-heavy",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 0.8,
    "deerSpeed": 0.85,
    "chargeEvery": 1.4,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the mailbag-heavy arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mailbag-heavy map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The mailbag weighs more than the puppygirl and every letter in it is addressed uphill. She drags at four fifths speed, the deer are patient because they can see the bag doing their job for them, and twelve deliveries still have to land. Stand at a doorstep ring when the post bell rings and somebody signs, lightens the bag and hands your dash back. Haul the whole sack across open grass and the herd will deliver you to the wrong address."
  },
  "system": {
    "kind": "mailbag-heavy",
    "interval": 8,
    "label": "🎒 Heavy Mailbag"
  }
};
