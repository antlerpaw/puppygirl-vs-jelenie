// New era handcrafted per-mode rules file (rewrite batch 8, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "comet-tail",
  "name": "☄️ Comet Tail",
  "desc": "Chase the comet: everyone fast, bones golden, collect 15 before it leaves.",
  "family": "comet-tail",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.3,
    "deerSpeed": 1.2,
    "chargeEvery": 0.7,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.5,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 15 bones in the comet-tail arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D comet-tail map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The comet crosses the meadow once and everybody knows it: puppygirl fast, deer faster than manners allow, half the bones burning golden in the tail. Fifteen bones before it leaves the sky and the light goes ordinary again. Stand in a tail ring when the comet bell peals and the stardust hands your dash back mid-chase. Admire the view from the cold grass and the herd will collect the comet instead, with antlers."
  },
  "system": {
    "kind": "comet-tail",
    "interval": 8,
    "label": "☄️ Comet Tail"
  }
};
