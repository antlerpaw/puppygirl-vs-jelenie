// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "rhythm-circles-clearing",
  "name": "🎯 Rhythm Circles Clearing",
  "desc": "Hit circles shrink onto bones in time with the beat, sliders trace paths, timing windows reward perfect grabs. Collect bones while 5 deer charge through the hybrid arena.",
  "family": "rhythm",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.05,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 17 bones in the rhythm arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or move bones, so the fastest route is the one that plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D rhythm map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Approach rings stand in 3D over the clearing on a 140 BPM beat. Collecting a bone on the beat resets dash and flashes a perfect grab, collecting off beat is safe but ordinary. Route planning becomes phrasing: arrive early, circle the bone, and take it on the pulse while deer charges cross the bar line."
  },
  "system": {
    "kind": "rhythm",
    "interval": 0.857,
    "label": "🎯 Rhythm Circles Clearing"
  }
};
