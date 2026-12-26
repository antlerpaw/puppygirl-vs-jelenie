// New era handcrafted per-mode rules file (rewrite batch 7, 2026-12-26).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kettle-whistle",
  "name": "🫖 Kettle Whistle",
  "desc": "Everything moves at boiling speed. Fast puppygirl, faster charges, collect 10 before it boils dry.",
  "family": "kettle-whistle",
  "params": {
    "deer": 5,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1.25,
    "deerSpeed": 1.15,
    "chargeEvery": 0.7,
    "chargeSpeed": 1.0,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 10 bones in the kettle-whistle arena while 5 deer defend the meadow and the special system below keeps changing the route.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kettle-whistle map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The kettle is at a rolling boil and the whole meadow moves at steam speed: you are fast, the deer are faster and charges come in a constant hiss. Ten bones before it boils dry, with a dash that recharges while the whistle screams. Be mid-dash through the steam rings when the whistle peaks and the pressure vents your dash straight back. Stand still admiring the teacups and five boiling deer will pour themselves over you."
  },
  "system": {
    "kind": "kettle-whistle",
    "interval": 8,
    "label": "🫖 Kettle Whistle"
  }
};
