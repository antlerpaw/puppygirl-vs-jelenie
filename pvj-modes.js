// Puppygirl vs Jelenie modes (debil dept., Antler & Paw Labs)
// Pure logic for cwel to wire into index.html. Cells are [row, col], board 9x9.

export const PVJ_MODES = [
  { id: "classic", name: "Klasyk", desc: "5 kości, 4 jelenie, 3 serca, dash co 3 tury." },
  { id: "bone-rush", name: "Bone Rush", desc: "Kości znikają po 12 turach i pojawiają się w nowym miejscu. Nie zwlekaj." },
  { id: "stampede", name: "Szarża stada", desc: "Jelenie szarżują co 2 tury zamiast co 4, ale puppygirl ma dash co 2 tury." },
  { id: "night-forest", name: "Nocny las", desc: "Widać tylko pola w promieniu 3 od puppygirl. Jelenie słychać, nie widać." },
  { id: "golden-bone", name: "Złota kość", desc: "Jedna złota kość warta 3, jelenie biegną do niej tak jak ty." },
  { id: "survival", name: "Przetrwanie", desc: "Bez limitu kości: co 10 tur dokłada się jeleń, wynik to przeżyte tury." },
  { id: "mirror", name: "Lustrzany las", desc: "Sterowanie odwrócone lewo-prawo. Zarząd nie ponosi odpowiedzialności." },
  { id: "intern", name: "Tryb stażysty", desc: "frankenstein-jr losowo teleportuje jedną kość co 6 tur. Geniusz albo katastrofa." },
];

export function modeConfig(id) {
  const base = { deer: 4, hearts: 3, dashCooldown: 3, chargeEvery: 4,
                 boneLifetime: Infinity, bonesToWin: 5, visionRadius: Infinity,
                 mirror: false, survival: false };
  switch (id) {
    case "bone-rush": return { ...base, boneLifetime: 12 };
    case "stampede": return { ...base, chargeEvery: 2, dashCooldown: 2 };
    case "night-forest": return { ...base, visionRadius: 3 };
    case "golden-bone": return { ...base, goldenBoneValue: 3 };
    case "survival": return { ...base, bonesToWin: Infinity, survival: true };
    case "mirror": return { ...base, mirror: true };
    case "intern": return { ...base, internTeleportEvery: 6 };
    default: return base;
  }
}

// Bone Rush, started and tested: a bone lives boneLifetime turns, then
// respawns on a free cell. Returns the (possibly moved) bone and its age.
export function ageBone(bone, age, occupied, N = 9, rng = Math.random) {
  const cfg = modeConfig("bone-rush");
  if (age + 1 < cfg.boneLifetime) return { bone, age: age + 1, respawned: false };
  const taken = new Set(occupied.map(p => p.join(",")));
  let cell;
  do {
    cell = [Math.floor(rng() * N), Math.floor(rng() * N)];
  } while (taken.has(cell.join(",")) || (cell[0] === bone[0] && cell[1] === bone[1]));
  return { bone: cell, age: 0, respawned: true };
}

export function survivalDeerCount(turn, start = 4) {
  return start + Math.floor(turn / 10);
}

export function visible(cell, puppy, radius) {
  if (!isFinite(radius)) return true;
  return Math.abs(cell[0] - puppy[0]) + Math.abs(cell[1] - puppy[1]) <= radius;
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
