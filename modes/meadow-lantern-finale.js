// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "meadow-lantern-finale",
  "name": "🏮 Meadow Lantern Finale",
  "desc": "Survival finale under the lanterns: 7 deer to start, golden bones, 8 bones on the field, last as long as you can.",
  "family": "meadow-lantern-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.6,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.35,
    "goldenValue": 3,
    "survival": true,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the meadow-lantern-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Survival finale under the lanterns: 7 deer to start, golden bones, 8 bones on the field, last as long as you can.",
    "win": "Last as long as you can under the lanterns. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D meadow-lantern-finale map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The finale has no finish line, only lanterns and a herd that gains a member every thirty seconds like an encore nobody requested. Eight bones burn on the field at once and golden ones flare in the dark. Stand in the great lantern ring when the finale bell rings and the whole meadow breathes out, returning your dash for one more verse. Lasting is the score; style is how the lanterns remember you."
  },
  "system": {
    "kind": "meadow-lantern-finale",
    "interval": 10,
    "label": "🏮 Meadow Lantern Finale"
  }
};
