// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "courier-bell",
  "name": "🚲 Courier Bell",
  "desc": "Ring and dash: dash recharges in 0.9s, bones expire in 10s, collect 14 parcels.",
  "family": "courier-bell",
  "params": {
    "deer": 6,
    "hearts": 5,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 0.9,
    "playerSpeed": 1.15,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "boneLifetime": 10
  },
  "rules": {
    "objective": "Collect 14 bones in the courier-bell arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D courier-bell map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 0.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ring and dash, ring and dash: the courier bell never stops, the dash recharges in under a second and every parcel bone expires in ten. Fourteen deliveries, six deer in the bike lane and a puppygirl faster than the traffic she is dodging. Dash through a bell ring when the chime peaks and the route pays your dash straight back for the next drop. Cruise without ringing and the herd will file a complaint with antlers."
  },
  "system": {
    "kind": "courier-bell",
    "interval": 8,
    "label": "🚲 Courier Bell"
  }
};
