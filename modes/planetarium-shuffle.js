// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "planetarium-shuffle",
  "name": "🪐 Planetarium Shuffle",
  "desc": "Seats shuffle in the dark: mirror controls, gentle deer, collect 9 by starlight.",
  "family": "planetarium-shuffle",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 9,
    "boneCount": 5,
    "dashCd": 1.9,
    "playerSpeed": 1.0,
    "deerSpeed": 0.85,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "mirror": true,
    "night": true
  },
  "rules": {
    "objective": "Collect 9 bones in the planetarium-shuffle arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 9 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D planetarium-shuffle map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The planetarium show starts, the seats shuffle in the dark and left is right for the whole performance. Gentle slow deer drift between the rows like ushers who lost the torch, and nine bones glow by starlight under the dome. Stand in a planet ring when the projector bell turns and the alignment returns your dash, mirrored but yours. Fight the controls in the aisle and the herd will seat you permanently in the front row."
  },
  "system": {
    "kind": "planetarium-shuffle",
    "interval": 8,
    "label": "🪐 Planetarium Shuffle"
  }
};
