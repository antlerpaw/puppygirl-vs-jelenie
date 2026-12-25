// Puppygirl vs Jelenie modes (Antler & Paw Labs)
// Parametric mode catalog: every mode is data, index.html is the engine.
// Params: deer, hearts, bonesToWin, boneCount, dashCd (s), playerSpeed,
// deerSpeed, chargeEvery (factor, lower = more often), chargeSpeed,
// telegraph (s), invuln (s), boneLifetime (s), goldenChance, goldenValue,
// night, fog:[color,near,far], mirror, survival, internEvery (s), deerScale.

export const PVJ_MODES = [
  { id:"classic", name:"🌿 Classic", desc:"Collect 12 bones, dodge 5 deer, 5 hearts. The meadow as intended.", params:{} },
  { id:"bone-rush", name:"🦴 Bone Rush", desc:"Bones vanish after 12s and respawn elsewhere. No dawdling.", params:{boneLifetime:12} },
  { id:"stampede", name:"🦌 Stampede", desc:"Deer charge twice as often, but your dash recharges faster.", params:{chargeEvery:0.5,dashCd:1.4} },
  { id:"night-forest", name:"🌙 Night Forest", desc:"Darkness and short vision. You hear the deer before you see them.", params:{night:true} },
  { id:"golden-bone", name:"🌟 Golden Bone", desc:"Golden bones worth 3 appear often. The herd wants them too.", params:{goldenChance:0.5,goldenValue:3} },
  { id:"survival", name:"☠️ Survival", desc:"Endless bones; another deer joins every 30s. How long can you last?", params:{survival:true,bonesToWin:Infinity} },
  { id:"mirror", name:"🪞 Mirror Forest", desc:"Left/right controls are inverted. Management accepts no responsibility.", params:{mirror:true} },
  { id:"intern", name:"🧑‍🎓 Intern Mode", desc:"frankenstein-jr randomly teleports a bone every 12s. Genius or catastrophe.", params:{internEvery:12} },
  // --- SWARM batch: +20 parametric modes (2026-12-25) ---
  { id:"blizzard", name:"❄️ Blizzard", desc:"Snow fog, slippery slow deer, but bones are scarce: collect 10.", params:{fog:[0xdfeaf5,10,42],deerSpeed:0.8,bonesToWin:10,boneCount:4} },
  { id:"heatwave", name:"🔥 Heatwave", desc:"Everyone is fast and grumpy. Charges come often, dash is quick.", params:{deerSpeed:1.2,chargeEvery:0.7,dashCd:1.6,playerSpeed:1.1} },
  { id:"zen-meadow", name:"🧘 Zen Meadow", desc:"Three gentle deer, 8 hearts, 8 bones. Breathe in, collect, breathe out.", params:{deer:3,hearts:8,bonesToWin:8,deerSpeed:0.75,chargeEvery:1.6} },
  { id:"hardcore", name:"💀 Hardcore", desc:"8 deer, 3 hearts, 15 bones, long dash cooldown. No mercy.", params:{deer:8,hearts:3,bonesToWin:15,dashCd:3,deerSpeed:1.1} },
  { id:"tiny-herd", name:"🐣 Tiny Herd", desc:"Only 2 deer, but they are very fast and charge constantly.", params:{deer:2,deerSpeed:1.35,chargeEvery:0.55,chargeSpeed:1.15} },
  { id:"mega-herd", name:"🦌🦌 Mega Herd", desc:"10 deer defend the meadow. 7 hearts, because you will need them.", params:{deer:10,hearts:7,bonesToWin:12} },
  { id:"bone-feast", name:"🍖 Bone Feast", desc:"Bones everywhere (10 at once), collect 20 before the herd notices.", params:{boneCount:10,bonesToWin:20,deer:6} },
  { id:"one-heart", name:"💔 One Heart", desc:"One hit and it is over. 8 bones, slow dash, long telegraphs.", params:{hearts:1,bonesToWin:8,dashCd:2.8,telegraph:1.3,invuln:3} },
  { id:"dash-dancer", name:"💨 Dash Dancer", desc:"Dash recharges in 0.7s. Dance through every charge.", params:{dashCd:0.7,chargeEvery:0.65,deer:6} },
  { id:"slow-mo", name:"🐌 Slow-Mo", desc:"The whole meadow moves in slow motion. Relaxing, until it is not.", params:{playerSpeed:0.65,deerSpeed:0.6,chargeSpeed:0.6,telegraph:1.6} },
  { id:"turbo", name:"🚀 Turbo", desc:"Puppygirl and deer at turbo speed. 10 bones, blink and miss.", params:{playerSpeed:1.35,deerSpeed:1.25,chargeSpeed:1.2,bonesToWin:10,dashCd:1.8} },
  { id:"foggy-dawn", name:"🌫️ Foggy Dawn", desc:"Thick dawn fog, 6 deer somewhere inside it. Follow the bones' glow.", params:{fog:[0xc8d4dc,6,30],deer:6} },
  { id:"golden-rush", name:"🏆 Golden Rush", desc:"Almost every bone is golden (+3). Collect 18 points fast.", params:{goldenChance:0.8,goldenValue:3,bonesToWin:18,deer:6,chargeEvery:0.8} },
  { id:"mirror-stampede", name:"🪞🦌 Mirror Stampede", desc:"Inverted controls AND constant charges. Good luck, brain.", params:{mirror:true,chargeEvery:0.55,dashCd:1.5,hearts:6} },
  { id:"intern-chaos", name:"🧑‍🔬 Intern Chaos", desc:"The intern teleports a bone every 5s and bones expire in 15s.", params:{internEvery:5,boneLifetime:15} },
  { id:"boss-deer", name:"👑 Boss Deer", desc:"One giant boss deer, huge and fast. Collect 10 bones under its nose.", params:{deer:1,deerScale:1.9,deerSpeed:1.15,chargeSpeed:1.25,bonesToWin:10,hearts:6} },
  { id:"speedrun", name:"⏱️ Speedrun", desc:"Only 6 bones, but 7 fast deer. Fastest clear wins bragging rights.", params:{bonesToWin:6,deer:7,deerSpeed:1.15,playerSpeed:1.15,dashCd:1.6} },
  { id:"endless-feast", name:"♾️ Endless Feast", desc:"Survival with a feast: 8 bones at once, a deer joins every 30s.", params:{survival:true,bonesToWin:Infinity,boneCount:8,hearts:6} },
  { id:"glass-cannon", name:"🔮 Glass Cannon", desc:"2 hearts, super fast puppygirl, golden bones worth 5. Collect 15.", params:{hearts:2,playerSpeed:1.3,goldenChance:0.4,goldenValue:5,bonesToWin:15} },
  { id:"cozy", name:"☕ Cozy", desc:"4 slow deer, 10 hearts, 6 bones, short dash cooldown. Pure comfort.", params:{deer:4,hearts:10,bonesToWin:6,deerSpeed:0.7,chargeEvery:1.8,dashCd:1.2} },
  // --- debil swarm batch, wired parametrically (2026-12-25) ---
  { id:"full-moon", name:"🌕 Full Moon", desc:"Moonlight: deer charge often, golden bones glow everywhere.", params:{night:true,chargeEvery:0.7,goldenChance:0.35} },
  { id:"fog-bank", name:"🌁 Fog Bank", desc:"Vision radius tiny; deer bells ring when near (in your head).", params:{fog:[0xb8c4cc,4,24]} },
  { id:"mud", name:"🟤 Mud", desc:"Mud slows the puppygirl; deer hooves handle it better.", params:{playerSpeed:0.78,deerSpeed:0.92,bonesToWin:10} },
  { id:"ice-rink", name:"🧊 Ice Rink", desc:"Everyone slides: fast movement, long charges, slippery dash.", params:{playerSpeed:1.15,chargeSpeed:1.2,dashCd:2.6} },
  { id:"thorn-hedge", name:"🌵 Thorn Hedge", desc:"Thorns scratch: 4 hearts, but deer charge rarely through hedges.", params:{hearts:4,chargeEvery:1.5,deer:6} },
  { id:"river-crossing", name:"🏞️ River Crossing", desc:"A river splits the meadow in spirit: bones far apart, collect 10.", params:{boneCount:3,bonesToWin:10,playerSpeed:1.05} },
  { id:"antler-wall", name:"🦌 Antler Wall", desc:"Charges leave antler walls: deer are many and charge often.", params:{deer:7,chargeEvery:0.75,hearts:6} },
  { id:"bone-cache", name:"📦 Bone Cache", desc:"One cache holds golden bones (+3), guarded by 7 deer.", params:{goldenChance:0.45,goldenValue:3,deer:7,bonesToWin:15} },
  { id:"decoy-bone", name:"🎭 Decoy Bone", desc:"Some bones are decoys that expire fast. Trust nothing.", params:{boneLifetime:8,boneCount:7,bonesToWin:12} },
  { id:"scent-mask", name:"🌸 Scent Mask", desc:"After each bone deer lose your scent: slow deer, quick dash.", params:{deerSpeed:0.82,dashCd:1.5} },
  { id:"stampede-formation", name:"🐎 Stampede Formation", desc:"The whole herd charges in formation, again and again.", params:{deer:8,chargeEvery:0.6,hearts:7,dashCd:1.6} },
  { id:"fawn-guard", name:"🦌 Fawn Guard", desc:"Protect the fawn: extra hearts, gentle deer, collect 10.", params:{hearts:8,deerSpeed:0.85,bonesToWin:10} },
  { id:"pack-hunt", name:"🐾 Pack Hunt", desc:"A second puppygirl helps in spirit: bones everywhere, collect 18.", params:{boneCount:9,bonesToWin:18,deer:6} },
  { id:"night-market", name:"🏮 Night Market", desc:"Trade hearts for bones at glowing stalls: golden bones at night.", params:{night:true,goldenChance:0.5,goldenValue:3,hearts:4,bonesToWin:15} },
  { id:"eclipse", name:"🌑 Eclipse", desc:"Darkness phases swap who can see whom. Fog and night together.", params:{night:true,fog:[0x141428,6,30],chargeEvery:0.85} },
  { id:"gravity", name:"🍎 Gravity", desc:"Bones slide downhill and expire; catch them before they roll away.", params:{boneLifetime:10,playerSpeed:1.1} },
  { id:"echo-herd", name:"👻 Echo Herd", desc:"Ghost deer repeat their moves, solid. 9 deer, 7 hearts.", params:{deer:9,hearts:7,deerSpeed:0.95} },
  { id:"boss-stag", name:"🦌👑 Boss Stag", desc:"One boss stag, huge, charges in an L (allegedly). Collect 12.", params:{deer:1,deerScale:2.1,deerSpeed:1.2,chargeSpeed:1.3,chargeEvery:0.8,bonesToWin:12,hearts:6} },
  // --- Handcrafted batch: winter + meadow errands (2026-12-25) ---
  { id:"sleigh-route", name:"🎄 Sleigh Route", desc:"Night delivery run: golden bones are chimneys, bones expire in 14s, collect 15 before dawn.", params:{night:true,goldenChance:0.45,goldenValue:3,boneLifetime:14,bonesToWin:15,dashCd:1.8} },
  { id:"frozen-pond", name:"⛸️ Frozen Pond", desc:"Ice everywhere: you glide fast, deer charge long and slide past, dash takes ages to recover.", params:{playerSpeed:1.2,chargeSpeed:1.3,dashCd:3,deerSpeed:0.9,bonesToWin:10} },
  { id:"carol-singers", name:"🎶 Carol Singers", desc:"The herd sings in formation: charges come in waves, but telegraphs are long and honest.", params:{deer:7,chargeEvery:0.7,telegraph:1.5,hearts:6,dashCd:1.7} },
  { id:"gingerbread-village", name:"🍪 Gingerbread Village", desc:"Sweet streets, scarce bones: only 3 on the field, collect 9, deer guard the bakery.", params:{boneCount:3,bonesToWin:9,deer:6,deerSpeed:1.05} },
  { id:"aurora-watch", name:"🌌 Aurora Watch", desc:"Under the aurora at night, golden bones glow often and the herd is calm. Collect 14.", params:{night:true,goldenChance:0.55,goldenValue:3,chargeEvery:1.4,bonesToWin:14,hearts:6} },
  { id:"snowball-ambush", name:"☃️ Snowball Ambush", desc:"Fog, fast charges, bones vanish in 9s. The snowmen started it.", params:{fog:[0xe8f0f8,8,36],chargeEvery:0.65,boneLifetime:9,hearts:6,dashCd:1.5} },
  { id:"ribbon-parade", name:"🎀 Ribbon Parade", desc:"Lead the parade: 8 bones on the field, collect 18, dash recharges quickly for the choreography.", params:{boneCount:8,bonesToWin:18,dashCd:1.2,deer:6} },
  { id:"interns-first-day", name:"🧑‍🎓 Intern's First Day", desc:"The intern teleports a bone every 4s and means well. Collect 10 anyway.", params:{internEvery:4,bonesToWin:10,hearts:6,deerSpeed:0.9} },
  { id:"mirror-lake", name:"🪞 Mirror Lake", desc:"Reflections invert left and right on the lake ice. Slow deer, quick dash, collect 10.", params:{mirror:true,deerSpeed:0.85,dashCd:1.4,bonesToWin:10,playerSpeed:1.1} },
  { id:"fawn-kindergarten", name:"🦌 Fawn Kindergarten", desc:"Six tiny slow deer, 9 hearts, 8 bones. Herding cats, but deer, and cuter.", params:{deer:6,deerScale:0.65,deerSpeed:0.7,chargeEvery:1.7,hearts:9,bonesToWin:8} },
  { id:"golden-hour-hunt", name:"🌇 Golden Hour Hunt", desc:"Everything is golden and expiring: +4 bones, 10s lifetimes, collect 20 points at sunset speed.", params:{goldenChance:0.7,goldenValue:4,boneLifetime:10,bonesToWin:20,playerSpeed:1.15,dashCd:1.6} },
  { id:"last-meadow-stand", name:"🏹 Last Meadow Stand", desc:"Survival at dawn: 7 deer to start, another joins every 30s, 8 bones on the field, 7 hearts.", params:{survival:true,bonesToWin:Infinity,deer:7,hearts:7,boneCount:8,dashCd:1.6} },
  // --- Handcrafted batch: dawn patrol errands (2026-12-25) ---
  { id:"dawn-patrol", name:"🌅 Dawn Patrol", desc:"First light, five deer, bones scattered by the night shift. Collect 12 before the meadow fully wakes.", params:{deer:5,hearts:6,bonesToWin:12,dashCd:1.9,deerSpeed:0.95} },
  { id:"pantry-raid", name:"🧺 Pantry Raid", desc:"The pantry door is open and the herd knows. Golden bones on the good shelf, collect 15, dash often.", params:{goldenChance:0.4,goldenValue:3,bonesToWin:15,deer:6,dashCd:1.6} },
  { id:"library-lock-in", name:"📚 Library Lock-In", desc:"Locked in the stacks at night with slow deer and expiring bones. Collect 10 by closing time.", params:{night:true,boneLifetime:14,bonesToWin:10,deerSpeed:0.85,hearts:6} },
  { id:"harbor-foghorn", name:"⚓ Harbor Foghorn", desc:"Fog so thick the charges arrive by sound. Six deer, long telegraphs, collect 12 and trust your ears.", params:{fog:[0xc9d6de,5,28],deer:6,telegraph:1.4,bonesToWin:12,hearts:6} },
  { id:"kettle-whistle", name:"🫖 Kettle Whistle", desc:"Everything moves at boiling speed. Fast puppygirl, faster charges, collect 10 before it boils dry.", params:{playerSpeed:1.25,deerSpeed:1.15,chargeEvery:0.7,bonesToWin:10,dashCd:1.5} },
  { id:"toast-butter-down", name:"🍞 Toast Butter Down", desc:"Murphy runs the meadow: bones expire in 8s, mirror controls, but golden bones are everywhere.", params:{mirror:true,boneLifetime:8,goldenChance:0.5,goldenValue:3,bonesToWin:14,hearts:6} },
  { id:"bookmark-thief", name:"🔖 Bookmark Thief", desc:"A thief deer hoards the bones: only 3 on the field, collect 9, intern teleports one every 9s.", params:{boneCount:3,bonesToWin:9,internEvery:9,deer:6,hearts:6} },
  { id:"lighthouse-nap", name:"🗼 Lighthouse Nap", desc:"The keeper naps, the herd grazes slowly in fog. Cozy pace, 8 hearts, collect 10 golden-leaning bones.", params:{fog:[0xd8e2ea,8,40],deerSpeed:0.75,chargeEvery:1.6,hearts:8,bonesToWin:10,goldenChance:0.3} },
  { id:"pancake-finals", name:"🥞 Pancake Finals", desc:"Flip for the judges: dash recharges in 1s, charges come in waves, collect 16 showy bones.", params:{dashCd:1,chargeEvery:0.65,deer:7,bonesToWin:16,hearts:6} },
  { id:"quiet-carriage", name:"🚆 Quiet Carriage", desc:"No stampeding in the quiet carriage. Three gentle deer, slow charges, collect 8 in peace.", params:{deer:3,deerSpeed:0.8,chargeEvery:1.8,hearts:7,bonesToWin:8,dashCd:2} },
  { id:"soup-service", name:"🍲 Soup Service", desc:"Serve the night shift: 7 bones on the field, collect 18, deer queue impatiently and charge often.", params:{boneCount:7,bonesToWin:18,deer:6,chargeEvery:0.8,dashCd:1.7,hearts:6} },
  { id:"final-train-home", name:"🚉 Final Train Home", desc:"Survival on the platform at dawn: 6 deer to start, golden bones in your pocket, last as long as you can.", params:{survival:true,bonesToWin:Infinity,deer:6,hearts:7,goldenChance:0.35,goldenValue:3,dashCd:1.7} },
  // --- Handcrafted batch: post office and observatory (2026-12-25) ---
  { id:"post-office-sorting", name:"📮 Post Office Sorting", desc:"Sort the midnight mail: bones expire in 12s, collect 14, deer keep misfiling themselves.", params:{boneLifetime:12,bonesToWin:14,deer:6,dashCd:1.7,hearts:6} },
  { id:"observatory-dome", name:"🔭 Observatory Dome", desc:"Night under the dome, fog on the lens, slow deer, golden bones are bright stars. Collect 12.", params:{night:true,fog:[0x1a1a33,7,34],deerSpeed:0.85,goldenChance:0.4,goldenValue:3,bonesToWin:12,hearts:6} },
  { id:"tram-depot-owl", name:"🦉 Tram Depot Owl", desc:"The owl shift watches parked trams. Six deer, long telegraphs, collect 11 quietly.", params:{night:true,deer:6,telegraph:1.4,bonesToWin:11,dashCd:1.8,hearts:6} },
  { id:"comet-tail", name:"☄️ Comet Tail", desc:"Chase the comet: everyone fast, bones golden, collect 15 before it leaves.", params:{playerSpeed:1.3,deerSpeed:1.2,chargeEvery:0.7,goldenChance:0.5,goldenValue:3,bonesToWin:15,dashCd:1.4,hearts:5} },
  { id:"parcel-locker", name:"📦 Parcel Locker", desc:"One locker code is wrong. Only 3 bones on the field, intern teleports one every 8s, collect 10.", params:{boneCount:3,bonesToWin:10,internEvery:8,deer:6,hearts:6} },
  { id:"planetarium-shuffle", name:"🪐 Planetarium Shuffle", desc:"Seats shuffle in the dark: mirror controls, gentle deer, collect 9 by starlight.", params:{mirror:true,night:true,deerSpeed:0.85,bonesToWin:9,hearts:7,dashCd:1.9} },
  { id:"mailbag-heavy", name:"🎒 Heavy Mailbag", desc:"The bag drags: slow puppygirl, patient deer, 8 hearts, collect 12 deliveries.", params:{playerSpeed:0.8,deerSpeed:0.85,chargeEvery:1.4,hearts:8,bonesToWin:12} },
  { id:"signal-box", name:"🎛️ Signal Box", desc:"Pull the right lever: charges in formation, dash quick, collect 13 before the tram loops.", params:{deer:7,chargeEvery:0.65,dashCd:1.3,bonesToWin:13,hearts:6} },
  { id:"nebula-kitchen", name:"🍜 Nebula Kitchen", desc:"Soup for the nebula: bones everywhere, golden ladles, collect 18, herd queues twice.", params:{boneCount:8,goldenChance:0.35,goldenValue:3,bonesToWin:18,deer:6,hearts:6} },
  { id:"courier-bell", name:"🚲 Courier Bell", desc:"Ring and dash: dash recharges in 0.9s, bones expire in 10s, collect 14 parcels.", params:{dashCd:0.9,boneLifetime:10,bonesToWin:14,deer:6,playerSpeed:1.15} },
  { id:"moon-rehearsal", name:"🌕 Moon Rehearsal", desc:"One small dash for puppygirl. Slow motion meadow, 7 hearts, collect 10 moon bones.", params:{night:true,playerSpeed:0.75,deerSpeed:0.65,chargeSpeed:0.7,telegraph:1.5,hearts:7,bonesToWin:10} },
  { id:"last-post-home", name:"🌃 Last Post Home", desc:"Survival on the last delivery round: 6 deer to start, golden bones in your bag, last as long as you can.", params:{survival:true,bonesToWin:Infinity,deer:6,hearts:7,goldenChance:0.35,goldenValue:3,dashCd:1.7,night:true} },
  // --- Handcrafted batch: greenhouse, aquarium and meadow finale (2026-12-25) ---
  { id:"greenhouse-watering", name:"🌱 Greenhouse Watering", desc:"Water every seedling before the sun climbs: bones expire in 13s, collect 14, deer knock over the pots.", params:{boneLifetime:13,bonesToWin:14,deer:6,dashCd:1.6,hearts:6} },
  { id:"aquarium-feeding", name:"🐠 Aquarium Feeding", desc:"Flakes on the water and the herd at the glass. Golden bones glow, collect 15, dash through the splash.", params:{goldenChance:0.45,goldenValue:3,bonesToWin:15,deer:6,dashCd:1.5,hearts:6} },
  { id:"mountain-hut-soup", name:"🍲 Mountain Hut Soup", desc:"Soup for twelve hikers, one pot. Slow deer, 8 hearts, collect 12 bowls before the weather closes in.", params:{deerSpeed:0.82,chargeEvery:1.4,hearts:8,bonesToWin:12,dashCd:1.9} },
  { id:"arcade-token-rush", name:"🕹️ Arcade Token Rush", desc:"The token slot is jammed and the queue is feral. Fast everyone, bones expire in 9s, collect 13 tokens.", params:{playerSpeed:1.22,deerSpeed:1.12,chargeEvery:0.72,boneLifetime:9,bonesToWin:13,dashCd:1.3,hearts:5} },
  { id:"orchard-ladder-shift", name:"🍎 Orchard Ladder Shift", desc:"Move the ladder tree to tree: only 4 bones on the field, collect 11, intern teleports one every 10s.", params:{boneCount:4,bonesToWin:11,internEvery:10,deer:6,hearts:6,dashCd:1.8} },
  { id:"theatre-curtain-call", name:"🎭 Theatre Curtain Call", desc:"Take the bow and dodge the roses. Night stage, golden bones, collect 12 before the applause ends.", params:{night:true,goldenChance:0.4,goldenValue:3,bonesToWin:12,deer:6,dashCd:1.6,hearts:6} },
  { id:"ferry-departure", name:"⛴️ Ferry Departure", desc:"Run the gangway before the ferry leaves. Seven deer charge in formation, collect 10, dash recharges fast.", params:{deer:7,chargeEvery:0.68,bonesToWin:10,dashCd:1.2,hearts:6,playerSpeed:1.12} },
  { id:"science-fair-volcano", name:"🔬 Science Fair Volcano", desc:"The volcano table erupts on schedule. Mirror controls, bones expire in 11s, golden bones, collect 14.", params:{mirror:true,boneLifetime:11,goldenChance:0.35,goldenValue:3,bonesToWin:14,hearts:6,dashCd:1.7} },
  { id:"winter-market-stall", name:"🎪 Winter Market Stall", desc:"Set up the stall in fog and fairy lights. Six deer browse aggressively, collect 13, long telegraphs.", params:{fog:[0xe6edf2,7,36],deer:6,telegraph:1.35,bonesToWin:13,hearts:7,dashCd:1.8} },
  { id:"desert-caravan", name:"🐪 Desert Caravan", desc:"Load the camels before the heat stands up. Bones are scarce, golden bones pay triple, collect 15 points.", params:{boneCount:3,goldenChance:0.55,goldenValue:3,bonesToWin:15,deer:6,playerSpeed:1.08,hearts:6} },
  { id:"clockmaker-attic", name:"🕰️ Clockmaker Attic", desc:"A hundred clocks tick out of phase. Night, fog, slow deer, collect 11 by the loudest tick.", params:{night:true,fog:[0x22223a,6,32],deerSpeed:0.84,bonesToWin:11,hearts:7,dashCd:1.9} },
  { id:"meadow-lantern-finale", name:"🏮 Meadow Lantern Finale", desc:"Survival finale under the lanterns: 7 deer to start, golden bones, 8 bones on the field, last as long as you can.", params:{survival:true,bonesToWin:Infinity,deer:7,hearts:7,boneCount:8,goldenChance:0.35,goldenValue:3,dashCd:1.6,night:true} },
  // --- Handcrafted batch: windmill and ribbon rescue errands (2026-12-25) ---
  { id:"windmill-flour-run", name:"🌾 Windmill Flour Run", desc:"Carry flour sacks past the mill sails: 6 deer, bones expire in 13s, collect 12 before the wind shifts.", params:{deer:6,hearts:6,boneLifetime:13,bonesToWin:12,dashCd:1.7} },
  { id:"salt-pan-glare", name:"🧂 Salt Pan Glare", desc:"White pans, pink water, blinding glare. Fog, golden bones, collect 14 points while the herd wades.", params:{fog:[0xf2e8e0,7,38],goldenChance:0.4,goldenValue:3,bonesToWin:14,deer:6,hearts:6,dashCd:1.8} },
  { id:"glacier-station-soup", name:"🧊 Glacier Station Soup", desc:"Soup night at minus twenty: slow deer in blowing snow, 8 hearts, collect 11 golden-leaning bones.", params:{fog:[0xdfeaf5,6,34],deerSpeed:0.82,hearts:8,bonesToWin:11,goldenChance:0.3,goldenValue:3,dashCd:1.9} },
  { id:"kite-festival-tangle", name:"🪁 Kite Festival Tangle", desc:"Five kites, one tangle, deer holding strings. Fast charges, dash recharges in 1.2s, collect 13.", params:{deer:7,chargeEvery:0.68,dashCd:1.2,bonesToWin:13,hearts:6,playerSpeed:1.1} },
  { id:"chess-club-blitz", name:"♟️ Chess Club Blitz", desc:"Blitz night in the meadow: mirror controls, bones expire in 10s, collect 12 before your flag falls.", params:{mirror:true,boneLifetime:10,bonesToWin:12,deer:6,hearts:6,dashCd:1.5} },
  { id:"ice-fishing-tip-up", name:"🎣 Ice Fishing Tip-Up", desc:"Tip-up flags pop across the frozen lake. Bones are scarce, deer slide on charges, collect 10.", params:{boneCount:3,bonesToWin:10,deer:6,chargeSpeed:1.25,dashCd:2.4,hearts:6} },
  { id:"dumpling-steamer-clouds", name:"🥟 Dumpling Steamer Clouds", desc:"Steam clouds hide the herd at the night market. Night, fog, golden bones, collect 14.", params:{night:true,fog:[0x2a2a3e,6,32],goldenChance:0.4,goldenValue:3,bonesToWin:14,deer:6,hearts:6,dashCd:1.6} },
  { id:"eclipse-camp-totality", name:"🌑 Eclipse Camp Totality", desc:"Two minutes of night at noon. Darkness, fast charges, collect 12 under the corona.", params:{night:true,chargeEvery:0.72,bonesToWin:12,deer:7,hearts:6,dashCd:1.5,goldenChance:0.25} },
  { id:"cobbler-heel-rush", name:"👠 Cobbler Heel Rush", desc:"One heel before the wedding. Intern teleports a bone every 8s, bones expire in 12s, collect 11.", params:{internEvery:8,boneLifetime:12,bonesToWin:11,deer:5,hearts:6,dashCd:1.6} },
  { id:"bookmobile-last-village", name:"🚐 Bookmobile Last Village", desc:"Last village before dark: only 4 bones on the field, collect 11, long honest telegraphs.", params:{boneCount:4,bonesToWin:11,deer:6,telegraph:1.4,hearts:7,dashCd:1.8} },
  { id:"cable-car-cloud-sea", name:"🚠 Cable Car Cloud Sea", desc:"Above a sea of cloud the herd still finds you. Fog, survival, 7 deer to start, golden bones.", params:{fog:[0xe8eef4,6,36],survival:true,bonesToWin:Infinity,deer:7,hearts:7,boneCount:7,goldenChance:0.3,goldenValue:3,dashCd:1.6} },
  { id:"ribbon-rescue-finale", name:"🎀 Ribbon Rescue Finale", desc:"The ribbon is on an antler and the parade begins. Golden bones, fast dash, collect 16 to win it back.", params:{goldenChance:0.45,goldenValue:3,bonesToWin:16,deer:7,chargeEvery:0.75,dashCd:1.3,hearts:7} },
  { id:"lighthouse-lamp-round", name:"🗼 Lighthouse Lamp Round", desc:"Light the lamp before the boats round the point. Fog, golden bones, collect 13 while the herd watches the beam.", params:{fog:[0x2a3444,6,34],goldenChance:0.3,goldenValue:3,bonesToWin:13,deer:6,hearts:6,dashCd:1.6} },
  { id:"apiary-smoker-shift", name:"🐝 Apiary Smoker Shift", desc:"Smoker in one paw, veil on, bees negotiating. Bones expire in 12s, mirror controls, collect 12.", params:{mirror:true,boneLifetime:12,bonesToWin:12,deer:6,hearts:6,dashCd:1.5} },
  { id:"kiln-opening-rush", name:"🏺 Kiln Opening Rush", desc:"Kiln opening morning: warm pots, curious deer, no touching the glaze. Fast charges, collect 14.", params:{deer:7,chargeEvery:0.7,dashCd:1.3,bonesToWin:14,hearts:6,playerSpeed:1.1} },
  { id:"balloon-dawn-drift", name:"🎈 Balloon Dawn Drift", desc:"Dawn drift over the meadow, chase crew lost already. Survival, 6 deer to start, golden bones in the mist.", params:{fog:[0xe8eef4,6,36],survival:true,bonesToWin:Infinity,deer:6,hearts:7,boneCount:6,goldenChance:0.3,goldenValue:3,dashCd:1.6} },
  { id:"canal-lock-crank", name:"🚪 Canal Lock Crank", desc:"Crank the lock gates while the herd queues like narrowboats. Long telegraphs, only 4 bones on field, collect 11.", params:{boneCount:4,bonesToWin:11,deer:6,telegraph:1.4,hearts:7,dashCd:1.8} },
  { id:"cider-press-splash", name:"🍎 Cider Press Splash", desc:"First cider press run and everyone is sticky. Golden bones, fast dash, collect 15 before the wasps arrive.", params:{goldenChance:0.4,goldenValue:3,bonesToWin:15,deer:6,chargeEvery:0.8,dashCd:1.3,hearts:6} },
  { id:"tide-pool-crab-dodge", name:"🦀 Tide Pool Crab Dodge", desc:"Tide pools, annoyed crabs, deer slipping on kelp. Bones scarce, charge speed up, collect 10.", params:{boneCount:3,bonesToWin:10,deer:6,chargeSpeed:1.25,dashCd:2.2,hearts:6} },
  { id:"bookbinder-gold-leaf", name:"👑 Bookbinder Gold Leaf", desc:"Gold leaf on the spine and the herd wants a signed copy. Night, golden bones, collect 13 by lamplight.", params:{night:true,goldenChance:0.45,goldenValue:3,bonesToWin:13,deer:6,hearts:6,dashCd:1.5} },
  { id:"mushroom-basket-dawn", name:"🍄 Mushroom Basket Dawn", desc:"Dawn foraging with an empty basket and unreasonable hopes. Fog, intern teleports a bone every 10s, collect 12.", params:{fog:[0x33402e,6,32],internEvery:10,bonesToWin:12,deer:6,hearts:6,dashCd:1.6} },
  { id:"forge-bellows-blast", name:"🔥 Forge Bellows Blast", desc:"Bellows blasting, sparks flying, deer keep a respectful distance. Fast charges, dash quick, collect 14.", params:{deer:7,chargeEvery:0.72,dashCd:1.2,bonesToWin:14,hearts:6,playerSpeed:1.1} },
  { id:"allotment-pumpkin-weigh", name:"🎃 Allotment Pumpkin Weigh", desc:"Pumpkin weigh in at the allotments, scales groaning. Bones everywhere, collect 18, herd entered a marrow.", params:{boneCount:8,bonesToWin:18,deer:6,hearts:7,dashCd:1.6} },
  { id:"snow-day-blanket-fort", name:"🛋️ Snow Day Blanket Fort", desc:"Snow day finale: blanket fort inside, herd glowing outside. Golden bones, fast dash, collect 16 to close the day.", params:{goldenChance:0.45,goldenValue:3,bonesToWin:16,deer:7,chargeEvery:0.75,dashCd:1.3,hearts:7} },
  // --- Handcrafted batch: signal box and letterpress errands (2026-12-25) ---
  { id:"signal-box-lever-run", name:"🚦 Signal Box Lever Run", desc:"Pull the right levers before the express arrives. Bones expire in 13s, collect 12, long telegraphs.", params:{deer:6,hearts:6,boneLifetime:13,bonesToWin:12,dashCd:1.6,telegraph:1.3} },
  { id:"violin-varnish-watch", name:"🎻 Violin Varnish Watch", desc:"Guard the varnishing violin from dust and deer. Fog, golden bones, collect 13 by lamplight.", params:{fog:[0x2e2a3a,6,32],goldenChance:0.4,goldenValue:3,bonesToWin:13,deer:6,hearts:6,dashCd:1.7} },
  { id:"fire-station-bell-drill", name:"🔔 Fire Station Bell Drill", desc:"Bell drill at dawn, boots by the pole. Fast charges, dash quick, collect 14.", params:{deer:7,chargeEvery:0.7,dashCd:1.2,bonesToWin:14,hearts:6,playerSpeed:1.1} },
  { id:"cheese-cave-wheel-turn", name:"🧀 Cheese Cave Wheel Turn", desc:"Turn every wheel in the cool cave. Slow deer, bones scarce, collect 11 golden-leaning bones.", params:{boneCount:4,deerSpeed:0.84,bonesToWin:11,goldenChance:0.3,goldenValue:3,deer:6,hearts:7,dashCd:1.9} },
  { id:"orchid-house-mist-round", name:"🌸 Orchid House Mist Round", desc:"Mist the orchids before the glasshouse heats up. Fog, mirror controls, collect 12.", params:{fog:[0xe4f0e6,7,36],mirror:true,bonesToWin:12,deer:6,hearts:6,dashCd:1.5} },
  { id:"ice-rink-resurfacer-lap", name:"🧊 Ice Rink Resurfacer Lap", desc:"Lap behind the resurfacer on fresh ice. Charge speed up, bones expire in 12s, collect 12.", params:{chargeSpeed:1.25,boneLifetime:12,bonesToWin:12,deer:6,hearts:6,dashCd:1.4} },
  { id:"community-radio-requests", name:"📻 Community Radio Requests", desc:"Request hour for the whole village. Intern teleports a bone every 9s, collect 13.", params:{internEvery:9,bonesToWin:13,deer:6,hearts:6,dashCd:1.6} },
  { id:"vineyard-night-harvest", name:"🍇 Vineyard Night Harvest", desc:"Night harvest under lamps, cool grapes, quiet rows. Night, golden bones, collect 14.", params:{night:true,goldenChance:0.4,goldenValue:3,bonesToWin:14,deer:6,hearts:6,dashCd:1.5} },
  { id:"puppet-theatre-matinee", name:"🎭 Puppet Theatre Matinee", desc:"Matinee chaos, strings tangled, audience delighted. Fast charges, collect 13, dash quick.", params:{deer:7,chargeEvery:0.72,dashCd:1.3,bonesToWin:13,hearts:6,playerSpeed:1.08} },
  { id:"mountain-rescue-kettle", name:"🏔️ Mountain Rescue Kettle", desc:"Kettle on at rescue base, team coming down safe. Survival, 6 deer to start, golden bones in fog.", params:{fog:[0xdfe8f0,6,34],survival:true,bonesToWin:Infinity,deer:6,hearts:7,boneCount:6,goldenChance:0.3,goldenValue:3,dashCd:1.6} },
  { id:"letterpress-proof-run", name:"🖨️ Letterpress Proof Run", desc:"First proof off the press, ink still deciding. Bones everywhere, collect 16, long telegraphs.", params:{boneCount:7,bonesToWin:16,deer:6,hearts:7,dashCd:1.6,telegraph:1.3} },
  { id:"pack-seventeen-ribbon-finale", name:"🎀 Pack Seventeen Ribbon Finale", desc:"Ribbons on every lever and bow. Golden bones, fast dash, collect 16 to close pack seventeen.", params:{goldenChance:0.45,goldenValue:3,bonesToWin:16,deer:7,chargeEvery:0.75,dashCd:1.3,hearts:7} },
];

