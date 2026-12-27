// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "snow-day-blanket-fort",
  "name": "🛋️ Snow Day Blanket Fort",
  "desc": "Snow day finale: blanket fort inside, herd glowing outside. Golden bones, fast dash, collect 16 to close the day.",
  "family": "snow-day-blanket-fort",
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
    "objective": "Collect 16 bones in the snow-day-blanket-fort arena while 7 deer defend the meadow and the special system below keeps changing the route. Snow day finale: blanket fort inside, herd glowing outside. Golden bones, fast dash, collect 16 to close the day.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D snow-day-blanket-fort map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Snow day finale: blanket fort inside, herd glowing outside the window like a greeting card with antlers. Golden bones, fast dash, sixteen to collect to close the day properly. One great fort ring circles the cushions and two lamp rings mark the reading corners. When the cocoa bell rings, stand in the fort ring and take shelter under the blankets: dash returned, herd calmed, a moment of invulnerability. Seven deer, seven hearts, and the fort holds. The fort always holds."
  },
  "system": {
    "kind": "snow-day-blanket-fort",
    "interval": 8,
    "label": "🛋️ Snow Day Blanket Fort"
  }
};
