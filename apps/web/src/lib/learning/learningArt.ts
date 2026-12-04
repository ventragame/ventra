/**
 * Stable, word-accurate visual registry for children's English learning.
 * Never use a themed scene as the answer illustration for an unrelated lexeme.
 * Painted art (2026-11-29): word objects are single-subject renders cut out on
 * transparency (local SDXL, provenance in docs/VENTRA_DAYLIGHT_ART_V1.md); animal
 * words reuse the reviewed Hayvan Çayırı animals. Body-part words show the whole
 * painted child (or whole head) with only the asked part in colour inside a gold
 * ring: a lone close-up of an ear or a hand was ambiguous (an "ear" read as "head").
 * "windy" is a pinwheel with wind strokes and flying leaves, never a cloud.
 * Decorative scene artwork is deliberately separate from semantic word art.
 */
import type {ThemeId} from './themeQuestCatalog.ts';
const PAINTED='/assets/learning-art/painted/';
const ANIMAL='/assets/animals/painted/';
const word=(id:string)=>PAINTED+id+'.webp';
export const THEME_SCENES:Readonly<Record<ThemeId,string>>={
 school:PAINTED+'themes/school.webp',
 body:PAINTED+'themes/body.webp',
 clothes:PAINTED+'themes/clothes.webp',
 weather:PAINTED+'themes/weather.webp',
 calendar:PAINTED+'themes/calendar.webp',
 hobbies:PAINTED+'themes/hobbies.webp',
 transport:PAINTED+'themes/transport.webp',
 feelings:PAINTED+'themes/feelings.webp'
};
/** Harf Korusu hero: a painted daylight glade. */
export const ALPHABET_GROVE_SCENE=PAINTED+'themes/grove.webp';
/** Each letter's anchor word, pictured exactly (s → sun, x → fox, y → yellow paint). */
const ANCHOR_WORD:Readonly<Record<string,string>>={
 s:'sun',a:'apple',t:'top',p:'pen',i:'insect',n:'nest',m:'moon',d:'dog',g:'goat',o:'octopus',c:'cat',k:'kite',
 e:'egg',u:'umbrella',r:'rabbit',h:'hat',b:'ball',f:'fish',l:'lion',j:'jam',v:'van',w:'water',y:'yellow',
 z:'zebra',q:'queen',x:'fox'
};
export const WORD_VISUALS:Readonly<Record<string,string>>={
 // painted objects
 sun:word('sun'),top:word('top'),pen:word('pen'),insect:word('insect'),nest:word('nest'),moon:word('moon'),
 goat:word('goat'),kite:word('kite'),egg:word('egg'),umbrella:word('umbrella'),hat:word('hat'),ball:word('ball'),
 jam:word('jam'),van:word('van'),water:word('water'),yellow:word('yellow'),queen:word('queen'),
 pencil:word('pencil'),book:word('book'),bag:word('bag'),desk:word('desk'),chair:word('chair'),ruler:word('ruler'),
 eraser:word('eraser'),notebook:word('notebook'),board:word('board'),
 rainy:word('rainy'),cloudy:word('cloudy'),snowy:word('snowy'),sunny:word('sun'),
 bus:word('bus'),train:word('train'),car:word('car'),bike:word('bike'),plane:word('plane'),
 happy:word('happy'),sad:word('sad'),angry:word('angry'),
 shirt:word('shirt'),coat:word('coat'),shoes:word('shoes'),dress:word('dress'),
 // Harf Korusu reading words (2026-12-04); "sat", "tip", "fun", "hot", "wet", "lip" and
 // "zip" stay unpictured on purpose (tense, abstract, an action no render showed, or the
 // same as another picture) and show their Turkish meaning instead.
 pin:word('pin'),pan:word('pan'),tap:word('tap'),sit:word('sit'),nap:word('nap'),tin:word('tin'),
 map:word('map'),mat:word('mat'),dig:word('dig'),cap:word('cap'),can:word('can'),kid:word('kid'),
 kit:word('kit'),pot:word('pot'),bed:word('bed'),red:word('red'),hen:word('hen'),run:word('run'),
 fan:word('fan'),bug:word('bug'),vet:word('vet'),win:word('win'),jet:word('jet'),log:word('log'),
 box:word('box'),six:word('six'),
 // Tema Kasabası Pre-A1 concrete words (2026-12-04)
 teacher:word('teacher'),knee:word('knee'),socks:word('socks'),skirt:word('skirt'),jacket:word('jacket'),
 trousers:word('trousers'),boots:word('boots'),stormy:word('stormy'),boat:word('boat'),taxi:word('taxi'),
 truck:word('truck'),scooter:word('scooter'),drawing:word('drawing'),reading:word('reading'),
 dancing:word('dancing'),singing:word('singing'),swimming:word('swimming'),cycling:word('cycling'),
 painting:word('painting'),'playing football':word('playing-football'),
 'listening to music':word('listening-to-music'),running:word('run'),
 scared:word('scared'),excited:word('excited'),hungry:word('hungry'),
 surprised:word('surprised'),
 // Tema Kasabası A1/A2 concrete words (2026-12-04). Abstract, time or ambiguous words
 // (forecast, deadline, coding, confused, pedestrian crossing...) stay translation tasks.
 scarf:word('scarf'),gloves:word('gloves'),sweater:word('sweater'),raincoat:word('raincoat'),
 shorts:word('shorts'),jeans:word('jeans'),trainers:word('trainers'),
 'waterproof jacket':word('waterproof-jacket'),'striped shirt':word('striped-shirt'),
 'patterned scarf':word('patterned-scarf'),'formal clothes':word('formal-clothes'),
 'winter boots':word('winter-boots'),sportswear:word('sportswear'),temperature:word('temperature'),
 rainbow:word('rainbow'),lightning:word('lightning'),
 'bus stop':word('bus-stop'),ticket:word('ticket'),'traffic lights':word('traffic-lights'),
 brain:word('brain'),playground:word('playground'),classroom:word('classroom'),library:word('library'),
 airport:word('airport'),station:word('station'),roundabout:word('roundabout'),muscle:word('muscle'),
 balance:word('balance'),stretching:word('stretching'),'playing chess':word('playing-chess'),
 skateboarding:word('skateboarding'),hiking:word('hiking'),baking:word('baking'),gardening:word('gardening'),
 photography:word('photography'),'playing the guitar':word('playing-the-guitar'),
 'doing puzzles':word('doing-puzzles'),'making crafts':word('making-crafts'),
 'playing basketball':word('playing-basketball'),'exploring nature':word('exploring-nature'),
 'building models':word('building-models'),'practising an instrument':word('practising-an-instrument'),
 driver:word('driver'),'seat belt':word('seat-belt'),proud:word('proud'),bored:word('bored'),
 relaxed:word('relaxed'),uniform:word('uniform'),sandals:word('sandals'),
 // Tema Kasabası A1 body parts: the same spotlighted child (2026-12-04)
 shoulder:word('shoulder'),elbow:word('elbow'),wrist:word('wrist'),fingers:word('fingers'),
 stomach:word('stomach'),neck:word('neck'),teeth:word('teeth'),ankle:word('ankle'),toes:word('toes'),
 // a clean painted apple for the light card (Hikâye Ormanı keeps its own) and the reviewed meadow animals
 apple:word('apple'),
 dog:ANIMAL+'dog.webp',octopus:ANIMAL+'octopus.webp',cat:ANIMAL+'cat.webp',rabbit:ANIMAL+'rabbit.webp',
 fish:ANIMAL+'fish.webp',lion:ANIMAL+'lion.webp',zebra:ANIMAL+'zebra.webp',fox:ANIMAL+'fox.webp',
 // body parts: one painted child, the asked part spotlighted (see note above)
 head:word('head'),hand:word('hand'),eye:word('eye'),ear:word('ear'),nose:word('nose'),
 mouth:word('mouth'),foot:word('foot'),arm:word('arm'),leg:word('leg'),
 windy:word('windy')
};
export const ALPHABET_ANCHOR_ART:Readonly<Record<string,string>>=Object.fromEntries(
 Object.entries(ANCHOR_WORD).map(([letter,anchor])=>[letter,WORD_VISUALS[anchor]]));
/** Exact-match only. An unknown or abstract term has no pictorial claim. */
export function visualForEnglishWord(english:string,translation?:string):string|null{
 const key=english.trim().toLocaleLowerCase('en-US');
 // In alphabet reading "top" means "uppermost", NOT the pictured spinning toy.
 // Never substitute a homograph drawing just because the spelling matches.
 if(key==='top'&&translation?.trim().toLocaleLowerCase('tr-TR')!=='topaç')return null;
 return WORD_VISUALS[key]??null;
}
export function alphabetVisual(letterId:string):string|null{
 return ALPHABET_ANCHOR_ART[letterId.trim().toLowerCase()]??null;
}
export function themeScene(theme:ThemeId):string{
 return THEME_SCENES[theme];
}
