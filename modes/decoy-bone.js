// New era handcrafted per-mode rules file (rewrite batch 5, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "decoy-bone",
  "name": "🎭 Decoy Bone",
  "desc": "Some bones are decoys that expire fast. Trust nothing, sniff everything.",
  "family": "decoy-bone",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 12,
    "boneCount": 7,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "boneLifetime": 8
  },
  "rules": {
    "objective": "Collect 12 bones in the decoy-bone arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D decoy-bone map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Seven bones glitter and half of them are painted decoys that crumble in eight seconds. Real bones smell of marrow and leave a faint paw-print trail in the 3D meadow dust, decoys leave nothing. Sniff the trail before you commit your dash, because the herd watches which bones you chase and camps the real ones."
  },
  "system": {
    "kind": "decoy-bone",
    "interval": 8,
    "label": "🎭 Decoy Bone"
  }
};
