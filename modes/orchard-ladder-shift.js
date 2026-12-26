// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "orchard-ladder-shift",
  "name": "🍎 Orchard Ladder Shift",
  "desc": "Move the ladder tree to tree: only 4 bones on the field, collect 11, intern teleports one every 10s.",
  "family": "orchard-ladder-shift",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.8,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "internEvery": 10
  },
  "rules": {
    "objective": "Collect bones in the orchard-ladder-shift arena while 6 deer defend the meadow and the special system below keeps changing the route. Move the ladder tree to tree: only 4 bones on the field, collect 11, intern teleports one every 10s.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D orchard-ladder-shift map geometry stands in the three.js meadow, with 4 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One ladder, six trees, and an intern who teleports a bone every ten seconds because helping is a personality. The ladder only counts as planted when you stand in its ring at the shift bell; planted properly, the whole orchard exhales and your dash comes back. Only four bones grow at a time, so every teleport is a small betrayal with a timestamp, and the deer supervise from the shade like foremen."
  },
  "system": {
    "kind": "orchard-ladder-shift",
    "interval": 9,
    "label": "🍎 Orchard Ladder Shift"
  }
};
