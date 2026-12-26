// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "survival",
  "name": "☠️ Survival",
  "desc": "Endless bones; another deer joins every 30s. How long can you last on second winds?",
  "family": "survival",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": Infinity,
    "boneCount": 5,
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
    "objective": "Collect endless bones in the survival arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D survival map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "There is no finish line in Survival, only a growing herd: a new deer joins every thirty seconds and the bones never stop. An endurance banner ring marks the centre of the arena. Every fifteen seconds a second wind blows through the meadow, returning puppygirl her dash and a breath of invulnerability, because lasting is a skill and the mode wants to see it. Score is bones and time, pride is both. Spend the second wind crossing the arena, not hiding in a corner the herd is about to own."
  },
  "system": {
    "kind": "endurance",
    "interval": 15,
    "label": "☠️ Survival"
  }
};
