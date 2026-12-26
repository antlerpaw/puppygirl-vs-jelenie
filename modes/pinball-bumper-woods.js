// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pinball-bumper-woods",
  "name": "🎰 Pinball Bumper Woods",
  "desc": "Bumpers bounce puppygirl across the table, flippers guard the drain, ramps award jackpot bones. Collect bones while 5 deer charge through the hybrid arena.",
  "family": "pinball",
  "params": {
    "deer": 5,
    "hearts": 9,
    "bonesToWin": 22,
    "boneCount": 8,
    "dashCd": 1.3,
    "playerSpeed": 1.1,
    "deerSpeed": 1.05,
    "chargeEvery": 1.1,
    "chargeSpeed": 1.1,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 22 bones in the pinball arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 22 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pinball map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The woods are a 3D pinball table and every tree is a bumper. Touching a bumper bounces puppygirl away with brief invulnerability, turning a bad charge line into a ramp shot. Aim bounces toward bone clusters, guard the drain at the south fence, and let the table do the dodging when the herd closes in."
  },
  "system": {
    "kind": "pinball",
    "interval": 1,
    "label": "🎰 Pinball Bumper Woods"
  }
};
