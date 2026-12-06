'use client';
/**
 * Kids home V2 on phones and tablets (≤900 px): the six islands climb a winding
 * sky path you scroll through, instead of a one-island-at-a-time Phaser camera.
 * No Phaser is loaded here. Each island is one big button that opens it; the
 * next island carries the child's avatar. See docs/VENTRA_KIDS_HOME_V2.md.
 */
import React,{useEffect,useRef} from 'react';
import {ARCHIPELAGO_ISLANDS_CATALOG,type IslandId} from '@ventra/shared';
import {AvatarPortrait} from '@/components/profile/AvatarPortrait';
import type {IslandHomeState} from '@/lib/home/kidsHomeModel';
import {speakGreeting,useEnglishGreeting} from './KidsNextStepCard';

type Props={
 states:readonly IslandHomeState[];
 name:string;
 avatarId:string;
 onOpenIsland:(id:IslandId)=>void;
};

export function islandStatusText(state:IslandHomeState):string{
 if(state.look==='unknown')return 'İlerleme okunamadı';
 if(state.look==='complete')return '✓ Tamamlandı';
 if(state.upcoming&&state.completed!==null&&state.total!==null&&state.completed>=state.total)
  return '✓ Açık bölge bitti · yenisi yakında';
 if(state.look==='sleeping')return 'Seni bekliyor ✨';
 if(state.isNext&&!state.completed)return 'Hadi başlayalım!';
 return '%'+String(state.percent??0)+' tamamlandı';
}

function islandLabel(state:IslandHomeState):string{
 const island=ARCHIPELAGO_ISLANDS_CATALOG[state.id];
 return island.nameTr+'. '+islandStatusText(state)+'.'+(state.isNext?' Sıradaki macera burada.':'')+' Adaya gir.';
}

/** Even stops lean left, odd ones right; the dotted path swings between them. */
const sideOf=(index:number)=>index%2===0?'left':'right';
const xOf=(index:number)=>index%2===0?34:66;

export function KidsSkyPath({states,name,avatarId,onOpenIsland}:Props){
 const greeting=useEnglishGreeting(name);
 const listRef=useRef<HTMLOListElement>(null);
 const scrolledFor=useRef<string|null>(null);
 const nextId=states.find(state=>state.isNext)?.id??null;

 // Bring the next island into view once per child (not on every progress refresh).
 useEffect(()=>{
  if(!nextId||scrolledFor.current===name+':'+nextId)return;
  scrolledFor.current=name+':'+nextId;
  const stop=listRef.current?.querySelector<HTMLElement>('[data-next="true"]');
  if(!stop||nextId===states[0]?.id)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  stop.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
 },[nextId,name,states]);

 return <div className="ksp">
  <header className="ksp-hello">
   <span className="ksp-hello-avatar" aria-hidden="true"><AvatarPortrait id={avatarId} size={58} className="h-full w-full"/></span>
   <div className="ksp-hello-copy">
    <p className="ksp-hello-en" lang="en">{greeting.en}</p>
    <p className="ksp-hello-tr">{greeting.tr}</p>
   </div>
   <button type="button" className="kh-speak" onClick={()=>speakGreeting(greeting.en)}
    aria-label="İngilizce selamı dinle" title="Dinle">🔊</button>
  </header>

  <ol ref={listRef} className="ksp-path" aria-label="Altı İngilizce adası">
   {states.map((state,index)=>{
    const island=ARCHIPELAGO_ISLANDS_CATALOG[state.id];
    const following=states[index+1];
    const lit=following&&(following.look==='awake'||following.look==='complete');
    return <li key={state.id} className="ksp-stop" data-side={sideOf(index)} data-look={state.look}
     data-next={state.isNext?'true':'false'}>
     <button type="button" className="ksp-island" onClick={()=>onOpenIsland(state.id)}
      aria-label={islandLabel(state)}>
      <span className="ksp-glow" aria-hidden="true"/>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ksp-art" src={island.mobileAsset} alt="" width={768} height={768}
       loading={index<2||state.isNext?'eager':'lazy'} decoding="async"/>
      {state.look==='sleeping'&&<span className="ksp-mist" aria-hidden="true"/>}
      {state.isNext&&<span className="ksp-pin" aria-hidden="true">
       <span className="ksp-pin-avatar"><AvatarPortrait id={avatarId} size={52} className="h-full w-full"/></span>
       <span className="ksp-pin-label">Sıradaki!</span>
      </span>}
      {state.look==='complete'&&<span className="ksp-medal" aria-hidden="true">✓</span>}
      <span className="ksp-plate" aria-hidden="true">
       <span className="ksp-ring" style={{'--p':String(state.percent??0)} as React.CSSProperties}>
        <span>{island.emoji}</span>
       </span>
       <span className="ksp-plate-copy">
        <strong>{island.nameTr}</strong>
        <small>{islandStatusText(state)}</small>
       </span>
      </span>
     </button>
     {following&&<svg className="ksp-link" data-lit={lit?'true':'false'} viewBox="0 0 100 100"
      preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={`M ${xOf(index)} 0 C ${xOf(index)} 55, ${xOf(index+1)} 45, ${xOf(index+1)} 100`}/>
     </svg>}
    </li>;
   })}
  </ol>
  <p className="ksp-end" aria-hidden="true">✦ Her ada yeni bir İngilizce macerası ✦</p>
 </div>;
}
