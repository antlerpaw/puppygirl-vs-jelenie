import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERFILE_MODES,NEW_ERA_IDS,NEW_ERA_LABEL,isNewEraMode} from '../modes-perfile.js';
import {PVJ_MODES} from '../pvj-modes.js';

test('rewritten Puppygirl modes are long separate rules files',()=>{
  assert.equal(PERFILE_MODES.length,132);
  assert.equal(new Set(PERFILE_MODES.map(m=>m.system.kind)).size,132);
  for(const m of PERFILE_MODES){
    assert.ok(PVJ_MODES.some(x=>x.id===m.id),m.id);
    assert.ok(m.rules.objective.length>40&&m.rules.win.length>40&&m.rules.lose.length>40&&m.rules.special.length>120,m.id);
    const src=fs.readFileSync(new URL('../modes/'+m.id+'.js',import.meta.url),'utf8');
    assert.ok(src.length>1400,m.id+' long file');
    assert.ok(!src.includes('\u2014'),'no em dash');
  }
});

test('new era category is exactly the rewritten modes, old stay in browse all',()=>{
  assert.equal(NEW_ERA_LABEL,'New era handcrafted');
  assert.deepEqual(NEW_ERA_IDS,PERFILE_MODES.map(m=>m.id));
  assert.ok(NEW_ERA_IDS.every(id=>isNewEraMode(id)));
  assert.ok(isNewEraMode('classic'));
  assert.ok(isNewEraMode('tiny-herd'));
  assert.ok(isNewEraMode('mountain-hut-soup'));
  assert.ok(!isNewEraMode('fire-station-bell-drill'));
  assert.equal(PVJ_MODES.length,406);
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(html.includes('value="all"'));
  assert.ok(html.includes('buildNewEraProps'));
  for(const m of PERFILE_MODES) assert.ok(html.includes("kind==='"+m.system.kind+"'"),m.system.kind);
  const propsSection=html.slice(html.indexOf('function buildNewEraProps'),html.indexOf('buildNewEraProps();'));
  for(const m of PERFILE_MODES) assert.ok(propsSection.includes("kind==='"+m.system.kind+"'"),'props for '+m.system.kind);
});
