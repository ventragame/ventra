/**
 * Kids home V2 (2026-12-06): what the archipelago shows the child.
 * Pure presentation rules; the page reads progress, this decides how it looks.
 *
 * - An island the child has not played yet "sleeps" (paler, misty) and wakes up,
 *   in colour, as soon as one of its games is saved. Every island stays open:
 *   sleeping is a look, never a lock.
 * - A progress read that failed or has not arrived yet is 'unknown' and is drawn
 *   like a normal island: never as sleeping, never as zero.
 * - The "next" island is the one holding the course journey's primary
 *   recommendation (englishCourseJourney.ts). No recommendation, no beacon.
 */
import {ARCHIPELAGO_ISLANDS_ORDERED,type IslandId} from '@ventra/shared';
import type {JourneyViewModel} from '@/lib/learning/englishCourseJourney';
import type {TeachingSurfaceId} from '@/lib/learning/englishCurriculum';

export type IslandLook='unknown'|'sleeping'|'awake'|'complete';
/** `upcoming`: the island still has locked, planned regions (Cümle Meydanı: only Uyanan
 * Meydan is published), so finishing every open game is not finishing the island. */
export type IslandProgressRead={completed:number;total:number;upcoming?:boolean}|null;

export interface IslandHomeState{
 id:IslandId;
 look:IslandLook;
 /** 0..100, or null when the progress could not be read. */
 percent:number|null;
 completed:number|null;
 total:number|null;
 isNext:boolean;
 /** More regions are still locked; never shown as a finished island. */
 upcoming:boolean;
}

export function islandPercent(read:IslandProgressRead):number|null{
 if(!read||!Number.isFinite(read.completed)||!Number.isFinite(read.total)||read.total<=0)return null;
 const ratio=Math.max(0,Math.min(1,read.completed/read.total));
 // A started island never rounds down to 0 %, an unfinished one never up to 100 %.
 const value=Math.round(ratio*100);
 if(read.completed>0&&value===0)return 1;
 if(read.completed<read.total&&value===100)return 99;
 return value;
}

export function islandLook(read:IslandProgressRead,isNext:boolean):IslandLook{
 if(!read||!(read.total>0))return 'unknown';
 // An island with locked regions never gets the medal: its open part is done, not the island.
 if(read.completed>=read.total)return read.upcoming?'awake':'complete';
 if(read.completed>0||isNext)return 'awake';
 return 'sleeping';
}

export function islandHomeStates(
 reads:Readonly<Record<IslandId,IslandProgressRead>>,next:IslandId|null
):IslandHomeState[]{
 return ARCHIPELAGO_ISLANDS_ORDERED.map(island=>{
  const read=reads[island.id]??null;
  const isNext=island.id===next;
  return {id:island.id,look:islandLook(read,isNext),percent:islandPercent(read),
   completed:read?read.completed:null,total:read?read.total:null,isNext,upcoming:Boolean(read?.upcoming)};
 });
}

export type HomeJourney=
 |{status:'loading'}
 |{status:'error'}
 |{status:'ready';model:JourneyViewModel};

export interface NextStep{
 surfaceId:TeachingSurfaceId;
 islandId:IslandId;
 label:string;
 reason:string;
 kind:'start'|'continue'|'review';
 completed:number;
 total:number;
}

/** The single "play next" action. Null while loading, on a failed read, or
 * when nothing is left to recommend (every game finished and no review). */
export function nextStepFrom(journey:HomeJourney):NextStep|null{
 if(journey.status!=='ready')return null;
 const primary=journey.model.primary;
 if(!primary)return null;
 const card=journey.model.cards.find(card=>card.surfaceId===primary.surfaceId);
 if(!card||!card.accessible||card.status!=='ready')return null;
 return {surfaceId:card.surfaceId,islandId:card.islandId as IslandId,
  // "Cümle Meydanı / Uyanan Meydan" → the game's own name.
  label:card.label.includes(' / ')?card.label.split(' / ').pop()!:card.label,
  reason:primary.reason,kind:primary.kind,completed:card.completed,total:card.total};
}

export function playLabel(kind:NextStep['kind']):string{
 return kind==='continue'?'Devam et':kind==='review'?'Tekrar oyna':'Oyna';
}

/** A short English greeting the child can hear (🔊), with its Turkish meaning. */
export function englishGreeting(name:string,hour:number):{en:string;tr:string}{
 const who=name.trim();
 const part=hour>=5&&hour<12?'morning':hour>=12&&hour<18?'afternoon':'evening';
 const en=(part==='morning'?'Good morning':part==='afternoon'?'Good afternoon':'Good evening')+
  (who?', '+who:'')+'!';
 const tr=(part==='morning'?'Günaydın':part==='afternoon'?'İyi günler':'İyi akşamlar')+
  (who?' '+who:'')+'!';
 return {en:en+" Let's play!",tr:tr+' Hadi oynayalım!'};
}
