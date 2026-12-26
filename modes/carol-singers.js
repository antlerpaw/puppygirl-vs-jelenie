// New era handcrafted per-mode rules file (rewrite batch 6, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "carol-singers",
  "name": "🎶 Carol Singers",
  "desc": "The herd sings in formation: charges come in waves, honest long telegraphs.",
  "family": "carol-singers",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.7,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.7,
    "chargeSpeed": 1.0,
    "telegraph": 1.5,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the carol-singers arena while 7 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D carol-singers map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 1.5 seconds.",
    "special": "Seven deer carol in formation and charge on the chorus, but the telegraph is a full verse and a half, so every wave announces itself like a choir clearing its throat. Stand in the songbook ring when the refrain lands and the harmony returns your dash. Cut across the verse early and the altos will correct you personally."
  },
  "system": {
    "kind": "carol-singers",
    "interval": 8,
    "label": "🎶 Carol Singers"
  }
};