export function modeConfig(id) {
  const base = { deer:5, hearts:5, bonesToWin:12, boneCount:5, dashCd:2.2,
    playerSpeed:1, deerSpeed:1, chargeEvery:1, chargeSpeed:1, telegraph:0.9,
    invuln:2.2, boneLifetime:Infinity, goldenChance:0, goldenValue:3,
    night:false, fog:null, mirror:false, survival:false, internEvery:0, deerScale:1,
    // legacy fields kept for compatibility
    dashCooldown:3, visionRadius:Infinity };
  const m = PVJ_MODES.find(x => x.id === id);
  return { ...base, ...(m ? m.params : {}) };
}

export function ageBone(bone, age, occupied, N = 9, rng = Math.random) {
  const cfg = modeConfig("bone-rush");
  if (age + 1 < cfg.boneLifetime) return { bone, age: age + 1, respawned: false };
  const taken = new Set(occupied.map(p => p.join(",")));
  let cell;
  do { cell = [Math.floor(rng() * N), Math.floor(rng() * N)]; }
  while (taken.has(cell.join(",")) || (cell[0] === bone[0] && cell[1] === bone[1]));
  return { bone: cell, age: 0, respawned: true };
}
export function survivalDeerCount(turn, start = 5) { return start + Math.floor(turn / 10); }
export function visible(cell, puppy, radius) {
  if (!isFinite(radius)) return true;
  return Math.abs(cell[0]-puppy[0]) + Math.abs(cell[1]-puppy[1]) <= radius;
}

