// New era handcrafted per-mode rules file (rewrite batch 2, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "stampede",
  "name": "🦌 Stampede",
  "desc": "Deer charge twice as often, but your dash recharges faster and riding the wave pays.",
  "family": "stampede",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.5,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 12 bones in the stampede arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D stampede map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The herd charges twice as often here and a low drum of hooves rolls across the arena every seven seconds as the formation wave passes. If puppygirl is mid dash when the wave lands, she rides it: brief invulnerability and her dash back, because she moved with the stampede instead of against it. Standing still or running in a straight line earns nothing. Read the telegraphs, dash through charges at an angle, and treat every wave as a metronome the whole meadow dances to, deer included."
  },
  "system": {
    "kind": "stampede",
    "interval": 7,
    "label": "🦌 Stampede"
  }
};
