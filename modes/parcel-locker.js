// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "parcel-locker",
  "name": "📦 Parcel Locker",
  "desc": "One locker code is wrong. Only 3 bones on the field, intern teleports one every 8s, collect 10.",
  "family": "parcel-locker",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 10 bones in the parcel-locker arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D parcel-locker map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One locker code is wrong and the whole wall of parcel lockers is beeping about it. Only three bones on the field, the intern teleports one every eight seconds to a locker nobody ordered from, and six deer queue behind you breathing on your neck. Stand at the locker wall when the pickup bell rings and the right door pops with your dash inside. Type the wrong code in the open and the herd will sign for your parcel instead."
  },
  "system": {
    "kind": "parcel-locker",
    "interval": 8,
    "label": "📦 Parcel Locker"
  }
};
