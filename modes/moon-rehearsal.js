// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "moon-rehearsal",
  "name": "🌕 Moon Rehearsal",
  "desc": "One small dash for puppygirl. Slow motion meadow, 7 hearts, collect 10 moon bones.",
  "family": "moon-rehearsal",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 0.75,
    "deerSpeed": 0.65,
    "chargeEvery": 1.0,
    "chargeSpeed": 0.7,
    "telegraph": 1.5,
    "invuln": 2.2,
    "night": true
  },
  "rules": {
    "objective": "Collect 10 bones in the moon-rehearsal arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D moon-rehearsal map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 1.5 seconds.",
    "special": "One small dash for puppygirl, rehearsed in slow motion under a moon that has seen this show before. Everything drifts: her paws, the deer, the charges telegraphing for a full breath and a half. Ten moon bones, seven hearts and all the time in the world to make the wrong move gracefully. Stand in a crater ring when the rehearsal bell floats by and gravity hands your dash back. Bounce across the open dust and the herd will slow-motion charge your landing."
  },
  "system": {
    "kind": "moon-rehearsal",
    "interval": 8,
    "label": "🌕 Moon Rehearsal"
  }
};
