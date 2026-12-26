// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "golden-rush",
  "name": "🏆 Golden Rush",
  "desc": "Almost every bone is golden (+3). Collect 18 points fast before the vault closes.",
  "family": "golden-rush",
  "params": {
    "deer": 6,
    "hearts": 5,
    "bonesToWin": 18,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.8,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.8,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 18 bones in the golden-rush arena while 6 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D golden-rush map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A golden rush with a closing vault: almost every bone is worth three, eighteen points wins, and the herd charges often because they can smell money. The vault ring in the centre pays a dash back to anyone carrying golden scent, which is always, so the real skill is not getting greedy. Three golden bones is a win pace, a fourth detour is how rushes end."
  },
  "system": {
    "kind": "golden-rush",
    "interval": 8,
    "label": "🏆 Golden Rush"
  }
};
