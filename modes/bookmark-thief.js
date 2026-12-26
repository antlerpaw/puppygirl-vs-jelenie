// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bookmark-thief",
  "name": "🔖 Bookmark Thief",
  "desc": "A thief deer hoards the bones: only 3 on the field, collect 9, intern teleports one every 9s.",
  "family": "bookmark-thief",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 9,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect 9 bones in the bookmark-thief arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 9 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bookmark-thief map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One thief deer hoards the library bones, so only three are ever on the field, and the intern helpfully teleports one every nine seconds to a place nobody asked for. Nine bones, six deer and a ribbon-marked cache at the north stacks where the thief keeps the good pages. Raid the cache ring when the ribbon bell rings and the thief drops your dash in surprise. Chase every teleported bone and you will read the whole meadow cover to cover."
  },
  "system": {
    "kind": "bookmark-thief",
    "interval": 8,
    "label": "🔖 Bookmark Thief"
  }
};
