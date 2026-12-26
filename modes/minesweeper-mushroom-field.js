// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "minesweeper-mushroom-field",
  "name": "💣 Minesweeper Mushroom Field",
  "desc": "Number mushrooms hint at hidden mines, flag them by circling and never step on an unmarked three. Collect bones while 9 deer charge through the hybrid arena.",
  "family": "mines",
  "params": {
    "deer": 9,
    "hearts": 8,
    "bonesToWin": 21,
    "boneCount": 7,
    "dashCd": 1.27,
    "playerSpeed": 1.09,
    "deerSpeed": 1.04,
    "chargeEvery": 1.08,
    "chargeSpeed": 1.09,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 21 bones in the mines arena while 9 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 21 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mines map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.27 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Mushroom numbers stand in 3D over a hidden mine that relocates every seven seconds. The game warns when puppygirl is close, and dashing through the marked ring disarms it and resets dash. Walking blindly is punished by position, not by a hidden explosion, so use the warning as a flag and choose the brave line on purpose."
  },
  "system": {
    "kind": "mines",
    "interval": 7,
    "label": "💣 Minesweeper Mushroom Field"
  }
};
