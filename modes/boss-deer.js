// New era handcrafted per-mode rules file (rewrite batch 3, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "boss-deer",
  "name": "👑 Boss Deer",
  "desc": "One giant boss deer, huge and fast. Collect 10 bones under its nose and ring its crown bell.",
  "family": "boss-deer",
  "params": {
    "deer": 1,
    "hearts": 6,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 2.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.15,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "deerScale": 1.9
  },
  "rules": {
    "objective": "Collect 10 bones in the boss-deer arena while 1 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D boss-deer map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 2.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "One boss deer, twice the deer, all of the attitude. Ten bones under its nose while a crown bell hangs over the centre ring. Bait the boss charge through the ring and the bell tolls on its antlers, stunning the giant and returning your dash. Dodge sideways in the open and it simply turns. The boss is a door, and the bell is how you knock."
  },
  "system": {
    "kind": "boss-deer",
    "interval": 8,
    "label": "👑 Boss Deer"
  }
};
