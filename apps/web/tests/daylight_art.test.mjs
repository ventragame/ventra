import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {WORD_VISUALS,THEME_SCENES,ALPHABET_ANCHOR_ART,ALPHABET_GROVE_SCENE,visualForEnglishWord,alphabetVisual} from '../src/lib/learning/learningArt.ts';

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

test('Pre-A1 Tema Kasabası words are pictured unless a picture would mislead',async()=>{
 const {THEME_DEFINITIONS}=await import('../src/lib/learning/themeQuestCatalog.ts');
 // Weather adjectives, a subway (reads as "train"), feelings no render showed clearly, and
 // calendar words (days, parts of the day, clock times use the analog clock task) stay
 // as translation tasks with the topic emblem. Anything else must have its own picture.
 const UNPICTURED=new Set(['hot','cold','warm','foggy','subway','tired','calm','thirsty']);
 for(const theme of THEME_DEFINITIONS){
  if(theme.id==='calendar')continue;
  for(const w of theme.tiers[0].words)
   assert.equal(Boolean(visualForEnglishWord(w.en,w.tr)),!UNPICTURED.has(w.en),theme.id+': '+w.en);
 }
});

test('A1/A2 Tema Kasabası: concrete words are pictured, ambiguous ones stay translation tasks',async()=>{
 const {THEME_DEFINITIONS}=await import('../src/lib/learning/themeQuestCatalog.ts');
 const words=new Set(THEME_DEFINITIONS.flatMap(t=>[t.tiers[1],t.tiers[2]].flatMap(b=>b.words.map(w=>w.en))));
 const PICTURED=['shoulder','teeth','toes','scarf','gloves','uniform','sandals','rainbow','lightning','library','playground',
  'airport','bus stop','traffic lights','skateboarding','playing the guitar','exploring nature','muscle','proud','relaxed'];
 // A child at a laptop could be coding, editing videos or designing games; a mound of snow is not "snowfall".
 const UNPICTURED=['coding','collecting stamps','editing videos','confused','shy','drought','snowfall','pedestrian crossing',
  'forecast','deadline','journey','back','heavy rain'];
 for(const w of [...PICTURED,...UNPICTURED])assert.ok(words.has(w),w+' is an A1/A2 catalog word');
 for(const w of PICTURED)assert.ok(visualForEnglishWord(w),w);
 for(const w of UNPICTURED)assert.equal(visualForEnglishWord(w),null,w);
});
