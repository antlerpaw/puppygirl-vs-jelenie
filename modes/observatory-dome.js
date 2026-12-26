// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "observatory-dome",
  "name": "🔭 Observatory Dome",
  "desc": "Night under the dome, fog on the lens, slow deer, golden bones are bright stars. Collect 12.",
  "family": "observatory-dome",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 0.85,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "night": true,
    "fog": [
      1710643,
      7,
      34
    ],
    "goldenChance": 0.4,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 12 bones in the observatory-dome arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D observatory-dome map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Night under the observatory dome, fog on the lens, five slow deer orbiting in the dark and golden bones shining like the bright stars you came to catalogue. Twelve bones, a telescope pointed at the good part of the sky and star rings on the floor where the charts line up. Stand in a star ring when the dome bell turns and the alignment returns your dash while the herd gazes upward. Stare at the fog instead and the constellations will charge you by name."
  },
  "system": {
    "kind": "observatory-dome",
    "interval": 8,
    "label": "🔭 Observatory Dome"
  }
};
