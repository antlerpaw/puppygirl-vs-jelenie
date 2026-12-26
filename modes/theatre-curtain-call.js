// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "theatre-curtain-call",
  "name": "🎭 Theatre Curtain Call",
  "desc": "Take the bow and dodge the roses. Night stage, golden bones, collect 12 before the applause ends.",
  "family": "theatre-curtain-call",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the theatre-curtain-call arena while 6 deer defend the meadow and the special system below keeps changing the route. Take the bow and dodge the roses. Night stage, golden bones, collect 12 before the applause ends.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D theatre-curtain-call map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The applause is already fading and the roses are being thrown by deer with theatrical aim. Footlight rings mark where a bow lands best; take your bow in a lit ring when the curtain bell rings and the audience, moved, returns your dash. Golden bones glow like programmes in the dark. Bow too early and it is vanity, bow too late and the house lights come up on an empty stage and six critics."
  },
  "system": {
    "kind": "theatre-curtain-call",
    "interval": 8,
    "label": "🎭 Theatre Curtain Call"
  }
};
