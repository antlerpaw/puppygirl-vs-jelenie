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
