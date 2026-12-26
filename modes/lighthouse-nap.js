// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lighthouse-nap",
  "name": "🗼 Lighthouse Nap",
  "desc": "The keeper naps, the herd grazes slowly in fog. Cozy pace, 8 hearts, collect 10 golden-leaning bones.",
  "family": "lighthouse-nap",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.75,
    "chargeEvery": 1.6,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "fog": [
      14213866,
      8,
      40
    ],
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 10 bones in the lighthouse-nap arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lighthouse-nap map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The lighthouse keeper is napping, the beam turns by itself through soft fog and five slow deer graze at a cozy pace between rare, sleepy charges. Eight hearts, ten bones and golden ones leaning into the light like they want to be found. Stand in a beam ring when the lamp bell chimes and the light returns your dash while the herd dozes. Rush the fog like it is a boss fight and you will wake everyone, including the keeper."
  },
  "system": {
    "kind": "lighthouse-nap",
    "interval": 8,
    "label": "🗼 Lighthouse Nap"
  }
};
