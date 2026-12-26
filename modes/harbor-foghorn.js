// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "harbor-foghorn",
  "name": "⚓ Harbor Foghorn",
  "desc": "Fog so thick the charges arrive by sound. Six deer, long telegraphs, collect 12 and trust your ears.",
  "family": "harbor-foghorn",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.4,
    "invuln": 2.2,
    "fog": [
      13227742,
      5,
      28
    ]
  },
  "rules": {
    "objective": "Collect 12 bones in the harbor-foghorn arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D harbor-foghorn map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 1.4 seconds.",
    "special": "Harbor fog swallows the meadow whole, so six deer announce every charge with a long honest telegraph and a bell you hear before you see antlers. The foghorn tower stands on the east pier, and its blast is the one sound the herd respects. Be on the pier when the horn sounds and the blast scatters the deer and returns your dash. Wander the white middle trusting your eyes and the charges will arrive by sound, then by contact."
  },
  "system": {
    "kind": "harbor-foghorn",
    "interval": 8,
    "label": "⚓ Harbor Foghorn"
  }
};
