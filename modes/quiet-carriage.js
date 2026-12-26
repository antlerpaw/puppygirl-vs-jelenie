// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "quiet-carriage",
  "name": "🚆 Quiet Carriage",
  "desc": "No stampeding in the quiet carriage. Three gentle deer, slow charges, collect 8 in peace.",
  "family": "quiet-carriage",
  "params": {
    "deer": 3,
    "hearts": 7,
    "bonesToWin": 8,
    "boneCount": 5,
    "dashCd": 2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.8,
    "chargeEvery": 1.8,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 8 bones in the quiet-carriage arena while 3 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 8 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D quiet-carriage map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "This is the quiet carriage, so there is no stampeding, no shouting and only three gentle deer who charge rarely and apologetically between the seat rows. Eight bones in peace, seven hearts and a conductor who whispers the announcements. Sit in the platform ring when the whisper bell sounds and the hush returns your dash while the herd turns a page. Make a scene and even the quiet deer will remember your seat number."
  },
  "system": {
    "kind": "quiet-carriage",
    "interval": 8,
    "label": "🚆 Quiet Carriage"
  }
};
