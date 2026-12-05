import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {WORD_VISUALS,THEME_SCENES,CLOCK_TIMES,SENSE_VISUALS,ALPHABET_ANCHOR_ART,ALPHABET_GROVE_SCENE,visualForEnglishWord,alphabetVisual} from '../src/lib/learning/learningArt.ts';

// Harf Korusu + Tema Kasabası painted art (docs/VENTRA_DAYLIGHT_ART_V1.md).
const pub=p=>new URL('../public'+p,import.meta.url);
const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');

test('Every word, letter and scene picture exists and is a real painted WebP',()=>{
 const all=[...Object.values(WORD_VISUALS),...Object.values(THEME_SCENES),...Object.values(ALPHABET_ANCHOR_ART),ALPHABET_GROVE_SCENE];
 for(const path of new Set(all)){
  assert.ok(path.endsWith('.webp'),path+' is painted art, not a flat icon');
  assert.ok(fs.existsSync(pub(path)),path);
  const head=fs.readFileSync(pub(path)).subarray(0,12);
  assert.equal(head.subarray(0,4).toString('latin1'),'RIFF',path);
  assert.equal(head.subarray(8,12).toString('latin1'),'WEBP',path);
  assert.ok(fs.statSync(pub(path)).size>8000,path+' is not a placeholder');
 }
 assert.equal(fs.existsSync(pub('/assets/learning-art/concepts')),false,'retired flat icons stay deleted');
});

test('Every word has its own picture: body parts spotlighted on one child, windy is not a cloud',()=>{
 for(const w of ['sun','ball','egg','queen','pencil','bus','coat','happy','sad','angry','snowy','yellow','insect',
  'head','hand','eye','ear','nose','mouth','foot','arm','leg','windy'])
  assert.equal(WORD_VISUALS[w],'/assets/learning-art/painted/'+w+'.webp',w);
 // Only true synonyms share a picture: sunny is the sun, running is run.
 const ALIASES={sunny:'sun',running:'run'};
 for(const [alias,base] of Object.entries(ALIASES))assert.equal(WORD_VISUALS[alias],WORD_VISUALS[base],alias);
 const pictures=Object.entries(WORD_VISUALS).filter(([w])=>!(w in ALIASES)).map(([,p])=>p);
 assert.equal(new Set(pictures).size,pictures.length,'no two words share a picture');
 assert.notEqual(WORD_VISUALS.windy,WORD_VISUALS.cloudy);
 for(const w of ['cat','dog','fish','lion','rabbit','zebra','fox','octopus'])
  assert.equal(WORD_VISUALS[w],'/assets/animals/painted/'+w+'.webp',w+' reuses the reviewed meadow animal');
 for(const scene of Object.values(THEME_SCENES))assert.match(scene,/\/painted\/themes\/[a-z]+\.webp$/);
 // Letter anchors picture their exact word; homographs stay unpictured.
 assert.equal(alphabetVisual('y'),WORD_VISUALS.yellow);
 assert.equal(alphabetVisual('x'),WORD_VISUALS.fox);
 assert.equal(visualForEnglishWord('top','üst'),null);
 assert.equal(visualForEnglishWord('top','topaç'),WORD_VISUALS.top);
 assert.equal(visualForEnglishWord('Sunny'),WORD_VISUALS.sun);
});

test('Daylight pages use the light frame and float cut-outs on a lit card',()=>{
 for(const file of ['components/learning/alphabet/AlphabetGroveAdventure.tsx','components/learning/themes/ThemeTownAdventure.tsx']){
  const code=src(file);
  assert.match(code,/<GameTopBar island="garden" tone="day" gameExit/,file);
  assert.match(code,/<GameResult island="garden" tone="day"/,file);
 }
 assert.match(src('components/learning/alphabet/AlphabetGroveAdventure.tsx'),/src=\{ALPHABET_GROVE_SCENE\}/);
 assert.ok(src('components/learning/island/island-palette.css').includes(':is(.ih-root,.gf-theme)[data-tone="day"]{'));
 assert.match(src('components/learning/alphabet/alphabet-art-v2.css'),/\.ag-illustrated-word\[src\$="\.webp"\][^{]*\{object-fit:contain/);
 assert.match(src('components/learning/themes/theme-art-v2.css'),/\.tt-word-illustration\[src\$="\.webp"\]\{object-fit:contain/);
});

test('Opening a lesson from a scrolled card list starts the lesson at its top',()=>{
 for(const file of ['components/learning/alphabet/AlphabetGroveAdventure.tsx','components/learning/themes/ThemeTownAdventure.tsx'])
  assert.match(src(file),/useEffect\(\(\)=>\{dialogRef\.current\?\.scrollTo\(\{top:0\}\);\},\[phase\]\);/,file);
});

test('Every Tema Kasabası word is pictured unless a picture would mislead',async()=>{
 const {THEME_DEFINITIONS}=await import('../src/lib/learning/themeQuestCatalog.ts');
 // Skin covers the whole body (every render showed a sun-cream bottle instead).
 const UNPICTURED=new Set(['skin']);
 const missing=[];
 for(const theme of THEME_DEFINITIONS)for(const tier of theme.tiers)for(const w of tier.words){
  const pictured=Boolean(visualForEnglishWord(w.en,w.tr));
  assert.equal(pictured,!UNPICTURED.has(w.en),theme.id+': '+w.en);
  if(!pictured)missing.push(w.en);
 }
 assert.deepEqual(missing.sort(),[...UNPICTURED].sort());
});

test('Time words: the painted clock shows the catalog time, days and months are ringed on a calendar',async()=>{
 const {THEME_DEFINITIONS}=await import('../src/lib/learning/themeQuestCatalog.ts');
 const calendar=THEME_DEFINITIONS.find(t=>t.id==='calendar');
 const clocks=calendar.tiers.flatMap(t=>t.words).filter(w=>w.clockMinutes!==undefined);
 assert.deepEqual(Object.fromEntries(clocks.map(w=>[w.en,w.clockMinutes])),{...CLOCK_TIMES},'one painted clock per catalog time');
 for(const w of clocks)assert.match(visualForEnglishWord(w.en,w.tr),/\/painted\/clock-[a-z-]+\.webp$/,w.en);
 for(const d of ['Monday','Sunday'])assert.match(visualForEnglishWord(d),/\/painted\/day-[a-z]+\.webp$/);
 for(const m of ['January','May','December'])assert.match(visualForEnglishWord(m),/\/painted\/month-[a-z]+\.webp$/);
 // "May" is pictured as month 5, never with a Turkish label ("May" would spell the answer).
 assert.notEqual(visualForEnglishWord('May'),visualForEnglishWord('June'));
});

test('One spelling, two meanings: a school timetable is not a train timetable',()=>{
 const school=visualForEnglishWord('timetable','ders programı'),train=visualForEnglishWord('timetable','sefer tarifesi');
 assert.ok(school&&train);assert.notEqual(school,train);
 assert.equal(visualForEnglishWord('timetable'),null,'no meaning, no picture');
 for(const senses of Object.values(SENSE_VISUALS))for(const path of Object.values(senses)){
  assert.ok(fs.existsSync(pub(path)),path);assert.ok(fs.statSync(pub(path)).size>8000,path);
 }
});
