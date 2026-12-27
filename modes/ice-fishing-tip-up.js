// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-fishing-tip-up",
  "name": "🎣 Ice Fishing Tip-Up",
  "desc": "Tip-up flags pop across the frozen lake. Bones are scarce, deer slide on charges, collect 10.",
  "family": "ice-fishing-tip-up",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 3,
    "dashCd": 2.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 10 bones in the ice-fishing-tip-up arena while 6 deer defend the meadow and the special system below keeps changing the route. Tip-up flags pop across the frozen lake. Bones are scarce, deer slide on charges, collect 10.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice-fishing-tip-up map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Tip-up flags pop across the frozen lake and every pop is a small red argument. Only three bones on the ice at a time, six deer sliding on their charges like they meant to do that. Three hole rings mark the fishing spots. When the lake bell rings, stand in a hole ring to reset the flag before the deer steal the catch: dash back, herd calmed, fish unbothered. Ten bones, cold paws, and ice that keeps every secret except yours."
  },
  "system": {
    "kind": "ice-fishing-tip-up",
    "interval": 9,
    "label": "🎣 Ice Fishing Tip-Up"
  }
};
