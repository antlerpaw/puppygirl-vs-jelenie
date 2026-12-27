// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tide-pool-crab-dodge",
  "name": "🦀 Tide Pool Crab Dodge",
  "desc": "Tide pools, annoyed crabs, deer slipping on kelp. Bones scarce, charge speed up, collect 10.",
  "family": "tide-pool-crab-dodge",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 3,
    "dashCd": 2.2,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 10 bones in the tide-pool-crab-dodge arena while 6 deer defend the meadow and the special system below keeps changing the route. Tide pools, annoyed crabs, deer slipping on kelp. Bones scarce, charge speed up, collect 10.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tide-pool-crab-dodge map geometry stands in the three.js meadow, with 3 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Tide pools, annoyed crabs and deer slipping on kelp with great dignity. Bones are scarce, only three on the field, ten to collect, and charge speed is up while your dash takes its time. Three pool rings ripple between the rocks. When the tide bell rings, stand in a pool ring and let the crabs inspect your paws: dash returned, herd distracted by sideways diplomacy. Watch where you step, puppygirl, the pools are small and the crabs hold grudges."
  },
  "system": {
    "kind": "tide-pool-crab-dodge",
    "interval": 9,
    "label": "🦀 Tide Pool Crab Dodge"
  }
};
