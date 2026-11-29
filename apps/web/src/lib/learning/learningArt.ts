/**
 * Stable, word-accurate visual registry for children's English learning.
 * Never use a themed scene as the answer illustration for an unrelated lexeme.
 * Painted art (2026-11-29): word objects are single-subject renders cut out on
 * transparency (local SDXL, provenance in docs/VENTRA_DAYLIGHT_ART_V1.md); animal
 * words reuse the reviewed Hayvan Çayırı animals. Body-part words keep the
 * checked-in flat SVG icons: painted close-ups of ears or hands were ambiguous
 * (an "ear" read as "head") and are not shown to children; "windy" keeps its icon too.
 * Decorative scene artwork is deliberately separate from semantic word art.
 */
import type {ThemeId} from './themeQuestCatalog.ts';
const PAINTED='/assets/learning-art/painted/';
const SVG='/assets/learning-art/concepts/';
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
 // reviewed painted animals and fruit
 apple:'/assets/story-forest/premium/objects/apple.webp',
 dog:ANIMAL+'dog.webp',octopus:ANIMAL+'octopus.webp',cat:ANIMAL+'cat.webp',rabbit:ANIMAL+'rabbit.webp',
 fish:ANIMAL+'fish.webp',lion:ANIMAL+'lion.webp',zebra:ANIMAL+'zebra.webp',fox:ANIMAL+'fox.webp',
 // flat body-part icons (see note above)
 head:SVG+'head.svg',hand:SVG+'hand.svg',eye:SVG+'eye.svg',ear:SVG+'ear.svg',nose:SVG+'nose.svg',
 mouth:SVG+'mouth.svg',foot:SVG+'foot.svg',arm:SVG+'arm.svg',leg:SVG+'leg.svg',
 // wind has no clear painted form (renders read as a cloud or an abstract swirl)
 windy:SVG+'windy.svg'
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
