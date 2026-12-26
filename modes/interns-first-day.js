// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "interns-first-day",
  "name": "🧑‍🎓 Intern's First Day",
  "desc": "The intern teleports a bone every 4s and means well. Collect 10 anyway.",
  "family": "interns-first-day",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.9,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "internEvery": 4
  },
  "rules": {
    "objective": "Collect 10 bones in the interns-first-day arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D interns-first-day map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "First day, clipboard upside down, and a bone teleports every four seconds because the intern is helping at maximum enthusiasm. Visit the welcome desk when the orientation bell rings and the intern apologises with your dash. Chase every teleported bone across the meadow and you will tour the whole map behind a slower, kinder herd."
  },
  "system": {
    "kind": "interns-first-day",
    "interval": 8,
    "label": "🧑‍🎓 Intern's First Day"
  }
};
