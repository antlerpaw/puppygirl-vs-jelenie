// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "golden-bone",
  "name": "🌟 Golden Bone",
  "desc": "Golden bones worth 3 appear often. The herd wants them too, and golden scent buys peace.",
  "family": "golden",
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
    "goldenChance": 0.5,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 12 bones in the golden arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D golden map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Half the bones here are golden and worth three, which makes every pickup a small argument with the herd. A golden shrine of stacked rings stands at the north fence. Every ten seconds golden scent rolls off the shrine and the herd grazes, heads down, dreaming of treasure, while puppygirl keeps moving. The peace is short and the maths is tempting: three golden bones end the mode, but each one sits where deer already want to be. Take the scent window, grab, and do not get greedy."
  },
  "system": {
    "kind": "golden",
    "interval": 10,
    "label": "🌟 Golden Bone"
  }
};
