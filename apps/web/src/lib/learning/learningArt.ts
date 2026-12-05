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
/** Clock words pictured by a painted clock; minutes after midnight match the catalog's clockMinutes. */
export const CLOCK_TIMES:Readonly<Record<string,number>>={
 "one o'clock":60,"three o'clock":180,"six o'clock":360,"nine o'clock":540,'half past four':270,
 'quarter past six':375,'quarter to eight':465,"ten o'clock":600,'quarter past two':135,'half past seven':450,
 'quarter to nine':525,'twenty past six':380,'five to seven':415,'ten past eleven':670,
 'twenty-five to four':215,'quarter past twelve':15
};
const timeSlug=(w:string)=>w.replace(/'/g,'').replace(/ /g,'-');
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
 // Harf Korusu reading words (2026-12-04; every word pictured since 2026-12-05)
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
 // Tema Kasabası A1/A2 concrete words (2026-12-04)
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
 windy:word('windy'),
 // Remaining words (2026-12-05): school, body, clothes, weather, hobbies, transport and feelings.
 // Feelings carry a prop that names the feeling (a fallen ice cream = disappointed, a magnifying glass
 // on a ladybug = curious); "lip" is the big-grin portrait with only the lips ringed, "back" the boy
 // seen from behind. Weather states are seen through one painted window. Composed (compose_rest.py):
 // morning/afternoon/evening = one cottage with the sun low-left, high, setting; thunder = a dark cloud
 // with sound arcs and NO bolt ("lightning" is its own word); heatwave = a week of sun + thermometer.
 afternoon:word('afternoon'),arrival:word('arrival'),'break time':word('break-time'),breeze:word('breeze'),
 calm:word('calm'),'casual outfit':word('casual-outfit'),cheerful:word('cheerful'),
 'class discussion':word('class-discussion'),coding:word('coding'),
 'comfortable shoes':word('comfortable-shoes'),confident:word('confident'),confused:word('confused'),
 connection:word('connection'),'creative writing':word('creative-writing'),curious:word('curious'),
 delay:word('delay'),departure:word('departure'),'designing games':word('designing-games'),
 destination:word('destination'),determined:word('determined'),disappointed:word('disappointed'),
 'editing videos':word('editing-videos'),evening:word('evening'),experiment:word('experiment'),
 forecast:word('forecast'),freezing:word('freezing'),fun:word('fun'),grateful:word('grateful'),
 'group work':word('group-work'),gym:word('gym'),heartbeat:word('heartbeat'),heat:word('heat'),
 homework:word('homework'),hopeful:word('hopeful'),journey:word('journey'),
 'learning languages':word('learning-languages'),lesson:word('lesson'),lungs:word('lungs'),
 'mild weather':word('mild-weather'),morning:word('morning'),overwhelmed:word('overwhelmed'),
 passenger:word('passenger'),'pedestrian crossing':word('pedestrian-crossing'),posture:word('posture'),
 presentation:word('presentation'),'public transport':word('public-transport'),research:word('research'),
 route:word('route'),'school bus':word('school-bus'),'school club':word('school-club'),
 'school trip':word('school-trip'),'science project':word('science-project'),shy:word('shy'),
 skeleton:word('skeleton'),snowfall:word('snowfall'),'storm warning':word('storm-warning'),tip:word('tip'),
 upset:word('upset'),volunteering:word('volunteering'),warm:word('warm'),
 'woollen jumper':word('woollen-jumper'),zip:word('zip'),
 lip:word('lip'),deadline:word('deadline'),
 wet:word('wet'),'cotton t-shirt':word('cotton-t-shirt'),humidity:word('humidity'),climate:word('climate'),
 assignment:word('assignment'),drought:word('drought'),subway:word('subway'),foggy:word('foggy'),
 'overcast sky':word('overcast-sky'),'heavy rain':word('heavy-rain'),drizzle:word('drizzle'),humid:word('humid'),
 tired:word('tired'),thirsty:word('thirsty'),nervous:word('nervous'),worried:word('worried'),frustrated:word('frustrated'),
 anxious:word('anxious'),embarrassed:word('embarrassed'),relieved:word('relieved'),breathing:word('breathing'),
 platform:word('platform'),hot:word('hot'),cold:word('cold'),thunder:word('thunder'),'strong wind':word('strong-wind'),
 heatwave:word('heatwave'),'collecting stamps':word('collecting-stamps'),back:word('back'),
 // skin: the body child with a magnifying glass on the forearm showing the skin enlarged (pores,
 // fine hairs). sat (oturdu): the sitting child as an instant photo labelled "dün"; sat and sit
 // are never options together (ALPHABET_PICTURE_TWINS).
 skin:word('skin'),sat:word('sat'),
 // Tema Kasabası time words (2026-12-05): a painted wall clock with exact hands (same colours
 // as the clock task), and a wall calendar with the asked day/month in the gold ring. Labels
 // are Turkish (Pzt, Sal, ... / month numbers by season) and never spell the English answer.
 ...Object.fromEntries(Object.entries(CLOCK_TIMES).map(([w])=>[w,word('clock-'+timeSlug(w))])),
 ...Object.fromEntries(['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
  .map(d=>[d,word('day-'+d)])),
 ...Object.fromEntries(['january','february','march','april','may','june','july','august','september',
  'october','november','december'].map(m=>[m,word('month-'+m)])),
 'next friday':word('next-friday'),'last weekend':word('last-weekend'),
 'the day before yesterday':word('the-day-before-yesterday'),'tomorrow morning':word('tomorrow-morning'),
 'next month':word('next-month'),'first of september':word('first-of-september')
};
/** Words whose picture depends on the Turkish meaning (same English spelling, different thing). */
export const SENSE_VISUALS:Readonly<Record<string,Readonly<Record<string,string>>>>={
 timetable:{'ders programı':word('timetable-school'),'sefer tarifesi':word('timetable-transport')}
};
export const ALPHABET_ANCHOR_ART:Readonly<Record<string,string>>=Object.fromEntries(
 Object.entries(ANCHOR_WORD).map(([letter,anchor])=>[letter,WORD_VISUALS[anchor]]));
/** Exact-match only. An unknown or abstract term has no pictorial claim. */
export function visualForEnglishWord(english:string,translation?:string):string|null{
 const key=english.trim().toLocaleLowerCase('en-US');
 // In alphabet reading "top" means "uppermost", NOT the pictured spinning toy.
 // Never substitute a homograph drawing just because the spelling matches.
 const meaning=translation?.trim().toLocaleLowerCase('tr-TR');
 if(key==='top'&&meaning!=='topaç')return null;
 // One spelling, two pictures: a school timetable is not a train timetable.
 const senses=SENSE_VISUALS[key];
 if(senses)return (meaning&&senses[meaning])??null;
 return WORD_VISUALS[key]??null;
}
export function alphabetVisual(letterId:string):string|null{
 return ALPHABET_ANCHOR_ART[letterId.trim().toLowerCase()]??null;
}
export function themeScene(theme:ThemeId):string{
 return THEME_SCENES[theme];
}
