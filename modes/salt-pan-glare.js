// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-pan-glare",
  "name": "🧂 Salt Pan Glare",
  "desc": "White pans, pink water, blinding glare. Fog, golden bones, collect 14 points while the herd wades.",
  "family": "salt-pan-glare",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3,
    "fog": [
      15919328,
      7,
      38
    ]
  },
  "rules": {
    "objective": "Collect bones in the salt-pan-glare arena while 6 deer defend the meadow and the special system below keeps changing the route. White pans, pink water, blinding glare. Fog, golden bones, collect 14 points while the herd wades.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt-pan-glare map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 0.9 seconds.",
    "special": "White pans, pink water, and a glare that makes every deer look like a mirage with a charge telegraph. Shade rings under the salt rakes are the only honest ground; rest in one at the pan bell and your eyes, and your dash, come back together. Golden bones pay triple because in this light everything already looks golden, and fourteen points is a harvest measured in squints."
  },
  "system": {
    "kind": "salt-pan-glare",
    "interval": 9,
    "label": "🧂 Salt Pan Glare"
  }
};
