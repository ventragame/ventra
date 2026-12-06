import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {islandLook,islandPercent,islandHomeStates,nextStepFrom,playLabel,englishGreeting} from '../src/lib/home/kidsHomeModel.ts';
import {loadJourneySnapshot,buildJourneyViewModel} from '../src/lib/learning/englishCourseJourney.ts';
import {MemoryProgressRepository} from '../src/lib/progress/MemoryProgressRepository.ts';

// Kids home V2 (docs/VENTRA_KIDS_HOME_V2.md).
const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');

test('An island sleeps until it is played; a failed read is never drawn as sleeping or zero',()=>{
 assert.equal(islandLook(null,false),'unknown');
 assert.equal(islandLook(null,true),'unknown','no read, no beacon look either');
 assert.equal(islandLook({completed:0,total:5},false),'sleeping');
 assert.equal(islandLook({completed:0,total:5},true),'awake','the next island is awake even before its first game');
 assert.equal(islandLook({completed:2,total:5},false),'awake');
 assert.equal(islandLook({completed:5,total:5},false),'complete');
 assert.equal(islandLook({completed:0,total:0},false),'unknown');
 // Cümle Meydanı: every open game done, four regions still locked: no medal, no "Tamamlandı".
 assert.equal(islandLook({completed:6,total:6,upcoming:true},false),'awake');
 assert.equal(islandLook({completed:3,total:6,upcoming:true},false),'awake');
 assert.equal(islandPercent(null),null);
 assert.equal(islandPercent({completed:1,total:73}),1);
 assert.equal(islandPercent({completed:1,total:400}),1,'a started island never rounds down to 0 %');
 assert.equal(islandPercent({completed:399,total:400}),99,'an unfinished island never rounds up to 100 %');
 assert.equal(islandPercent({completed:6,total:6}),100);
 const states=islandHomeStates({word_garden:{completed:0,total:73},story_castle:null,listening_forest:{completed:18,total:18},
  speaking_harbor:{completed:0,total:5},sentence_workshop:{completed:1,total:5},language_academy:null},'word_garden');
 assert.equal(states.length,6);
 assert.deepEqual(Object.fromEntries(states.map(s=>[s.id,s.look])),{word_garden:'awake',story_castle:'unknown',
  listening_forest:'complete',speaking_harbor:'sleeping',sentence_workshop:'awake',language_academy:'unknown'});
 assert.equal(states.filter(s=>s.isNext).length,1);
 assert.equal(states.find(s=>s.id==='story_castle').percent,null);
});

test('"Oyna" is the course journey\'s own recommendation, never a guess',async()=>{
 assert.equal(nextStepFrom({status:'loading'}),null);
 assert.equal(nextStepFrom({status:'error'}),null);
 const repo=new MemoryProgressRepository();
 const child=await repo.createProfile({nickname:'Ada',avatarId:'avatar_owl',gradeLevel:2,englishLevel:'Pre-A1'});
 const model=buildJourneyViewModel(await loadJourneySnapshot(repo,child.id,'Pre-A1',2));
 const next=nextStepFrom({status:'ready',model});
 assert.equal(next.surfaceId,model.primary.surfaceId);
 assert.equal(next.surfaceId,'garden.alphabet');
 assert.equal(next.islandId,'word_garden');
 assert.equal(next.label,'Harf Korusu');
 assert.equal(next.kind,'start');
 assert.equal(playLabel(next.kind),'Oyna');
 assert.equal(playLabel('continue'),'Devam et');
 assert.equal(playLabel('review'),'Tekrar oyna');
 // "Cümle Meydanı / Uyanan Meydan" shows the game's own name.
 const plaza=model.cards.find(c=>c.surfaceId==='plaza.sentences');
 const fake={...model,primary:{surfaceId:'plaza.sentences',reason:'x',kind:'start'}};
 assert.equal(nextStepFrom({status:'ready',model:fake}).label,'Uyanan Meydan');
 // A locked game (colours before animals) is never offered.
 const locked={...model,primary:{surfaceId:'garden.colors',reason:'x',kind:'start'}};
 assert.equal(model.cards.find(c=>c.surfaceId==='garden.colors').accessible,false);
 assert.equal(nextStepFrom({status:'ready',model:locked}),null);
 assert.ok(plaza);
});

