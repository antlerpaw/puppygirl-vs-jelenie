// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "signal-box-lever-run",
  "name": "🚦 Signal Box Lever Run",
  "desc": "Pull the right levers before the express arrives. Bones expire in 13s, collect 12, long telegraphs.",
  "family": "signal-box-lever-run",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.3,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect 12 bones in the signal-box-lever-run arena while 6 deer defend the meadow and the special system below keeps changing the route. Pull the right levers before the express arrives. Bones expire in 13s, collect 12, long telegraphs.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D signal-box-lever-run map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 1.3 seconds.",
    "special": "Pull the right levers before the express arrives, in the right order, while the herd supervises. Bones expire in thirteen seconds, twelve to collect, long telegraphs and six hearts for the timetable. Two lever rings flank the signal box frame. Dash into a ring on the bell to throw the lever at speed: walking in does not count, the express does not wait. Signals green, route set, and a puppygirl who has never once pulled the wrong lever. Once."
  },
  "system": {
    "kind": "signal-box-lever-run",
    "interval": 8,
    "label": "🚦 Signal Box Lever Run"
  }
};
