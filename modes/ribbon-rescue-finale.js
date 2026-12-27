// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ribbon-rescue-finale",
  "name": "🎀 Ribbon Rescue Finale",
  "desc": "The ribbon is on an antler and the parade begins. Golden bones, fast dash, collect 16 to win it back.",
  "family": "ribbon-rescue-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.75,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.45,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 16 bones in the ribbon-rescue-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. The ribbon is on an antler and the parade begins. Golden bones, fast dash, collect 16 to win it back.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ribbon-rescue-finale map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The ribbon is on an antler and the parade begins without permission. Golden bones everywhere, fast dash, seven deer marching in formation they invented just now. The great parade arch stands at the centre with its rescue ring beneath. When the finale bell rings, stand under the arch and reach for the ribbon: dash back, herd applauding despite itself, a breath of invulnerability. Sixteen bones to win it back and the whole meadow dressed for the occasion."
  },
  "system": {
    "kind": "ribbon-rescue-finale",
    "interval": 9,
    "label": "🎀 Ribbon Rescue Finale"
  }
};
