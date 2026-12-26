// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "library-lock-in",
  "name": "📚 Library Lock-In",
  "desc": "Locked in the stacks at night with slow deer and expiring bones. Collect 10 by closing time.",
  "family": "library-lock-in",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.85,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "night": true,
    "boneLifetime": 14
  },
  "rules": {
    "objective": "Collect 10 bones in the library-lock-in arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D library-lock-in map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The doors locked at closing time, the reading lamps are the only light and every bone on the shelves expires in fourteen seconds. Five slow deer browse the stacks and charge down the aisles like they have overdue fines. Stand in the reading lamp ring when the closing bell rings and the hush hands your dash back while the herd pretends to read. Sprint between the shelves without a plan and the night librarian deer will shush you with antlers."
  },
  "system": {
    "kind": "library-lock-in",
    "interval": 8,
    "label": "📚 Library Lock-In"
  }
};
