// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "intern-chaos",
  "name": "🧑‍🔬 Intern Chaos",
  "desc": "The intern teleports a bone every 5s and bones expire in 15s. The lab bench apologises.",
  "family": "intern-chaos",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "internEvery": 5,
    "boneLifetime": 15
  },
  "rules": {
    "objective": "Collect 12 bones in the intern-chaos arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D intern-chaos map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The intern has a lab bench now, which has made everything worse. A bone teleports every five seconds and bones expire in fifteen, so no route survives contact with frankenstein-jr. Visit the bench when the chaos bell rings and the intern, briefly supervised, returns your dash and calms the herd. Unsupervised, he helps. Somewhere. At someone."
  },
  "system": {
    "kind": "intern-chaos",
    "interval": 5,
    "label": "🧑‍🔬 Intern Chaos"
  }
};
