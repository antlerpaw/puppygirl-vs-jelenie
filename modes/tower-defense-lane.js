// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tower-defense-lane",
  "name": "🏰 Tower Defense Lane",
  "desc": "Waves of deer march toward the bone vault, place antler towers with collected bones and hold every wave. Collect bones while 6 deer charge through the hybrid arena.",
  "family": "tower",
  "params": {
    "deer": 6,
    "hearts": 10,
    "bonesToWin": 23,
    "boneCount": 9,
    "dashCd": 1.33,
    "playerSpeed": 1.11,
    "deerSpeed": 1.06,
    "chargeEvery": 1.12,
    "chargeSpeed": 1.11,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 23 bones in the tower arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 23 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 10 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tower map geometry stands in the three.js meadow, with 9 bones on the field, dash cooldown 1.33 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Antler towers line a raised 3D lane to the bone vault. Every fifteen seconds a wave marches and the towers fire, forcing the whole herd into a tired graze if puppygirl holds the lane centre. Leave the lane to collect, return before the wave, and spend the graze window crossing to the far bone field."
  },
  "system": {
    "kind": "tower",
    "interval": 15,
    "label": "🏰 Tower Defense Lane"
  }
};
