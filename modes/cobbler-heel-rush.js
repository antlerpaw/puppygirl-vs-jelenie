// New era handcrafted per-mode rules file (rewrite batch 10, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cobbler-heel-rush",
  "name": "👠 Cobbler Heel Rush",
  "desc": "One heel before the wedding. Intern teleports a bone every 8s, bones expire in 12s, collect 11.",
  "family": "cobbler-heel-rush",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 12,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 11 bones in the cobbler-heel-rush arena while 5 deer defend the meadow and the special system below keeps changing the route. One heel before the wedding. Intern teleports a bone every 8s, bones expire in 12s, collect 11.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cobbler-heel-rush map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One heel before the wedding and the cobbler is a puppygirl with a hammer. The intern teleports a bone every eight seconds, bones expire in twelve, and five deer keep trying on the display shoes. The workbench ring waits by the last and the nail tin. On the shop bell, stand in the ring and drive the heel home: dash returned, herd calmed by craftsmanship. Eleven bones, six hearts, and a bride somewhere who will never know how close this was."
  },
  "system": {
    "kind": "cobbler-heel-rush",
    "interval": 8,
    "label": "👠 Cobbler Heel Rush"
  }
};
