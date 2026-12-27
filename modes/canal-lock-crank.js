// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "canal-lock-crank",
  "name": "🚪 Canal Lock Crank",
  "desc": "Crank the lock gates while the herd queues like narrowboats. Long telegraphs, only 4 bones on field, collect 11.",
  "family": "canal-lock-crank",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.8,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.4,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 11 bones in the canal-lock-crank arena while 6 deer defend the meadow and the special system below keeps changing the route. Crank the lock gates while the herd queues like narrowboats. Long telegraphs, only 4 bones on field, collect 11.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D canal-lock-crank map geometry stands in the three.js meadow, with 4 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 1.4 seconds.",
    "special": "Crank the lock gates while the herd queues like narrowboats with antlers. Only four bones on the field, eleven to collect, long honest telegraphs and seven hearts for the slow work of water. Three crank rings mark the gate wheels. When the lock bell rings, stand in a crank ring and turn the gate yourself: dash returned, water levels equal, herd politely waiting its turn. Canal time is patient time, and this puppygirl has a windlass and all morning."
  },
  "system": {
    "kind": "canal-lock-crank",
    "interval": 9,
    "label": "🚪 Canal Lock Crank"
  }
};
