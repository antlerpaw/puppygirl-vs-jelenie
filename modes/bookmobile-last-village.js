// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bookmobile-last-village",
  "name": "🚐 Bookmobile Last Village",
  "desc": "Last village before dark: only 4 bones on the field, collect 11, long honest telegraphs.",
  "family": "bookmobile-last-village",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.8,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.4,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 11 bones in the bookmobile-last-village arena while 6 deer defend the meadow and the special system below keeps changing the route. Last village before dark: only 4 bones on the field, collect 11, long honest telegraphs.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bookmobile-last-village map geometry stands in the three.js meadow, with 4 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 1.4 seconds.",
    "special": "The last village before dark and the bookmobile still makes its round: only four bones on the field, six deer with library cards, long honest telegraphs. The bookmobile door ring glows by the steps and two lamp rings mark the village green. When the closing bell rings, stand at the door to stamp your card: dash back, herd hushed like a reading room. Eleven bones, seven hearts, and every deer here returns its books on time out of respect."
  },
  "system": {
    "kind": "bookmobile-last-village",
    "interval": 10,
    "label": "🚐 Bookmobile Last Village"
  }
};
