// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ferry-departure",
  "name": "⛴️ Ferry Departure",
  "desc": "Run the gangway before the ferry leaves. Seven deer charge in formation, collect 10, dash recharges fast.",
  "family": "ferry-departure",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.12,
    "deerSpeed": 1.0,
    "chargeEvery": 0.68,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the ferry-departure arena while 7 deer defend the meadow and the special system below keeps changing the route. Run the gangway before the ferry leaves. Seven deer charge in formation, collect 10, dash recharges fast.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ferry-departure map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The ferry horn has already sounded once, which in ferry language means the gangway is a rumour. Seven deer charge in formation down the pier like a timetable with antlers. Cross the gangway ring at the horn and the current of departing passengers carries your dash back to you. Miss the horn and you are waving from the pier with ten bones and no boat, which the seagulls will describe to everyone."
  },
  "system": {
    "kind": "ferry-departure",
    "interval": 7,
    "label": "⛴️ Ferry Departure"
  }
};
