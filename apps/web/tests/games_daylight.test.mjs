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
  // an @media wrapper (landscape phones) is fine; the selector inside still starts with `body `
  assert.ok(rule.replace(/\/\*[^]*?\*\//g,'').trim().replace(/^@media[^{]*\{\s*/,'').startsWith('body '),'garden rule without body prefix: '+rule.slice(0,60));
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

test('World finale is a gold ribbon that crowns the result card',()=>{
 const finale=read('GameFinale.tsx'),css=read('game-finale.css');
 // a drawn medal (same on every device), never the platform emoji
 assert.match(finale,/<span className="game-finale-medal" aria-hidden="true"><span className="game-finale-star">★<\/span><\/span>/);
 assert.doesNotMatch(finale,/🏅/);
 assert.match(finale,/<span className="game-finale-eyebrow">Büyük final<\/span>/);
 // first thing in the card body, riding on the art's lower edge
 assert.match(css,/\.gf-result-body>\.game-finale\.game-finale\{order:-1\}/);
 assert.match(css,/\.gf-result-art\+\.gf-result-body>\.game-finale\.game-finale\{margin-top:calc\(/);
 // the whole card turns gold, with a longer confetti shower; the art steps down so the buttons stay on screen
 assert.match(css,/\.gf-result:has\(\.game-finale\)\{border-color:#ffe08a/);
 assert.match(css,/\.gf-result:has\(\.game-finale\) \.gf-result-confetti i\{animation-iteration-count:3/);
 assert.match(css,/\.gf-result:has\(\.game-finale\) \.gf-result-art>img\{max-height:min\(30vh,250px\)\}/);
 assert.match(css,/\.game-finale\.game-finale::after\{display:none\}/,'no shine sweep for reduced motion');
});

test('Result cards keep their buttons reachable and show clean, readable art',()=>{
 const frame=read('game/game-frame.css');
 // clip, not hidden: the card is no scroll box, so the action row can stick to the screen's edge
 assert.match(frame,/\.gf-result\{overflow:clip\}/);
 assert.match(frame,/@media\(min-width:641px\)\{\n \.gf-result-actions\{position:sticky;bottom:0;/);
 assert.match(read('word-recap.css'),/\.gf-result-body>\.word-recap\{order:10\}/);
 // the v5 mission-card covers carry painted badges (✓, ✦, a padlock): never on a result card
 for(const file of ['sentence/SentencePlazaAdventure.tsx','sentence/MovementMagicAdventure.tsx','sentence/WishFestivalAdventure.tsx','sentence/LanternFestivalAdventure.tsx']){
  const code=read(file);
  const results=[...code.matchAll(/<GameResult[^]*?art=\{([^]*?)\}\s*\n\s*kicker/g)].map(m=>m[1]).join('\n');
  assert.ok(results.length>0,file+' result art found');
  assert.doesNotMatch(results,/sentence-plaza\/v5\/mission/,file);
 }
 // recap headings and chips read on cream
 assert.match(read('activities/animal-meadow-premium.css'),/\.am-recap-title\{[^}]*color:#5b7f6c\}/);
 assert.match(read('activities/color-grove-premium.css'),/\.cg-recap-title\{[^}]*color:#5b7f6c\}/);
 assert.match(read('activities/color-grove-premium.css'),/\.cg-review-chip\{[^}]*background:#e6f6ee;[^}]*color:#17604c/);
 assert.match(read('activities/garden-games-day.css'),/body \.cg-shell \.cg-quiz-panel\{[^}]*background:rgba\(255,253,246,\.78\)/);
});

test('Loading, error, album and toast screens live in the daylight too',()=>{
 const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const dark=/bg-(slate|emerald|teal|rose)-9[05]0|bg-\[#0b3649\]|bg-\[#103b47\]|text-sky-100|bg-black\/20/;
 // full-screen states: one shared daylight screen (role=status / role=alert, one gold way on)
 const state=read('StateScreen.tsx');
 assert.match(state,/role=\{kind==='error'\?'alert':'status'\}/);
 assert.match(read('state-screen.css'),/\.ventra-state-btn\{[^}]*background:linear-gradient\(180deg,#ffd968,#ffbd2e\)/);
 const modal=read('LearningPathModal.tsx');
 assert.doesNotMatch(modal,dark,'LearningPathModal states are daylight');
 assert.equal((modal.match(/<StateScreen kind="error"/g)||[]).length,6,'six garden progress errors');
 const page=src('app/kids/page.tsx');
 assert.doesNotMatch(page,/bg-slate-9[05]0|text-sky-100/,'kids page loaders and toast are daylight');
 assert.match(page,/function ModalLoading\(\)\{return <div role="status" className="kids-loading-pill">/,'small windows: a quiet pill, no full-screen flash');
 assert.match(page,/className="kids-toast /);
 // in-game notes, the album and the quiz panels
 for(const file of ['activities/AnimalMeadowAdventure.tsx','activities/ColorGroveAdventure.tsx'])assert.doesNotMatch(read(file),dark,file);
 assert.match(read('activities/AnimalMeadowAdventure.tsx'),/className="am-album mb-4 rounded-3xl border-2 border-white bg-\[#fffdf8\]/);
 assert.match(read('activities/garden-games-day.css'),/body :is\(\.fm-screen \.fm-error,\.fv-screen \.fv-error,\.tp-screen \.tp-error\)\{display:flex;/);
 assert.match(read('island/island-home.css'),/\.ih-alert button\{[^}]*background:linear-gradient\(180deg,#ffd968,#ffbd2e\)/);
});

test('The child’s windows are daylight: profile hub, passport, sound settings, parental gate, placement check',()=>{
 const comp=f=>fs.readFileSync(new URL('../src/components/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const nightTokens=/bg-\[#0[0-9a-f]{5}\]|bg-\[#1[0-4][0-9a-f]{4}\]|from-\[#[01][0-9a-f]{5}\]|to-\[#[0-2][0-9a-f]{5}\]|bg-slate-9[05]0|text-sky-1[0-9]0/;
 for(const file of ['profile/ProfileSelectorModal.tsx','rewards/KidsPassport.tsx','audio/AudioSettingsPanel.tsx',
  'profile/ParentalGateModal.tsx','profile/StarterPlacementCheck.tsx'])
  assert.doesNotMatch(comp(file),nightTokens,file);
 // the gate's confirm: gold for a normal step, white text only on the red danger button
 const gate=comp('profile/ParentalGateModal.tsx');
 assert.match(gate,/\(danger \? 'bg-gradient-to-r from-rose-600 to-rose-700 shadow-rose-900\/25' : 'bg-gradient-to-b from-\[#ffd968\] to-\[#ffbd2e\] !text-\[#5b3300\]/);
 assert.match(comp('profile/parent-gate.css'),/\.pin-box\{[^}]*background:#fff;color:#17463b/);
 assert.match(comp('profile/profile-hub.css'),/\.ph-card\{[^}]*background:#ffffffcc/);
 assert.match(comp('profile/avatar-collection.css'),/color-mix\(in srgb,var\(--avatar-background\) 32%,#fffdf8\)/);
});

test('Landscape phones: the frame and the scenes give the question the screen',()=>{
 const frame=read('game/game-frame.css');
 assert.match(frame,/@media\(orientation:landscape\) and \(max-height:500px\)\{\n \.gf-bar\{position:relative\}/,'the bar scrolls away');
 assert.match(frame,/\.gf-step\{min-height:40px;/,'slim rails, touch targets stay >= 40px');
 // the games' own landscape layouts reach today's phones (844–932px wide), not only <= 767px ones
 for(const f of fs.readdirSync(new URL('../src/components/learning/activities/',import.meta.url)).filter(f=>f.endsWith('.css'))){
  const css=read('activities/'+f);
  for(const q of css.matchAll(/@media\(([^{]*)\)\s*\{/g))
   if(/orientation:landscape/.test(q[1])&&/max-height/.test(q[1]))
    assert.doesNotMatch(q[1],/max-width:\s*[67][0-9]{2}px/,f+': '+q[1]);
 }
 const garden=read('activities/garden-games-day.css');
 assert.match(garden,/body :is\(\.fm-screen \.fm7-toast,\.fv-screen \.fv7-toast,\.tp-screen \.tp8-toast\)\{position:fixed!important;/,'feedback stays when the strip folds');
 assert.match(read('harbor/harbor-premium-scene.css'),/@media\(orientation:landscape\) and \(max-height:500px\)\{\.hp-scene\{height:200px\}\}/);
});

test('Landscape phones split every game into two columns: what you look at left, what you answer with right',()=>{
 const frame=read('game/GameFrame.tsx'),css=read('game/landscape-phone.css');
 assert.match(frame,/import '\.\/landscape-phone\.css';/);
 // every rule lives under the landscape-phone query: portrait phones, tablets and desktops are untouched
 const outside=css.replace(/\/\*[^]*?\*\//g,'').replace(/@media\(orientation:landscape\) and \(max-height:500px\)\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g,'').trim();
 assert.equal(outside,'','no landscape-phone rule escapes its media query');
 for(const pattern of [
  /body \.am-shell \.am-quest-area\{display:grid;/,/body \.cg-shell \.cg-quiz-panel\{display:grid;/,/body \.nv-root \.nv5-play\{display:grid;/,
  /body :is\(\.fm-screen \.fm-activity,\.fv-screen \.fv-activity\)\{display:grid;/,/body \.writing-desk\{display:grid;/,
  /body \.tt-root \.tt-challenge\{display:grid;/,/body \.ss-root \.ss-main\.ss-story-content\{display:grid;/,
  /body :is\(\.wf-root \.wf-layout,\.lf-root \.lf-layout,\.mm-root \.mm-main-layout\)\{display:grid!important;/,
  /body \.gf-result:has\(>\.gf-result-art\)\{display:grid;/])assert.match(css,pattern);
 // a game's two-column play grid must not catch its result card (it lives in the same container)
 assert.match(css,/body \.harbor-main:has\(>\.hp-scene\)\{display:grid;/);
 assert.match(css,/body \.academy-root \.academy-quest:has\(>\.academy-scene\)\{display:grid;/);
 assert.match(css,/aspect-ratio:auto!important/,'16:7 result art must not overflow its column');
 // start buttons of the festival welcome panels stay in reach
 assert.match(css,/\.wf-root \.wf-panel:has\(\.wf-preview-stats\)>\.wf-primary\)\{position:sticky;bottom:0;/);
});

test('The parent panel (Aile Paneli, its report and the account window) is daylight too, with one gold way on',()=>{
 const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const files=['app/progress/page.tsx','components/family/FamilyDashboard.tsx','components/profile/AdultAccountModal.tsx','components/profile/GateHistory.tsx'];
 for(const f of files){
  const s=src(f);
  // no night surfaces, white-on-glass tints or pale-on-dark text survive
  assert.doesNotMatch(s,/(?:bg|from|via|to)-\[#0[0-9a-f]{5}\]|bg-black\/|bg-white\/(?:5|10|\[\.0?[0-9]+\])b|text-(?:sky|slate)-(?:50|100|200|300)|text-white\/|text-amber-(?:50|100|200)b|bg-rose-950|border-white\/[0-9]/,f);
 }
 const page=src('app/progress/page.tsx');
 assert.match(page,/bg-\[linear-gradient\(168deg,#d3efff_0%,#ddf6e6_48%,#fff4dc_100%\)\]/);
 assert.match(page,/from-\[#ffd968\] to-\[#ffbd2e\] px-4 text-sm font-black text-\[#5b3300\][^"]*">🏝️ Oyuna Dön/);
 const dash=src('components/family/FamilyDashboard.tsx');
 assert.match(dash,/const nextIcon=report\.next\.kind==='review'\?'🔁'/);
 assert.match(dash,/from-\[#ffd968\] to-\[#ffbd2e\] px-5 text-sm font-black text-\[#5b3300\]/,'"Oyuna Git" is the gold way on');
 const modal=src('components/profile/AdultAccountModal.tsx');
 assert.match(modal,/acct-panel[^"]*from-\[#fffdf8\][^"]*text-\[#17463b\]/);
 // destructive buttons stay red with white text
 for(const m of modal.matchAll(/bg-rose-600[^"]*"/g))assert.match(m[0],/text-white/);
});

test('The school portal (teacher, team and parent views) is daylight with one gold way on',()=>{
 const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const files=['app/school/page.tsx',...fs.readdirSync(new URL('../src/components/school/',import.meta.url)).filter(f=>f.endsWith('.tsx')).map(f=>'components/school/'+f)];
 for(const f of files){
  const s=src(f);
  assert.doesNotMatch(s,/(?:bg|from|via|to)-\[#0[0-9a-f]{5}\]|bg-black\/|bg-white\/(?:5|10|\[\.0?[0-9]+\])\b|text-(?:sky|slate)-(?:50|100|200|300)\b|text-(?:lime|violet)-|text-amber-(?:50|100|200)\b|bg-(?:rose|emerald|amber|sky)-950|border-white\/[0-9]/,f);
 }
 const ui=src('components/school/schoolUi.tsx');
 assert.match(ui,/export const card='[^']*bg-\[#fffdf8\]/);
 assert.match(ui,/export const primary='[^']*from-\[#ffd968\] to-\[#ffbd2e\][^']*text-\[#5b3300\]/);
 assert.match(ui,/export const dangerButton='[^']*bg-rose-600[^']*text-white/);
 const page=src('app/school/page.tsx');
 assert.match(page,/bg-\[linear-gradient\(168deg,#d3efff_0%,#ddf6e6_48%,#fff4dc_100%\)\]/);
 // the projected invite card stays a plain white sheet for classroom screens
 assert.match(src('components/school/InviteShowcase.tsx'),/rounded-\[2rem\] bg-white text-slate-950/);
});

test('The public site windows share one accessible frame in the site brand',()=>{
 const src=f=>fs.readFileSync(new URL('../src/components/homepage/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const frame=src('SiteDialog.tsx');
 assert.match(frame,/role="dialog"/);assert.match(frame,/aria-modal="true"/);
 assert.match(frame,/useDialogFocus\(ref, true\)/,'focus moves in, stays in and returns');
 assert.match(frame,/event\.key === 'Escape'/);assert.match(frame,/event\.target === event\.currentTarget\) onClose\(\)/);
 assert.match(frame,/aria-label="Kapat"[\s\S]*?h-11 w-11/,'44 px close button');
 assert.doesNotMatch(frame,/bg-slate-900\/|bg-black\//,'no dark curtain over the light site');
 for(const f of ['AuthModal.tsx','FaqModal.tsx','LifeComingSoonModal.tsx']){
  const s=src(f);
  assert.match(s,/<SiteDialog /,f);
  assert.match(s,/titleId="site-[a-z]+-title"/,f);
  assert.doesNotMatch(s,/className="[^"]*text-slate-[34]00[^"]*">\s*[^<{\s]/,f+': no faint body text');
 }
 const auth=src('AuthModal.tsx');
 for(const href of ['/kids','/progress','/school'])assert.match(auth,new RegExp(`href="${href}"`));
 const faq=src('FaqModal.tsx');
 assert.match(faq,/aria-expanded=\{open\}/);
 assert.match(faq,/Pre-A1, A1, A2/,'levels follow the product charter');
 assert.doesNotMatch(faq,/CEFR A1 temel/);
});
