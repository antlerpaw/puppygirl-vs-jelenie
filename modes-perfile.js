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
export const PERFILE_MODES=[M0,M1,M2,M3,M4,M5,M6,M7,M8,M9,M10,M11];
export const PERFILE_BY_ID=Object.fromEntries(PERFILE_MODES.map(m=>[m.id,m]));
export const NEW_ERA_LABEL='New era handcrafted';
export const NEW_ERA_IDS=PERFILE_MODES.map(m=>m.id);
export const NEW_ERA_SET=new Set(NEW_ERA_IDS);
export const isNewEraMode=id=>NEW_ERA_SET.has(id);
