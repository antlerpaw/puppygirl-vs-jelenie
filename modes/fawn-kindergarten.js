// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fawn-kindergarten",
  "name": "🦌 Fawn Kindergarten",
  "desc": "Six tiny slow deer, 9 hearts, 8 bones. Herding cats, but deer, and cuter.",
  "family": "fawn-kindergarten",
  "params": {
    "deer": 6,
    "hearts": 9,
    "bonesToWin": 8,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.7,
    "chargeEvery": 1.7,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "deerScale": 0.65
  },
  "rules": {
    "objective": "Collect 8 bones in the fawn-kindergarten arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 8 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fawn-kindergarten map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Six tiny deer, nine hearts and eight bones, because kindergarten is gentle and the charges arrive at nap speed. Sit in the story circle when the teacher rings the little bell and the whole class grazes while your dash returns. Run laps around the tiny desks and the fawns will follow you in a line, which is adorable and still a charge."
  },
  "system": {
    "kind": "fawn-kindergarten",
    "interval": 8,
    "label": "🦌 Fawn Kindergarten"
  }
};
