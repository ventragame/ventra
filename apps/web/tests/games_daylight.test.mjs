import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Kids home V2 daylight in the games (docs/VENTRA_GAME_FRAME_V1.md, 2026-12-06).
const read=f=>fs.readFileSync(new URL('../src/components/learning/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
const L=hex=>{const n=parseInt(hex.slice(1,7),16),c=[n>>16,(n>>8)&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});
 return .2126*c[0]+.7152*c[1]+.0722*c[2];};

test('Every island palette is daylight: light island tint, cream cards, dark readable ink',()=>{
 const palette=read('island/island-palette.css');
 for(const id of ['sentence','harbor','writing','academy','garden','story']){
  const block=palette.match(new RegExp(':is\\(\\.ih-root,\\.gf-theme\\)\\[data-island="'+id+'"\\]\\{([^}]*)\\}'))[1];
  const v=name=>block.match(new RegExp('--ih-'+name+':(#[0-9a-f]{6})'))[1];
  assert.ok(L(v('bg1'))>.5&&L(v('bg2'))>.5,id+' background is light');
  assert.ok(L(v('ink'))<.08,id+' ink is dark');
  const contrast=(Math.max(L(v('card')),L(v('accent')))+.05)/(Math.min(L(v('card')),L(v('accent')))+.05);
  assert.ok(contrast>=4.5,id+' accent reads as text on cream ('+contrast.toFixed(2)+')');
 }
});

test('The frame is one daylight family: cream bar, gold primary, cream result, no per-island dark overrides',()=>{
 const css=read('game/game-frame.css');
 assert.match(css,/\.gf-btn--primary\{color:#5b3300;[^}]*background:linear-gradient\(180deg,#ffd968,#ffbd2e\)/);
 assert.match(css,/\.gf-result\{[^}]*background:linear-gradient\(180deg,#fffdf8,/);
 assert.doesNotMatch(css,/data-island="story"|data-tone="day"/,'day is the default, not a special case');
 for(const file of ['academy/AcademyAdventure.tsx','activities/AnimalMeadowAdventure.tsx','harbor/HarborSpeechAdventure.tsx',
  'sentence/LanternFestivalAdventure.tsx','writing/WritingWorkshopAdventure.tsx'])
  assert.doesNotMatch(read(file),/<GameFinale tone="dark"/,file);
});

test('Each game loads its daylight colour layer; the garden layer outranks layered rules by `body`',()=>{
 const pairs={'sentence/SentencePlazaAdventure.tsx':'sentence-plaza-day.css','sentence/MovementMagicAdventure.tsx':'movement-magic-day.css',
  'sentence/WishFestivalAdventure.tsx':'wish-festival-day.css','sentence/LanternFestivalAdventure.tsx':'lantern-festival-day.css'};
 for(const [file,layer] of Object.entries(pairs)){
  const imports=[...read(file).matchAll(/^import '\.\/([^']+\.css)';/gm)].map(m=>m[1]);
  assert.equal(imports.at(-1),layer,file+' loads its daylight layer last');
 }
 for(const game of ['AnimalMeadow','ColorGrove','NumberValley','FoodMarket','FamilyVillage','Temple'])
  assert.match(read('activities/'+game+'Adventure.tsx'),/^import '\.\/garden-games-day\.css';$/m,game);
 const garden=read('activities/garden-games-day.css');
 for(const rule of garden.split('}').map(r=>r.trim()).filter(r=>r&&!r.startsWith('/*')))
  assert.ok(rule.replace(/\/\*[^]*?\*\//g,'').trim().startsWith('body '),'garden rule without body prefix: '+rule.slice(0,60));
 assert.match(read('sentence/sentence-plaza-day.css'),/^\.sp-overlay\.sp-v2\{/m);
});

test('Game roots and panels no longer paint dark backgrounds',()=>{
 assert.match(read('harbor/harbor-speech.css'),/\.harbor-root\{[^}]*background:#d8f6f2;color:#0f3b56/);
 assert.match(read('harbor/harbor-premium-scene.css'),/\.harbor-main\{background:radial-gradient\(circle at 12% 4%,#ffffffc0/);
 assert.match(read('writing/writing-workshop.css'),/color:#3b2648;background:#fff2e2;/);
 assert.match(read('academy/academy-adventure.css'),/\.academy-root\{[^}]*linear-gradient\(168deg,#d5e1ff,#e8e1ff 55%,#fff0d6\);color:#1d2a5a/);
 const guide=read('FirstPlayGuide.tsx');
 assert.doesNotMatch(guide,/bg-\[#061927\]|bg-slate-950|from-\[#225e82\]|bg-\[#0c2c45\]/,'first-play guide is daylight');
 assert.match(read('tutorial-replay.css'),/background:linear-gradient\(180deg,#fffaf0,#fff0c4\)/);
 assert.match(read('word-garden-quiet.css'),/\.wg-game-help-body\{[^}]*background:rgba\(255,253,246,\.97\)/);
});

test('Result card celebrates: rays behind the art, readable empty stars, white secondary chips, calm for reduced motion',()=>{
 const frame=read('game/GameFrame.tsx');
 assert.match(frame,/<span className="gf-result-confetti" aria-hidden="true">/);
 assert.match(frame,/<span className="gf-result-rays" aria-hidden="true"\/>/);
 const css=read('game/game-frame.css');
 // An unearned star must be visible on cream (it used to blend in, so 1 of 3 looked like a lone star).
 assert.match(css,/\.gf-star\{[^}]*-webkit-text-stroke:2px #e8c66e/);
 assert.match(css,/\.gf-result \.gf-stars\{[^}]*border-radius:999px;background:linear-gradient\(180deg,#fff8e1,#ffefc2\)/);
 assert.match(css,/\.gf-result \.gf-btn--secondary,\.gf-result \.gf-btn--tool\{color:var\(--ih-ink\);background:#fff/);
 assert.match(css,/\.gf-step-mark,\.gf-result-rays\{animation:none!important\}/);
 assert.match(css,/\.gf-result-confetti\{display:none\}/);
 assert.match(read('activities/animal-meadow-premium.css'),/\.am-shell \.am-done-best\{[^}]*color:#1b7d63\}/);
});

test('Garden result cards: dark readable stats and recap headings, the card is the one hero, honest art',()=>{
 // Stats and "Bu görevin kelimeleri" lines sit on the cream card: never the old light-on-dark inks.
 const family=read('activities/family-village-premium.css'),valley=read('activities/number-valley-premium.css');
 assert.match(family,/\.fv7-win-stats\{[^}]*color:#2d6555/);
 assert.match(family,/\.fv7-recap-title\{[^}]*color:#5b7f6c/);
 assert.match(valley,/\.nv5-finale-stats\{[^}]*color:#2d6555;text-shadow:none/);
 assert.match(valley,/\.nv5-recap-title\{[^}]*color:#5b7f6c/);
 // The trophy sits in the middle of the portal, not in a corner.
 assert.match(valley,/\.nv5-finale-medal\{position:absolute;left:50%;top:50%/);
 // The painted mastheads carry mock-up buttons and counters: never behind the fox.
 assert.doesNotMatch(family,/fv3-celebrate \.gf-result-art\{[^}]*masthead/);
 // While the card is open the scene strip above it steps aside.
 const garden=read('activities/garden-games-day.css');
 for(const pair of ['\\.fm-scenery:has\\(\\+ \\.fm-workshop \\.gf-result\\)','\\.fv-scene:has\\(\\+ \\.fv-panel \\.gf-result\\)',
  '\\.tp-scenery:has\\(\\+ \\.tp-workbench \\.gf-result\\)'])assert.match(garden,new RegExp(pair));
 assert.doesNotMatch(read('activities/NumberValleyAdventure.tsx'),/bg-rose-950|text-amber-100/,'error notes are daylight too');
});
