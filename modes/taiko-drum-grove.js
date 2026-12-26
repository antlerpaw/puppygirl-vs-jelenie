// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "taiko-drum-grove",
  "name": "🥁 Taiko Drum Grove",
  "desc": "Don and kat drum notes scroll toward the drum face, hit red notes head-on and blue notes from the side. Collect bones while 6 deer charge through the hybrid arena.",
  "family": "taiko",
  "params": {
    "deer": 6,
    "hearts": 9,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.18,
    "playerSpeed": 1.06,
    "deerSpeed": 1.01,
    "chargeEvery": 1.02,
    "chargeSpeed": 1.06,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 18 bones in the taiko arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D taiko map geometry stands in the three.js meadow, with 8 bones on the field, dash cooldown 1.18 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A giant 3D drum face guards the grove and don and kat notes alternate every two beats. Dashing on a don gives brief invulnerability through the herd, dashing on a kat only moves you. Listen to the pattern, spend dash on red, and collect bones in the rests between drum hits."
  },
  "system": {
    "kind": "taiko",
    "interval": 1.714,
    "label": "🥁 Taiko Drum Grove"
  }
};
