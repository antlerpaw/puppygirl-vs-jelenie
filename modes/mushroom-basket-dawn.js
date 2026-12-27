// New era handcrafted per-mode rules file (rewrite batch 11, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mushroom-basket-dawn",
  "name": "🍄 Mushroom Basket Dawn",
  "desc": "Dawn foraging with an empty basket and unreasonable hopes. Fog, intern teleports a bone every 10s, collect 12.",
  "family": "mushroom-basket-dawn",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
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
    "fog": [3358766,6,32],
    "internEvery": 10
  },
  "rules": {
    "objective": "Collect 12 bones in the mushroom-basket-dawn arena while 6 deer defend the meadow and the special system below keeps changing the route. Dawn foraging with an empty basket and unreasonable hopes. Fog, intern teleports a bone every 10s, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mushroom-basket-dawn map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Dawn foraging with an empty basket and unreasonable hopes. Fog in the trees, twelve bones to collect, and the intern teleports a bone every ten seconds because helping is a personality. Three basket rings wait in the clearings. When the forager bell rings, stand in a basket ring and check the haul: dash returned, herd calmed by the smell of chanterelles. Never eat a mushroom a deer recommends. That rule has saved this puppygirl more than once."
  },
  "system": {
    "kind": "mushroom-basket-dawn",
    "interval": 9,
    "label": "🍄 Mushroom Basket Dawn"
  }
};
