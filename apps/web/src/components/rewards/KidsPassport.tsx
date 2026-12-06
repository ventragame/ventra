'use client';

import React,{useCallback,useEffect,useRef,useState} from 'react';
import {
  COSMETICS,DAILY_GOALS, WORLD_GAMES,type CosmeticId,type CosmeticGroup,type DailyGoal
} from '@/lib/rewards/economyEngine';
import {
  claimQuest,economyErrorMessage,getPassport,purchaseCosmetic,setEquipped,type PassportSnapshot
} from '@/lib/rewards/economyRepository';
import {getProgressRepository} from '@/lib/progress';
import {CosmeticArtwork} from './CosmeticArtwork';
import {AvatarPortrait} from '../profile/AvatarPortrait';

type Tab='passport'|'quests'|'shop';
type Props={
  profileId:string;nickname:string;avatarId:string;gradeLevel:number|null;
  englishLevel:string;onClose:()=>void;onChanged?:()=>void;
};
export function KidsPassport({profileId,nickname,avatarId,gradeLevel,englishLevel,onClose,onChanged}:Props){
  const closeButton=useRef<HTMLButtonElement>(null);
  const [tab,setTab]=useState<Tab>('passport');
  const [snapshot,setSnapshot]=useState<PassportSnapshot|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const [notice,setNotice]=useState('');
  const refresh=useCallback(async()=>{
    const current=await getPassport(getProgressRepository(),profileId);
    setSnapshot(current);return current;
  },[profileId]);
  useEffect(()=>{
    let alive=true;
    setSnapshot(null);setError(null);setNotice('');
    getPassport(getProgressRepository(),profileId).then(x=>{if(alive)setSnapshot(x)})
      .catch(e=>{console.error('P5 passport could not load',e);
        if(alive)setError('Pasaport açılamadı. Oyun kayıtlarını değiştirmeden tekrar dene.');});
    return()=>{alive=false;};
  },[profileId]);
  const perform=async(task:()=>Promise<unknown>,message:string)=>{
    if(busy)return;
    setBusy(true);setError(null);
    try{await task();await refresh();setNotice(message);onChanged?.();}
    catch(e){console.error('P5 economy action rejected',e);
      setError(economyErrorMessage(e));
      // A stale passport (e.g. open past midnight) shows the current day again.
      void refresh().catch(()=>{});}
    finally{setBusy(false);}
  };
  useEffect(()=>{
    closeButton.current?.focus({preventScroll:true});
    const handleKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){event.preventDefault();event.stopPropagation();onClose();}
    };
    document.addEventListener('keydown',handleKey,true);
    return()=>document.removeEventListener('keydown',handleKey,true);
  },[onClose]);
  const equipment=snapshot?.economy.equipped??{};
  const hat=COSMETICS.find(c=>c.id===equipment.hat);
  const badge=COSMETICS.find(c=>c.id===equipment.badge);
  const aura=COSMETICS.find(c=>c.id===equipment.aura);
  const complete=snapshot?.completed??0;
  const all=WORLD_GAMES.reduce((sum,w)=>sum+w.count,0);
  return <div role="dialog" aria-modal="true" aria-label="Ventra Maceracı Pasaportu"
    className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-gradient-to-b from-[#d3efff] via-[#ddf6e6] to-[#fff2d6] p-3 text-[#17463b] sm:p-6"
    style={{paddingTop:'max(16px,env(safe-area-inset-top))',paddingBottom:'max(24px,env(safe-area-inset-bottom))'}}>
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-28 -top-40 h-96 w-96 rounded-full bg-white/70 blur-3xl"/>
      <div className="absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl"/>
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl"/>
    </div>
    <div className="mx-auto max-w-5xl">
      <header className="flex items-center justify-between gap-2 pb-5">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[.22em] text-[#1b7d63]">Ventra Kids • Kaşif Kartı</div>
          <h1 className="mt-1 text-xl font-black sm:text-3xl">✨ Maceracı Pasaportu</h1>
        </div>
        <button ref={closeButton} onClick={onClose} className="min-h-12 rounded-2xl border-2 border-[#dcebe4] bg-white px-4 text-sm font-black text-[#17463b] shadow-[0_4px_0_#dde6e8] hover:bg-[#f1f8f4]">
          ✕ Kapat
        </button>
      </header>
      {error&&<div role="alert" className="mb-4 rounded-xl border-2 border-rose-200 bg-rose-50 p-3 text-sm font-bold text-rose-900">{error}</div>}
      {notice&&<div role="status" className="mb-4 rounded-xl border-2 border-[#bfe6d2] bg-[#e6f6ee] p-3 text-sm font-bold text-[#17604c]">{notice}</div>}
      {!snapshot?<div className="rounded-3xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] p-10 text-center font-bold">
        <p role="status">Pasaport ve koleksiyon bilgileri hazırlanıyor…</p>
        {error&&<button className="mt-4 rounded-xl bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] text-[#5b3300] shadow-[0_4px_0_#df8f0c] px-5 py-3 font-black" onClick={()=>void perform(refresh,'Pasaport güncellendi')}>Tekrar dene</button>}
      </div>:<>
        <section className="relative overflow-hidden rounded-[28px] border-[3px] border-white bg-gradient-to-br from-[#fffdf8] via-[#fff6dd] to-[#e9f7ef] p-4 shadow-[0_18px_40px_rgba(28,72,84,.16)] sm:p-6">
          <div className="absolute right-2 top-0 text-8xl opacity-10" aria-hidden="true">✦</div>
          <div className="relative flex flex-wrap items-center gap-4">
            <div aria-label="Kişiselleştirilmiş maceracı avatarın"
              className={`relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[26px] border-[3px] border-white bg-gradient-to-br from-[#dff8e6] to-[#d6ecff] text-5xl shadow-xl sm:h-28 sm:w-28 ${aura?'shadow-yellow-200/60':''}`}>
              <AvatarPortrait id={avatarId} size={110} className="h-full w-full rounded-[24px]"/>
              {hat&&<span aria-label={hat.name} className="absolute -right-3 -top-4"><CosmeticArtwork id={hat.id} size={42}/></span>}
              {badge&&<span aria-label={badge.name} className="absolute -bottom-2 -right-2"><CosmeticArtwork id={badge.id} size={35}/></span>}
              {aura&&<span aria-label={aura.name} className="absolute -bottom-3 -left-3"><CosmeticArtwork id={aura.id} size={37}/></span>}
            </div>
            <div className="min-w-[160px] flex-1">
              <p className="text-xs font-black uppercase tracking-[.12em] text-[#1b7d63]">Ventra Kaşifi</p>
              <h2 className="mt-1 text-2xl font-black sm:text-3xl">{nickname}</h2>
              <p className="mt-1 text-xs font-semibold text-[#4c7268]">{gradeLevel?`${gradeLevel}. sınıf`:'Sınıf belirtilmedi'} • {englishLevel}</p>
              <p className="mt-2 text-xs font-bold text-[#4c7268]">{complete}/{all} bölüm keşfedildi</p>
              <div className="mt-2 h-2 max-w-sm overflow-hidden rounded-full bg-[#e2ebe6]" aria-label="Genel ilerleme">
                <div className="h-full rounded-full bg-gradient-to-r from-[#5fd0a5] via-[#9be37b] to-[#ffd35a]" style={{width:`${100*complete/all}%`}}/>
              </div>
            </div>
            <div className="flex min-w-[115px] gap-2 sm:gap-3">
              <div className="rounded-xl border-2 border-white bg-white/90 px-3 py-3 text-center shadow-[0_6px_14px_rgba(28,72,84,.10)]">
                <span className="block text-lg">⭐</span><strong className="text-xl text-[#b97900]">{snapshot.totalStars}</strong>
                <span className="block text-xs font-bold text-[#4c7268]">Yıldız</span>
              </div>
              <div className="rounded-xl border-2 border-white bg-white/90 px-3 py-3 text-center shadow-[0_6px_14px_rgba(28,72,84,.10)]">
                <span className="block text-lg">🪙</span><strong className="text-xl text-[#b97900]">{snapshot.balance}</strong>
                <span className="block text-xs font-bold text-[#4c7268]">Ventra Coin</span>
              </div>
            </div>
          </div>
        </section>
        <nav aria-label="Pasaport menüsü" className="my-4 grid grid-cols-3 gap-2">
          {([
            ['passport','🏅 Pasaport'],['quests','🗺️ Günlük Görev'],['shop','🎁 Koleksiyon']
          ] as [Tab,string][]).map(([id,name])=><button key={id} onClick={()=>{setTab(id);setNotice('');}}
            aria-pressed={tab===id} className={`min-h-12 rounded-xl border px-2 py-3 text-xs font-extrabold sm:text-sm
              ${tab===id?'border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] text-[#5b3300] shadow-[0_4px_0_#df8f0c]':'border-white bg-white/80 text-[#17463b] hover:bg-white'}`}>{name}</button>)}
        </nav>
        {tab==='passport'&&<div className="space-y-4">
          <section className="grid gap-3 sm:grid-cols-4">
            {[
              {icon:'🐾',label:'Keşfedilen Hayvan',value:snapshot.learned.animals},
              {icon:'🎨',label:'Keşfedilen Renk',value:snapshot.learned.colors},
              {icon:'🔢',label:'Keşfedilen Sayı',value:snapshot.learned.numbers},
              {icon:'🍎',label:'Keşfedilen Yiyecek',value:snapshot.learned.food},
              {icon:'🏡',label:'Aile & Ev Kelimeleri',value:snapshot.learned.family},
              {icon:'✨',label:'Tapınakta Keşfedilen',value:snapshot.learned.temple}
            ].map(x=><div key={x.label} className="flex items-center gap-3 rounded-xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] px-4 py-3">
              <span className="text-2xl">{x.icon}</span><div>
                <strong className="block text-xl text-[#1b7d63]">{x.value}</strong>
                <span className="text-xs font-semibold text-[#4c7268]">{x.label}</span>
              </div>
            </div>)}
          </section>
          <section className="grid gap-3 sm:grid-cols-3">
            {snapshot.worldStats.map(world=><article key={world.id}
              className="rounded-2xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] p-4">
              <div className="text-3xl">{world.icon}</div>
              <h3 className="mt-2 font-black">{world.label}</h3>
              <p className="mt-1 text-sm font-bold text-[#4c7268]">{world.completed}/{world.total} görev</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e2ebe6]">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300"
                  style={{width:`${100*world.completed/world.total}%`}}/>
              </div>
            </article>)}
          </section>
          <div className="rounded-2xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] p-4">
            <h3 className="font-black">🏆 Koleksiyon Rozetlerim</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {snapshot.worldStats.map(world=><span key={world.id}
                className={`rounded-xl border px-3 py-2 text-xs font-bold ${world.completed===world.total?'border-[#bfe6d2] bg-[#e6f6ee] text-[#17604c]':'border-[#e3ece8] bg-[#f3f5f4] text-[#6b8079]'}`}>
                {world.completed===world.total?'🏅':'🔒'} {world.label}
              </span>)}
            </div>
            <p className="mt-3 text-xs text-[#4c7268]">Yıldızlar başarı kaydıdır, harcanmaz. Coin yalnızca kozmetik eşyalar içindir.</p>
          </div>
        </div>}
        {tab==='quests'&&<section className="rounded-3xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-black">🧭 Bugünün Maceraları</h3>
            <span className="text-xs font-bold text-[#4c7268]">{snapshot.day}</span>
          </div>
          <p className="mt-2 text-sm text-[#4c7268]">İstediğin dünyada görevleri tamamla. Günlük seri baskısı veya kaçırma cezası yok.</p>
          <div className="mt-4 space-y-3">
            {snapshot.daily.map(goal=><div key={goal.id} className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-white bg-white/90 p-3">
              <span className="text-2xl" aria-hidden="true">🗺️</span>
              <div className="min-w-[130px] flex-1">
                <h4 className="text-sm font-black">{goal.title}</h4>
                <p className="text-xs text-[#4c7268]">{goal.progress}/{goal.required} görev • 🪙 +{goal.coins}</p>
                <div className="mt-2 h-1.5 max-w-xs overflow-hidden rounded-full bg-[#e2ebe6]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#5fd0a5] to-[#9be37b]" style={{width:`${100*goal.progress/goal.required}%`}}/>
                </div>
              </div>
              <button disabled={busy||!goal.eligible||goal.claimed}
                className="min-h-11 rounded-xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] text-[#5b3300] shadow-[0_4px_0_#df8f0c] px-4 text-xs font-black disabled:cursor-not-allowed disabled:border-[#e3ece8] disabled:bg-none disabled:bg-[#eef2f0] disabled:text-[#6b8079] disabled:shadow-none"
                onClick={()=>void perform(()=>claimQuest(getProgressRepository(),profileId,goal.id),`🪙 +${goal.coins} coin kazandın!`)}>
                {goal.claimed?'✓ Alındı':goal.eligible?'Ödülü Al':'Görev Bekliyor'}
              </button>
            </div>)}
          </div>
        </section>}
        {tab==='shop'&&<section className="rounded-3xl border-2 border-white bg-[#fffdf8]/90 shadow-[0_8px_20px_rgba(28,72,84,.10)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black">🎁 Koleksiyon Dükkânı</h3>
              <p className="mt-1 text-xs font-semibold text-[#4c7268]">Şapka, rozet ve avatar ışıltılarını coin ile aç.</p>
            </div>
            <div className="rounded-xl border-2 border-[#ffe08a] bg-[#fff8e1] px-4 py-2 text-sm font-black text-[#8a5200]">🪙 {snapshot.balance}</div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {COSMETICS.map(item=>{
              const owned=snapshot.economy.owned.includes(item.id),equipped=equipment[item.group]===item.id;
              return <article key={item.id} className="flex flex-col items-center rounded-2xl border-2 border-white bg-gradient-to-b from-[#fffdf8] to-[#f1f8f4] p-3 text-center shadow-[0_8px_18px_rgba(28,72,84,.10)]">
                <div className="flex min-h-24 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#e6f6ee] to-[#eaf2ff]" aria-hidden="true"><CosmeticArtwork id={item.id} size={90}/></div>
                <h4 className="mt-2 min-h-10 text-xs font-black sm:text-sm">{item.name}</h4>
                <p className="mb-3 text-xs font-bold text-[#b97900]">{owned?'Koleksiyonda':`🪙 ${item.price}`}</p>
                <button disabled={busy||equipped||(!owned&&snapshot.balance<item.price)}
                  className="mt-auto min-h-11 w-full rounded-xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] text-[#5b3300] shadow-[0_4px_0_#df8f0c] px-2 text-xs font-black disabled:cursor-not-allowed disabled:border-[#e3ece8] disabled:bg-none disabled:bg-[#eef2f0] disabled:text-[#6b8079] disabled:shadow-none"
                  onClick={()=>void perform(
                    owned?()=>setEquipped(profileId,item.id,item.group):()=>purchaseCosmetic(profileId,item.id),
                    owned?'Kozmetik karakterine uygulandı!':'Koleksiyonuna eklendi!'
                  )}>{equipped?'✓ Takılı':owned?'Kullan':snapshot.balance>=item.price?'Coin ile Aç':'Coin Biriktir'}</button>
              </article>;
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#4c7268]">
            Bu dükkân yalnızca oyun içinde kazanılan Ventra Coin kullanır. Gerçek parayla satın alma henüz etkin değil.
            Öğrenme görevleri ücretsiz erişilebilir kalır.
          </p>
        </section>}
        <footer className="mt-5 rounded-xl border-2 border-white bg-white/70 p-3 text-xs font-semibold leading-relaxed text-[#4c7268]">
          Çevrimdışı ödüller bu cihazdaki profile kaydedilir. Farklı cihazlarda güvenilir coin eşitlemesi ve
          ebeveyn onaylı ödeme doğrulaması tamamlanmadan gerçek ücretli coin bakiyesi oluşturulmaz.
        </footer>
      </>}
    </div>
  </div>;
}
