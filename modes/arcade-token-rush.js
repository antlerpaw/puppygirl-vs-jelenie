// New era handcrafted per-mode rules file (rewrite batch 9, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "arcade-token-rush",
  "name": "🕹️ Arcade Token Rush",
  "desc": "The token slot is jammed and the queue is feral. Fast everyone, bones expire in 9s, collect 13 tokens.",
  "family": "arcade-token-rush",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.22,
    "deerSpeed": 1.12,
    "chargeEvery": 0.72,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 9
  },
  "rules": {
    "objective": "Collect bones in the arcade-token-rush arena while 5 deer defend the meadow and the special system below keeps changing the route. The token slot is jammed and the queue is feral. Fast everyone, bones expire in 9s, collect 13 tokens.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D arcade-token-rush map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The token slot jammed at the exact moment the queue turned feral, and now the machine spits a token every time its marquee lights chase a full circle. Dash through a lit token ring on the chase beat and the machine refunds your dash with a clatter. Bones expire in nine seconds because arcade tokens wait for nobody, and the deer have all brought exact change and strong opinions about queue order."
  },
  "system": {
    "kind": "arcade-token-rush",
    "interval": 7,
    "label": "🕹️ Arcade Token Rush"
  }
};
