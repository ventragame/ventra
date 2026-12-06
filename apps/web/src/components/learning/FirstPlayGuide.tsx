'use client';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {TutorialReplayContext,type TutorialReplay} from './tutorialReplay';
import {FIRST_PLAY_LESSONS,tutorialSeenKey,type TutorialWorld} from '@/lib/learning/firstPlayTutorial';
import {soundService} from '@/lib/audio/SoundService';
import './first-play-guide.css';

// A storage fallback protects children when a browser blocks localStorage.
const sessionSeen=new Set<string>();
interface FirstPlayGuideProps {
  world:TutorialWorld;
  profileId:string;
  ready:boolean;
  hasPlayed:boolean;
  /** false while the game's own help panel offers "replay" (see tutorialReplay). */
  floating?:boolean;
  replayRef?:React.MutableRefObject<(()=>void)|null>;
}
export function FirstPlayGuide({world,profileId,ready,hasPlayed,floating=true,replayRef}:FirstPlayGuideProps){
  const lesson=FIRST_PLAY_LESSONS[world];
  const [checked,setChecked]=useState(false);
  const [open,setOpen]=useState(false);
  const [step,setStep]=useState(0);
  const [feedback,setFeedback]=useState('');
  const firstButton=useRef<HTMLButtonElement>(null);
  const modal=useRef<HTMLElement>(null);
  const key=tutorialSeenKey(profileId,world);

  useEffect(()=>{
    if(!ready)return;
    let seen=sessionSeen.has(key);
    try{seen=seen||window.localStorage.getItem(key)==='done';}catch{}
    setChecked(true);
    setOpen(!hasPlayed&&!seen);
  },[key,ready,hasPlayed]);

  useEffect(()=>{
    if(open)firstButton.current?.focus();
  },[open]);

  const remember=()=>{
    sessionSeen.add(key);
    try{window.localStorage.setItem(key,'done');}catch{}
    setOpen(false);setStep(0);setFeedback('');
  };
  const reopen=()=>{setStep(0);setFeedback('');setOpen(true);};
  useEffect(()=>{if(replayRef)replayRef.current=reopen;});
  const choose=(choiceId:string)=>{
    if(step>=lesson.steps.length)return;
    const current=lesson.steps[step];
    if(current.choiceId!==choiceId){
      soundService.playSfx('gentle_retry',0.4);
      setFeedback('Bir daha dene. Parlayan seçeneğe dokun.');
      return;
    }
    soundService.playSfx('correct',0.6);
    setFeedback(current.done);
    setStep(step+1);
  };
  const available=lesson.choices.filter(choice=>
    world!=='food'||step===1?world!=='food'||step!==1||choice.id==='basket':choice.id!=='basket');
  const result=step>=lesson.steps.length;
  return <>
    {checked&&!open&&floating&&<button type="button" onClick={reopen}
      aria-label={lesson.name+' nasıl oynanır? Öğretimi tekrar aç'}
      className="fixed right-3 top-[75px] z-[70] flex min-h-11 items-center gap-1.5 rounded-full border-2 border-white bg-white/95 px-3 py-2 text-xs font-extrabold text-[#17463b] shadow-[0_8px_20px_rgba(28,72,84,.2)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-600"
      title="Nasıl Oynanır?">
      <span aria-hidden="true">❔</span><span className="hidden sm:inline">Nasıl Oynanır?</span>
    </button>}
    {checked&&open&&<div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#d6eef6]/85 p-3 backdrop-blur-md sm:p-6"
      onPointerDown={event=>event.stopPropagation()}>
      <section ref={modal} role="dialog" aria-modal="true" aria-labelledby="ventra-tutorial-title"
        aria-describedby="ventra-tutorial-help"
        onKeyDown={event=>{
          if(event.key==='Escape'){event.preventDefault();event.stopPropagation();remember();}
          if(event.key==='Tab'){
            const buttons=Array.from(modal.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')??[]);
            if(!buttons.length)return;
            if(event.shiftKey&&document.activeElement===buttons[0]){event.preventDefault();buttons[buttons.length-1].focus();}
            else if(!event.shiftKey&&document.activeElement===buttons[buttons.length-1]){event.preventDefault();buttons[0].focus();}
          }
        }}
        className="relative my-auto w-full max-w-xl rounded-[28px] border-2 border-white bg-gradient-to-b from-[#fffdf8] to-[#eef8f3] p-4 text-[#17463b] shadow-[0_28px_70px_rgba(28,72,84,.3)] sm:p-7">
        <header className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-emerald-700">İLK KEŞİF · UYGULAMALI ÖRNEK</p>
            <h2 id="ventra-tutorial-title" className="mt-1 text-2xl font-black leading-tight sm:text-3xl">
              <span aria-hidden="true">{lesson.hero} </span>{lesson.name}
            </h2>
          </div>
          <button ref={firstButton} type="button" onClick={remember}
            className="min-h-11 shrink-0 rounded-xl border border-[#d6e6e2] bg-white px-3 py-2 text-xs font-bold text-[#17463b] hover:bg-[#f1f8f4] focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-600">
            Atla ✕
          </button>
        </header>
        <p id="ventra-tutorial-help" className="mt-3 text-sm leading-relaxed text-[#4c7268] sm:text-base">{lesson.intro}</p>
        <div className="my-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            {result?'✓ Örnek tamamlandı':`Örnek ${step+1}/${lesson.steps.length}`}
          </span>
          <span className="text-xs font-semibold text-[#4c7268]">Burada puan veya yıldız kazanılmaz</span>
        </div>
        <div className="rounded-[22px] border-2 border-white bg-white/80 p-4 shadow-inner sm:p-5">
          {result?(
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <span aria-hidden="true" className="text-6xl">🌟</span>
              <h3 className="text-xl font-black">Artık hazırsın!</h3>
              <p className="max-w-sm text-sm leading-relaxed text-[#4c7268]">{lesson.completion}</p>
            </div>
          ):<>
            <p className="text-center text-base font-extrabold text-[#17463b] sm:text-lg">
              {lesson.steps[step].prompt}
            </p>
            {world==='sanctuary'&&<p className="mt-2 text-center text-sm font-bold text-emerald-700">
              {lesson.steps.slice(0,step).map(s=>s.choiceId==='cat'?'cat.':s.choiceId==='i'?'I':s.choiceId).join(' ')||'Cümleyi oluştur'}
            </p>}
            {world==='food'&&step===1&&<p className="mt-2 text-center text-3xl" aria-label="Seçilen elma">🍎 → 🧺</p>}
            <div className={`mt-4 grid gap-3 ${available.length===4?'grid-cols-2 sm:grid-cols-4':'grid-cols-3'}`}>
              {available.map(choice=>{
                const used=world==='sanctuary'&&lesson.steps.slice(0,step).some(s=>s.choiceId===choice.id);
                const target=lesson.steps[step].choiceId===choice.id;
                return <button key={choice.id} type="button" disabled={used} onClick={()=>choose(choice.id)}
                  aria-label={choice.label+' seç'}
                  className={`flex min-h-[110px] flex-col items-center justify-center gap-2 rounded-2xl border-[3px] bg-[#f8f0dd] p-2 text-center text-slate-900 transition-transform active:scale-95 focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-600 disabled:opacity-40 ${target?'first-play-target border-lime-400':'border-[#e1ece8]'}`}>
                  {choice.image?<img src={choice.image} alt="" className="h-14 w-16 object-contain" />:
                    choice.color?<span aria-hidden="true" className="h-14 w-14 rounded-full border-4 border-white shadow-md" style={{backgroundColor:choice.color}}/>:
                    <span aria-hidden="true" className="text-4xl leading-none">{choice.icon||choice.label}</span>}
                  <span className="text-sm font-black sm:text-base">{choice.label}</span>
                </button>;
              })}
            </div>
          </>}
          <p role="status" aria-live="polite" className="mt-3 min-h-6 text-center text-sm font-extrabold text-emerald-700">{feedback}</p>
        </div>
        {result?<button type="button" onClick={remember}
          className="mt-5 min-h-14 w-full rounded-2xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] px-5 py-3 text-lg font-black text-[#5b3300] shadow-[0_5px_0_#df8f0c] focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-600">
          Oyuna Başla <span aria-hidden="true">→</span>
        </button>:<p className="mt-4 text-center text-xs font-semibold text-[#4c7268]">
          Parlayan seçeneğe dokunarak örnek hareketi kendin yap. Yardım gerekirse atlayabilirsin.
        </p>}
      </section>
    </div>}
  </>;
}

/** Game + its first-play tutorial. In-game help panels register through
 * TutorialReplayContext; while one exists the floating button is hidden. */
export function FirstPlayHost({world,profileId,ready,hasPlayed,children}:Omit<FirstPlayGuideProps,'floating'|'replayRef'>&{children:React.ReactNode}){
  const replay=useRef<(()=>void)|null>(null);
  const [hosts,setHosts]=useState(0);
  const value=useMemo<TutorialReplay>(()=>({
    replay:()=>replay.current?.(),
    registerHost:()=>{setHosts(count=>count+1);return()=>setHosts(count=>Math.max(0,count-1));}
  }),[]);
  return <TutorialReplayContext.Provider value={value}>
    {children}
    <FirstPlayGuide world={world} profileId={profileId} ready={ready} hasPlayed={hasPlayed}
      floating={hosts===0} replayRef={replay}/>
  </TutorialReplayContext.Provider>;
}
