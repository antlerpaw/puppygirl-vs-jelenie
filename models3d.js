// Puppygirl vs Jelenie 3D models v2 (debil dept., Antler & Paw Labs)
// Drop-in replacements for puppyMesh() / deerMesh() in index.html.
// Still primitives, but with identity: brown hair, floppy ears, braids,
// bone hairclip and paw bow for cwel; body, legs, spots and branching
// antlers for the deer. No external assets, three.js only.

function mat(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
}
function ball(r, color, x, y, z, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), mat(color));
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  return m;
}
function limb(r, len, color, x, y, z, rz = 0, rx = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat(color));
  m.position.set(x, y, z);
  m.rotation.z = rz;
  m.rotation.x = rx;
  return m;
}

const SKIN = 0xffd9b8, HAIR = 0x7a4326, HAIR_D = 0x5c2f1a,
      AMBER = 0xd96c0d, WHITE = 0xffffff, PINK = 0xff9fb0,
      YELLOW = 0xf7b81e, TEAL = 0x00a6a0, DRESS = 0x4d291c;

function puppyMesh() {
  const g = new THREE.Group();
  // dress + apron + bow
  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 24), mat(DRESS));
  dress.position.y = -0.18; g.add(dress);
  g.add(ball(0.26, WHITE, 0, -0.22, 0.24, 1, 1.15, 0.55));      // apron
  for (const s of [-1, 1]) {
    g.add(ball(0.15, YELLOW, 0.16 * s, 0.16, 0.30, 1.25, 0.8, 0.5)); // bow
    g.add(ball(0.09, SKIN, 0.42 * s, -0.18, 0.05));             // hands
    g.add(limb(0.07, 0.42, DRESS, 0.36 * s, 0.02, 0.02, 0.7 * s)); // arms
  }
  g.add(ball(0.085, HAIR_D, 0, 0.16, 0.38, 1, 0.85, 0.4));      // paw emblem
  // tail
  for (let i = 0; i < 4; i++)
    g.add(ball(0.09, HAIR, 0.16 + 0.07 * i, -0.28 + 0.11 * i, -0.34));
  // head + hair
  g.add(ball(0.46, HAIR, 0, 0.62, -0.07, 1, 1.08, 0.95));       // hair back
  g.add(ball(0.40, SKIN, 0, 0.56, 0.08, 1, 1.05, 0.92));        // face
  g.add(ball(0.42, HAIR, 0, 0.88, 0.02, 1, 0.62, 0.95));        // hair top / bangs
  for (const s of [-1, 1]) {
    const ear = ball(0.20, HAIR_D, 0.44 * s, 0.92, 0, 0.95, 1.65, 0.55);
    ear.rotation.z = 0.65 * s; g.add(ear);                      // floppy puppy ear
    g.add(ball(0.075, AMBER, 0.17 * s, 0.58, 0.44, 1, 1.45, 0.4)); // eye
    g.add(ball(0.09, PINK, 0.26 * s, 0.42, 0.42, 1.2, 0.55, 0.3)); // blush
    for (let i = 0; i < 5; i++)                                  // braid
      g.add(ball(0.115, i % 2 ? HAIR_D : HAIR,
                 s * (0.40 + 0.03 * Math.sin(i * 1.7)), 0.34 - 0.17 * i, 0.26));
    g.add(limb(0.085, 0.06, TEAL, 0.40 * s, -0.40, 0.26));      // braid tie
  }
  g.add(ball(0.045, 0x8c4038, 0, 0.40, 0.47, 1.4, 0.5, 0.4));   // mouth
  // bone hairclip (two bones)
  for (const dy of [0.09, -0.05]) {
    const bar = limb(0.028, 0.30, WHITE, 0.24, 0.96 + dy, 0.42, Math.PI / 2 - 0.55);
    g.add(bar);
    for (const e of [-1, 1]) for (const o of [-0.04, 0.04])
      g.add(ball(0.045, WHITE,
                 0.24 + e * 0.13 * Math.cos(0.55) - o * Math.sin(0.55),
                 0.96 + dy + e * 0.13 * Math.sin(0.55) + o * Math.cos(0.55), 0.42));
  }
  g.scale.setScalar(0.82);
  return g;
}

function deerMesh() {
  const g = new THREE.Group();
  const BODY = 0x9a6a43, BELLY = 0xe8d8b0, ANTLER = 0xe8d8b0;
  g.add(ball(0.34, BODY, 0, 0.05, 0.05, 0.95, 0.9, 1.45));      // body
  g.add(ball(0.26, BELLY, 0, -0.10, 0.08, 0.85, 0.75, 1.3));    // belly
  for (const [x, z] of [[-0.18, -0.28], [0.18, -0.28], [-0.18, 0.38], [0.18, 0.38]]) {
    g.add(limb(0.065, 0.52, BODY, x, -0.42, z));                // leg
    g.add(ball(0.075, HAIR_D, x, -0.68, z - 0.03, 1, 0.6, 1.3)); // hoof
  }
  for (const [x, y, z] of [[-0.30, 0.16, 0.18], [0.30, 0.10, 0.30],
                           [-0.31, 0.02, -0.12], [0.31, 0.20, -0.05]])
    g.add(ball(0.055, WHITE, x, y, z, 0.4, 1, 1));              // spots
  g.add(limb(0.13, 0.42, BODY, 0, 0.34, -0.42, 0, 0.6));        // neck
  g.add(ball(0.24, BODY, 0, 0.56, -0.58, 0.9, 0.95, 1.1));      // head
  g.add(ball(0.13, BELLY, 0, 0.46, -0.80, 0.85, 0.75, 1));      // muzzle
  g.add(ball(0.05, HAIR_D, 0, 0.52, -0.92));                     // nose
  g.add(ball(0.11, WHITE, 0, 0.22, 0.55, 0.8, 1.1, 0.8));       // tail
  for (const s of [-1, 1]) {
    const ear = ball(0.11, BODY, 0.26 * s, 0.68, -0.52, 1.25, 0.55, 0.7);
    ear.rotation.z = -0.5 * s; g.add(ear);                      // ear
    g.add(ball(0.04, 0x1a0f08, 0.15 * s, 0.62, -0.76));         // eye
    // branching antler: main beam + two tines
    g.add(limb(0.028, 0.55, ANTLER, 0.20 * s, 0.95, -0.52, -0.45 * s));
    g.add(limb(0.022, 0.34, ANTLER, 0.30 * s, 1.02, -0.52, -1.0 * s));
    g.add(limb(0.022, 0.30, ANTLER, 0.16 * s, 1.08, -0.52, 0.25 * s));
  }
  g.scale.setScalar(0.78);
  return g;
}