test('The avatar greets in English by time of day, with its Turkish meaning',()=>{
 assert.deepEqual(englishGreeting('Deniz',8),{en:"Good morning, Deniz! Let's play!",tr:'Günaydın Deniz! Hadi oynayalım!'});
 assert.equal(englishGreeting('Deniz',14).en,"Good afternoon, Deniz! Let's play!");
 assert.equal(englishGreeting('Deniz',14).tr,'İyi günler Deniz! Hadi oynayalım!');
 assert.equal(englishGreeting('Deniz',20).en,"Good evening, Deniz! Let's play!");
 assert.equal(englishGreeting('Deniz',3).en,"Good evening, Deniz! Let's play!");
 assert.equal(englishGreeting('  ',9).en,"Good morning! Let's play!");
 const card=src('components/learning/home/KidsNextStepCard.tsx');
 // Heard only on a tap; nothing is recorded or stored.
 assert.match(card,/onClick=\{\(\)=>speakGreeting\(greeting\.en\)\}/);
 assert.match(card,/soundService\.speakEnglish\(text,/);
 assert.doesNotMatch(card,/useEffect\([^]*speakEnglish/);
});

test('Map: sleeping is a look, never a lock; the beacon stays inside the island footprint',()=>{
 const scene=src('components/game/scenes/WorldScene.ts');
 const looks=scene.slice(scene.indexOf('  private applyIslandLooks(): void'),scene.indexOf('  /** A finished island wears a gold medal. */'));
 assert.doesNotMatch(looks,/disableInteractive|input\.enabled|isUnlocked\s*=/,'looks never change who can tap an island');
 assert.match(looks,/filter\.colorMatrix\.saturate\(-0\.62\)\.brightness\(1\.1,true\)/);
 assert.match(looks,/if\(sleeping\)entity\.sprite\.setTint\(0xe6edf4\);else entity\.sprite\.clearTint\(\);/,'Canvas fallback');
 assert.match(looks,/const top=-this\.ISLAND_TARGET_DISPLAY_SIZE\/2\+30;/);
 assert.match(looks,/if\(!this\.isReducedMotion\(\)\)\{/);
 assert.match(scene,/EventBus\.on\('UPDATE_ISLAND_STATES', this\.islandStatesListener\);/);
 assert.match(scene,/EventBus\.off\('UPDATE_ISLAND_STATES', this\.islandStatesListener\);/);
 assert.match(scene,/if\(data\.islandStates\)\{this\.islandLooks=\{\.\.\.data\.islandStates\.looks\};/);
 const game=src('components/game/PhaserGame.tsx');
 assert.match(game,/islandStates: islandStatesRef\.current/);
 assert.match(game,/EventBus\.emit\('UPDATE_ISLAND_STATES',islandStatesRef\.current\)/);
 const page=src('app/kids/page.tsx');
 assert.match(page,/story_castle:plazaProgress\?\{completed:plazaProgress\.completedLevels,total:6,upcoming:true\}:null/);
 assert.match(page,/speaking_harbor:harborCompleted===null\?null:/);
 assert.match(page,/islandHomeStates\(islandReads, nextStep\?\.islandId \?\? null\)/);
 // A failed recommendation read is an honest error with a retry, not an empty card.
 assert.match(page,/catch\(err\)\{console\.warn\('Course journey could not be read',err\);nextJourney=\{status:'error'\};\}/);
 const path=src('components/learning/home/KidsSkyPath.tsx');
 assert.match(path,/if\(state\.look==='unknown'\)return 'İlerleme okunamadı';/);
});

test('An island with locked regions is never shown as finished',()=>{
 const [plaza]=islandHomeStates({word_garden:null,story_castle:{completed:6,total:6,upcoming:true},listening_forest:null,
  speaking_harbor:null,sentence_workshop:null,language_academy:null},null).filter(s=>s.id==='story_castle');
 assert.equal(plaza.look,'awake');
 assert.equal(plaza.upcoming,true);
 const sky=src('components/learning/home/KidsSkyPath.tsx');
 assert.match(sky,/return '✓ Açık bölge bitti · yenisi yakında';/);
 const page=src('app/kids/page.tsx');
 assert.match(page,/story_castle:plazaProgress\?\{completed:plazaProgress\.completedLevels,total:6,upcoming:true\}:null,/);
 assert.match(page,/completed\?\(state\?\.upcoming\?'✓ Bölge bitti':'✓ Tamamlandı'\)/);
 assert.match(page,/'Uyanan Meydan · '\+String\(plazaProgress\.completedLevels\)\+' \/ 6 görev tamamlandı'/);
});
