// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "signal-box",
  "name": "🎛️ Signal Box",
  "desc": "Pull the right lever: charges in formation, dash quick, collect 13 before the tram loops.",
  "family": "signal-box",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.65,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 13 bones in the signal-box arena while 7 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D signal-box map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Seven deer charge in formation like a tram that learned spite, and the only thing between puppygirl and the loop is the signal box lever row. Her dash is quick, the charges are quicker, and thirteen bones have to clear the junction before the tram comes round again. Stand in the lever ring when the signal bell clangs and the right lever drops the herd to a stop and returns your dash. Pull nothing and admire the timetable and the formation will run you to the terminus."
  },
  "system": {
    "kind": "signal-box",
    "interval": 8,
    "label": "🎛️ Signal Box"
  }
};
