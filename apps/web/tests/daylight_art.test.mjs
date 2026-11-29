import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {WORD_VISUALS,THEME_SCENES,ALPHABET_ANCHOR_ART,ALPHABET_GROVE_SCENE,visualForEnglishWord,alphabetVisual} from '../src/lib/learning/learningArt.ts';

// Harf Korusu + Tema Kasabası painted art (docs/VENTRA_DAYLIGHT_ART_V1.md).
const pub=p=>new URL('../public'+p,import.meta.url);
const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');

test('Every word, letter and scene picture exists and is a real image',()=>{
 const all=[...Object.values(WORD_VISUALS),...Object.values(THEME_SCENES),...Object.values(ALPHABET_ANCHOR_ART),ALPHABET_GROVE_SCENE];
 for(const path of new Set(all)){
  assert.ok(fs.existsSync(pub(path)),path);
  const head=fs.readFileSync(pub(path)).subarray(0,12);
  if(path.endsWith('.webp')){
   assert.equal(head.subarray(0,4).toString('latin1'),'RIFF',path);
   assert.equal(head.subarray(8,12).toString('latin1'),'WEBP',path);
   assert.ok(fs.statSync(pub(path)).size>8000,path+' is not a placeholder');
  }else assert.match(head.toString('utf8'),/<svg/,path);
 }
});

test('Painted where the picture is unambiguous; flat icons for body parts and wind',()=>{
 for(const w of ['sun','ball','egg','queen','pencil','bus','coat','happy','sad','angry','snowy','yellow','insect'])
  assert.match(WORD_VISUALS[w],/^\/assets\/learning-art\/painted\/.+\.webp$/,w);
 for(const w of ['head','hand','eye','ear','nose','mouth','foot','arm','leg','windy'])
  assert.match(WORD_VISUALS[w],/\/concepts\/.+\.svg$/,w);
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
