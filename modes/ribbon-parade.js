// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ribbon-parade",
  "name": "🎀 Ribbon Parade",
  "desc": "Lead the parade: 8 bones on the field, collect 18, dash recharges quickly.",
  "family": "ribbon-parade",
  "params": {
    "deer": 6,
    "hearts": 5,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 18 bones in the ribbon-parade arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ribbon-parade map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Eight bones on the field, eighteen to collect and a dash that recharges fast enough for choreography, because this is a parade and you are leading it. Cross the ribbon arch on the drumbeat and the parade returns your dash mid-twirl. Break formation and six deer will march straight through your solo."
  },
  "system": {
    "kind": "ribbon-parade",
    "interval": 8,
    "label": "🎀 Ribbon Parade"
  }
};
