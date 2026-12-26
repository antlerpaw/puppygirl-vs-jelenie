// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "frozen-pond",
  "name": "⛸️ Frozen Pond",
  "desc": "Ice everywhere: you glide fast, deer charge long and slide past, dash recovers slow.",
  "family": "frozen-pond",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 3,
    "playerSpeed": 1.2,
    "deerSpeed": 0.9,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.3,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 10 bones in the frozen-pond arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D frozen-pond map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The whole pond is ice and everything glides. Deer charges slide long past their target, which is safety if you step aside and disaster if you panic dash, because dash takes three seconds to recover on the ice. The centre circle is rough ice where edges bite and control comes back."
  },
  "system": {
    "kind": "frozen-pond",
    "interval": 8,
    "label": "⛸️ Frozen Pond"
  }
};
