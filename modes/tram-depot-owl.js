// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tram-depot-owl",
  "name": "🦉 Tram Depot Owl",
  "desc": "The owl shift watches parked trams. Six deer, long telegraphs, collect 11 quietly.",
  "family": "tram-depot-owl",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.4,
    "invuln": 2.2,
    "night": true
  },
  "rules": {
    "objective": "Collect 11 bones in the tram-depot-owl arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tram-depot-owl map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 1.4 seconds.",
    "special": "Night shift in the tram depot, parked trams sleeping in rows and the owl on the rafters judging every pawstep. Six deer patrol between the carriages and their charges telegraph long and slow, so there is no excuse for being caught loud. Stand in the perch ring under the owl when she hoots and the hush returns your dash while the herd looks up. Rattle down the rails instead and the whole depot will know your name by morning."
  },
  "system": {
    "kind": "tram-depot-owl",
    "interval": 8,
    "label": "🦉 Tram Depot Owl"
  }
};
