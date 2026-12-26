// New era handcrafted per-mode rules file (rewrite batch 4, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "endless-feast",
  "name": "♾️ Endless Feast",
  "desc": "Survival with a feast: 8 bones at once, a deer joins every 30s, the table never empties.",
  "family": "endless-feast",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the endless-feast arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Last as long as you can: every bone is score, every new deer is a deadline, and the special system is how a feast stays survivable.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D endless-feast map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The banquet never ends and neither does the guest list: eight bones on the tables, a new deer joining every thirty seconds, forever. Every course bell, stand at a feast table and catch your second wind while the herd argues over seating. There is no win screen here, only a longer story and a fuller meadow."
  },
  "system": {
    "kind": "endless-feast",
    "interval": 9,
    "label": "♾️ Endless Feast"
  }
};