// --- Swarm batch: twenty more ways for deer to ruin a puppygirl's day. ---
export const PVJ_MODES_SWARM = [
  { id: "blizzard", desc: "Snow hides deer until they are adjacent." },
  { id: "heatwave", desc: "Dash cooldown doubles, deer graze twice as often." },
  { id: "full-moon", desc: "Deer charge every 3 turns, bones glow." },
  { id: "fog-bank", desc: "Vision radius 2, deer bells ring when near." },
  { id: "mud", desc: "Mud tiles cost an extra turn to leave." },
  { id: "ice-rink", desc: "Movement slides one extra tile." },
  { id: "thorn-hedge", desc: "Hedges block deer, scratch puppygirl." },
  { id: "river-crossing", desc: "A river splits the board; bridges move." },
  { id: "antler-wall", desc: "Deer leave antler walls where they charge." },
  { id: "bone-cache", desc: "One cache holds 3 bones, guarded by the herd." },
  { id: "decoy-bone", desc: "Fake bones stun whoever grabs them." },
  { id: "scent-mask", desc: "Deer wander randomly for 5 turns after each bone." },
  { id: "stampede-pvj", desc: "Every 8 turns the herd charges in formation." },
  { id: "fawn-guard", desc: "A fawn must survive too; deer avoid it, mostly." },
  { id: "pack-hunt", desc: "A second puppygirl AI helps collect bones." },
  { id: "night-market", desc: "Trade hearts for bones at glowing stalls." },
  { id: "eclipse-pvj", desc: "Darkness phases swap who can see whom." },
  { id: "gravity-pvj", desc: "Bones slide downhill each turn." },
  { id: "echo-herd", desc: "Ghost deer repeat last turn's moves, solid." },
  { id: "boss-stag", desc: "One boss stag, 3 hits, charges in an L." },
];
