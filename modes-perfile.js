// New era handcrafted loader for Puppygirl vs Jelenie (2026-12-26).
// Each rewritten mode lives in its own long file under modes/, almost a
// separate game, exactly like Snake. Old modes stay visible under
// Browse all modes and are never hidden or removed while migration runs.
import M0 from './modes/pong-paddle-meadow.js';
import M1 from './modes/maze-ghost-antlers.js';
import M2 from './modes/falling-blocks-barn.js';
import M3 from './modes/chess-knight-pasture.js';
import M4 from './modes/dice-race-track.js';
import M5 from './modes/rhythm-circles-clearing.js';
import M6 from './modes/taiko-drum-grove.js';
import M7 from './modes/breakout-brick-hedge.js';
import M8 from './modes/sokoban-crate-stable.js';
import M9 from './modes/minesweeper-mushroom-field.js';
import M10 from './modes/pinball-bumper-woods.js';
import M11 from './modes/tower-defense-lane.js';
import M12 from './modes/classic.js';
import M13 from './modes/bone-rush.js';
import M14 from './modes/stampede.js';
import M15 from './modes/night-forest.js';
import M16 from './modes/golden-bone.js';
import M17 from './modes/survival.js';
import M18 from './modes/mirror.js';
import M19 from './modes/intern.js';
import M20 from './modes/blizzard.js';
import M21 from './modes/heatwave.js';
import M22 from './modes/zen-meadow.js';
import M23 from './modes/hardcore.js';
import M24 from './modes/tiny-herd.js';
import M25 from './modes/mega-herd.js';
import M26 from './modes/bone-feast.js';
import M27 from './modes/one-heart.js';
import M28 from './modes/dash-dancer.js';
import M29 from './modes/slow-mo.js';
import M30 from './modes/turbo.js';
import M31 from './modes/foggy-dawn.js';
import M32 from './modes/golden-rush.js';
import M33 from './modes/mirror-stampede.js';
import M34 from './modes/intern-chaos.js';
import M35 from './modes/boss-deer.js';
export const PERFILE_MODES=[M0,M1,M2,M3,M4,M5,M6,M7,M8,M9,M10,M11,M12,M13,M14,M15,M16,M17,M18,M19,M20,M21,M22,M23,M24,M25,M26,M27,M28,M29,M30,M31,M32,M33,M34,M35];
export const PERFILE_BY_ID=Object.fromEntries(PERFILE_MODES.map(m=>[m.id,m]));
export const NEW_ERA_LABEL='New era handcrafted';
export const NEW_ERA_IDS=PERFILE_MODES.map(m=>m.id);
export const NEW_ERA_SET=new Set(NEW_ERA_IDS);
export const isNewEraMode=id=>NEW_ERA_SET.has(id);
