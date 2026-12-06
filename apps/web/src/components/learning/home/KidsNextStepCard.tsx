'use client';
/**
 * Kids home V2: the one "play next" action, with the child's own avatar greeting
 * them in English. Desktop shows the full card; phones a compact bar at the
 * bottom of the sky path. See docs/VENTRA_KIDS_HOME_V2.md.
 */
import React,{useMemo} from 'react';
import {ARCHIPELAGO_ISLANDS_CATALOG} from '@ventra/shared';
import {AvatarPortrait} from '@/components/profile/AvatarPortrait';
import {soundService} from '@/lib/audio/SoundService';
import type {TeachingSurfaceId} from '@/lib/learning/englishCurriculum';
import {englishGreeting,playLabel,type NextStep} from '@/lib/home/kidsHomeModel';

export type JourneyLoad='loading'|'error'|'ready';

type Props={
 variant:'card'|'bar';
 name:string;
 avatarId:string;
 status:JourneyLoad;
 next:NextStep|null;
 onPlay:(surfaceId:TeachingSurfaceId)=>void;
 onOpenJourney:()=>void;
 onRetry:()=>void;
};

export const islandThumb=(id:string)=>'/assets/kids-islands/thumbs/'+id+'-320.webp';

export function useEnglishGreeting(name:string){
 // The hour only changes the greeting's words; reading it once per mount is enough.
 return useMemo(()=>englishGreeting(name,new Date().getHours()),[name]);
}

export function speakGreeting(text:string){
 soundService.unlockAudio();
 soundService.speakEnglish(text,{rate:0.88});
}

export function KidsNextStepCard({variant,name,avatarId,status,next,onPlay,onOpenJourney,onRetry}:Props){
 const greeting=useEnglishGreeting(name);
 const island=next?ARCHIPELAGO_ISLANDS_CATALOG[next.islandId]:null;
 const percent=next&&next.total>0?Math.round(100*next.completed/next.total):0;
 const play=()=>{if(!next)return;soundService.unlockAudio();soundService.playSfx('tap',0.55);onPlay(next.surfaceId);};

 if(variant==='bar'){
  return <section className="kh-bar" aria-label="Sıradaki macera">
   <span className="kh-bar-avatar" aria-hidden="true"><AvatarPortrait id={avatarId} size={46} className="h-full w-full"/></span>
   <div className="kh-bar-copy" aria-live="polite">
    {status==='ready'&&next?<>
     <span className="kh-eyebrow">Sıradaki</span>
     <strong>{next.label}</strong>
    </>:status==='ready'?<>
     <span className="kh-eyebrow">Harika iş!</span><strong>Hepsini bitirdin</strong>
    </>:status==='error'?<>
     <span className="kh-eyebrow">Kayıtların korunuyor</span><strong>İlerleme okunamadı</strong>
    </>:<>
     <span className="kh-eyebrow">Bir saniye…</span><strong>Macera hazırlanıyor</strong>
    </>}
   </div>
   {status==='ready'&&next&&<button type="button" className="kh-play kh-play--bar" onClick={play}>
    <span className="kh-play-icon" aria-hidden="true">▶</span>{playLabel(next.kind)}
   </button>}
   {status==='error'&&<button type="button" className="kh-retry" onClick={onRetry}>Yeniden dene</button>}
   <button type="button" className="kh-bar-journey" onClick={onOpenJourney}
    aria-label="İngilizce Yolculuğum: bütün oyunlar ve ilerleme" title="İngilizce Yolculuğum">📚</button>
  </section>;
 }

 return <section className="kh-next" aria-label="Sıradaki macera">
  <div className="kh-greet">
   <span className="kh-greet-avatar" aria-hidden="true"><AvatarPortrait id={avatarId} size={64} className="h-full w-full"/></span>
   <div className="kh-bubble">
    <p className="kh-bubble-en" lang="en">{greeting.en}</p>
    <p className="kh-bubble-tr">{greeting.tr}</p>
   </div>
   <button type="button" className="kh-speak" onClick={()=>speakGreeting(greeting.en)}
    aria-label="İngilizce selamı dinle" title="Dinle">🔊</button>
  </div>

  {status==='loading'&&<div className="kh-next-wait" role="status">
   <span className="kh-shimmer" aria-hidden="true"/>Sıradaki macera hazırlanıyor…
  </div>}
  {status==='error'&&<div className="kh-next-wait kh-next-wait--error" role="alert">
   <span>İlerleme okunamadı. Kayıtların korunuyor.</span>
   <button type="button" className="kh-retry" onClick={onRetry}>Yeniden dene</button>
  </div>}
  {status==='ready'&&next&&island&&<>
   <div className="kh-next-body">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="kh-next-thumb" src={islandThumb(next.islandId)} alt="" width={84} height={84} decoding="async"/>
    <div className="kh-next-copy">
     <p className="kh-eyebrow">Sıradaki macera</p>
     <h2 className="kh-next-title">{next.label}</h2>
     <p className="kh-next-meta">{island.emoji} {island.nameTr} · {next.completed}/{next.total}</p>
    </div>
   </div>
   <p className="kh-next-reason">{next.reason}</p>
   <div className="kh-meter" role="progressbar" aria-label={next.label+' ilerlemesi'}
    aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
    <span style={{width:String(percent)+'%'}}/>
   </div>
   <button type="button" className="kh-play" onClick={play}>
    <span className="kh-play-icon" aria-hidden="true">▶</span>{playLabel(next.kind)}
   </button>
  </>}
  {status==='ready'&&!next&&<div className="kh-next-done" role="status">
   <span aria-hidden="true">🏆</span>
   <p><strong>Bütün maceraları bitirdin!</strong> Bir ada seç ve en sevdiğin oyunu yeniden oyna.</p>
  </div>}
  <button type="button" className="kh-journey-link" onClick={onOpenJourney}>
   <span aria-hidden="true">📚</span> İngilizce Yolculuğum <span aria-hidden="true" className="kh-arrow">→</span>
  </button>
 </section>;
}
