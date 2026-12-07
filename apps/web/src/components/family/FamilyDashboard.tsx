'use client';

import React from 'react';
import Link from 'next/link';
import type {PlayerProfile} from '@ventra/shared';
import {AvatarPortrait} from '../profile/AvatarPortrait';
import type {FamilyReport,FamilyWorld,FamilyWord} from '@/lib/family/familyReport';

const LEVEL_LABEL:Record<string,string>={'Pre-A1':'Yeni başlıyor','A1':'Biraz biliyor','A2':'Temel biliyor'};
const DAY_NAMES=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];

/** "bugün 14:20", "dün", "3 gün önce" — for a parent glancing at the page. */
export function whenLabel(iso:string|null,now:Date):string{
 if(!iso)return 'Henüz oynamadı';
 const then=new Date(iso);
 if(!Number.isFinite(then.getTime()))return 'Bilinmiyor';
 const start=(d:Date)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
 const days=Math.round((start(now)-start(then))/86400000);
 const time=then.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
 return days<=0?`Bugün ${time}`:days===1?`Dün ${time}`:days<7?`${days} gün önce`:then.toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
}
const percent=(part:number,whole:number)=>whole>0?Math.round(100*part/whole):null;

function Bar({value,total,tone='lime',label}:{value:number;total:number;tone?:'lime'|'amber'|'sky';label:string}){
 const width=total>0?Math.min(100,Math.round(100*value/total)):0;
 const color=tone==='amber'?'from-[#ffd968] to-[#f5a524]':tone==='sky'?'from-[#7cc8f0] to-[#2a86c5]':'from-[#8fe0a8] to-[#1b9e74]';
 return <div className="h-2.5 overflow-hidden rounded-full bg-[#e4efe9]" role="progressbar" aria-label={label}
  aria-valuemin={0} aria-valuemax={total} aria-valuenow={value}>
  <div className={`h-full rounded-full bg-gradient-to-r ${color}`} style={{width:`${width}%`}}/>
 </div>;
}
function WordChip({word}:{word:FamilyWord}){
 return <li className="flex min-h-12 items-center gap-2 rounded-2xl border border-amber-200 bg-gradient-to-b from-[#fffaf0] to-[#fff1d6] py-1.5 pl-2 pr-3 shadow-[0_2px_0_#f3d9a4]">
  <span aria-hidden="true" className="text-lg">{word.icon}</span>
  <span className="flex flex-col leading-tight">
   <span lang="en" className="text-sm font-black text-[#5b3300]">{word.en}</span>
   <span className="text-xs font-semibold text-[#8a5200]">{word.tr}</span>
  </span>
 </li>;
}
function WorldCard({world}:{world:FamilyWorld}){
 const done=world.total>0&&world.completed>=world.total;
 return <li className={`rounded-3xl border p-4 ${done?'border-emerald-200 bg-gradient-to-br from-[#f1fbf5] to-[#e2f6ea]':'border-[#e3efe9] bg-white'}`}>
  <div className="flex items-center gap-3">
   <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eef6f2] text-2xl shadow-[inset_0_0_0_1px_#dcebe4]">{world.icon}</span>
   <div className="min-w-0 flex-1">
    <h4 className="truncate text-sm font-black text-[#17463b]">{world.label}</h4>
    <p className="text-xs font-semibold text-[#4c7268]">{world.completed}/{world.total} görev{done?<span className="font-black text-[#1b7d63]"> · tamamlandı ✓</span>:''}</p>
   </div>
  </div>
  <div className="mt-3"><Bar value={world.completed} total={world.total} label={`${world.label} görev ilerlemesi`}/></div>
  {world.discovered!==undefined&&<p className="mt-2 text-xs text-[#4c7268]">
   {world.discovered} kelime keşfetti{world.due?<span className="font-bold text-[#9a5a00]"> · {world.due} tekrar bekliyor</span>:''}
  </p>}
 </li>;
}

export function FamilyDashboard({profile,profiles,report,now,onSelect,onOpenCloud}:{
 profile:PlayerProfile;profiles:PlayerProfile[];report:FamilyReport;now:Date;
 onSelect:(id:string)=>void;onOpenCloud:()=>void;
}){
 const answered=report.independentAnswers+report.assistedAnswers;
 const independentShare=percent(report.independentAnswers,answered);
 const activeCount=report.activeDays.filter(Boolean).length;
 const nextTone=report.next.kind==='review'?'from-[#fff8e8] via-[#fff1d6] to-[#ffe9cf] border-amber-200':
  report.next.kind==='celebrate'?'from-[#f1fbf5] to-[#dff4e7] border-emerald-200':
  'from-[#eef8ff] via-[#eaf7f1] to-[#f3fbe9] border-[#cfe3f2]';
 const nextIcon=report.next.kind==='review'?'🔁':report.next.kind==='celebrate'?'🎉':'🧭';
 return <div className="space-y-6">
  {profiles.length>1&&<nav aria-label="Çocuklar" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
   {profiles.map(p=><button key={p.id} type="button" onClick={()=>onSelect(p.id)} aria-pressed={p.id===profile.id}
    className={`flex min-h-14 shrink-0 items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1b7d63]
     ${p.id===profile.id?'border-[#1b9e74] bg-[#e9f7f0] shadow-[0_3px_0_#bfe3d2]':'border-[#e3efe9] bg-white/85 hover:bg-white'}`}>
    <AvatarPortrait id={p.avatarId} size={40} className="h-10 w-10 rounded-xl"/>
    <span className="flex flex-col leading-tight"><span className="text-sm font-black text-[#17463b]">{p.nickname}</span>
     <span className="text-xs text-[#4c7268]">{p.gradeLevel?`${p.gradeLevel}. sınıf`:'Sınıf seçilmedi'}</span></span>
   </button>)}
  </nav>}

  <section aria-labelledby="family-child-name" className="relative overflow-hidden rounded-[2rem] border-[3px] border-white bg-gradient-to-br from-[#fffdf8] via-[#f3fbf6] to-[#e7f4fb] p-5 shadow-[0_20px_46px_rgba(28,72,84,.16),0_0_0_1px_#dcebe4] sm:p-7">
   <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#fff0b8]/70 blur-3xl"/>
   <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#cdeedd]/70 blur-3xl"/>
   <div className="relative flex flex-wrap items-center gap-4 sm:gap-6">
    <AvatarPortrait id={profile.avatarId} size={96} className="h-20 w-20 rounded-3xl shadow-[0_0_0_4px_#fff,0_10px_22px_rgba(28,72,84,.2)] sm:h-24 sm:w-24"/>
    <div className="min-w-0 flex-1">
     <p className="text-xs font-black uppercase tracking-[.18em] text-[#1b7d63]">İngilizce karnesi</p>
     <h2 id="family-child-name" className="mt-1 truncate text-3xl font-black tracking-tight text-[#17463b] sm:text-4xl">{profile.nickname}</h2>
     <ul className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[#36594f]" aria-label="Profil bilgileri">
      <li className="rounded-full border border-[#dcebe4] bg-white px-3 py-1.5">{profile.gradeLevel?`${profile.gradeLevel}. sınıf`:'Sınıf seçilmedi'}</li>
      <li className="rounded-full border border-[#dcebe4] bg-white px-3 py-1.5">{LEVEL_LABEL[profile.englishLevel??'Pre-A1']} · {profile.englishLevel??'Pre-A1'}</li>
      <li className="rounded-full border border-[#dcebe4] bg-white px-3 py-1.5">Son oyun: {whenLabel(report.lastPlayedAt,now)}</li>
      <li className={`rounded-full px-3 py-1.5 border ${profile.isCloudSynced?'border-emerald-200 bg-emerald-50 text-[#14684f]':'border-amber-200 bg-amber-50 text-[#8a5200]'}`}>
       {profile.isCloudSynced?'☁️ Bulutta yedekli':'📱 Yalnızca bu cihazda'}</li>
     </ul>
    </div>
   </div>
   <dl className="relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {[
     {icon:'⭐',tint:'bg-[#fff1c7]',label:'Yıldız',value:String(report.stars),sub:'tamamlanan görevlerden'},
     {icon:'🏆',tint:'bg-[#ffe6d2]',label:'Görev',value:`${report.completedMissions}/${report.totalMissions}`,sub:`${report.garden.length+report.islands.length} dünyada`},
     {icon:'📚',tint:'bg-[#dff1fb]',label:'Kelime',value:String(report.wordsDiscovered),sub:`keşfetti · ${report.wordsStrong} güçlü`},
     {icon:'🎯',tint:'bg-[#dcf5e6]',label:'Yardımsız doğru',value:independentShare===null?'—':`%${independentShare}`,sub:answered?`${answered} cevap içinde`:'henüz soru cevaplamadı'}
    ].map(k=><div key={k.label} className="rounded-2xl border border-[#e3efe9] bg-white/90 p-4 shadow-[0_4px_12px_rgba(28,72,84,.06)]">
     <dt className="flex items-center gap-2 text-xs font-black text-[#4c7268]"><span aria-hidden="true" className={`grid h-8 w-8 place-items-center rounded-xl text-base ${k.tint}`}>{k.icon}</span>{k.label}</dt>
     <dd className="mt-2 text-3xl font-black tabular-nums text-[#17463b]">{k.value}</dd>
     <dd className="mt-1 text-xs text-[#5d7a72]">{k.sub}</dd>
    </div>)}
   </dl>
   <div className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-[#e3efe9] bg-white/70 px-4 py-3">
    <p className="text-sm font-bold text-[#17463b]">Son 7 gün: <span className="text-[#1b7d63]">{activeCount} gün oynadı</span></p>
    <ol className="flex gap-1.5" aria-label="Son yedi günün oyun günleri">
     {report.activeDays.map((on,i)=>{
      const day=new Date(now);day.setDate(now.getDate()-(6-i));
      const name=DAY_NAMES[day.getDay()];
      return <li key={i} className="flex flex-col items-center gap-1" aria-label={`${name}: ${on?'oynadı':'oynamadı'}`}>
       <span aria-hidden="true" className={`h-7 w-7 rounded-lg ${on?'bg-gradient-to-br from-[#8fe0a8] to-[#1b9e74] shadow-[0_3px_0_#14805d]':'bg-[#e4efe9]'}`}/>
       <span aria-hidden="true" className="text-xs font-semibold text-[#4c7268]">{name}</span>
      </li>;
     })}
    </ol>
   </div>
  </section>

  <section aria-labelledby="family-next" className={`relative flex flex-wrap items-center gap-4 overflow-hidden rounded-[2rem] border bg-gradient-to-br p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:flex-nowrap sm:gap-5 sm:p-6 ${nextTone}`}>
   <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-3xl shadow-[0_0_0_3px_#ffffffb0,0_6px_14px_rgba(28,72,84,.12)]">{nextIcon}</span>
   <div className="min-w-0 flex-1">
   <p className="text-xs font-black uppercase tracking-[.16em] text-[#1b7d63]">Sıradaki adım</p>
   <h3 id="family-next" className="mt-1 text-xl font-black text-[#17463b] sm:text-2xl">{report.next.title}</h3>
   <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#36594f]">{report.next.detail}</p>
   </div>
   <Link href="/kids" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-2xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] px-5 text-sm font-black text-[#5b3300] shadow-[0_4px_0_#df8f0c,0_10px_20px_rgba(223,143,12,.22)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1b7d63] active:translate-y-0.5">
    Oyuna Git <span aria-hidden="true">→</span>
   </Link>
  </section>

  <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
   <section aria-labelledby="family-garden" className="rounded-[2rem] border border-[#e3efe9] bg-[#fffdf8] p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:p-6">
    <h3 id="family-garden" className="text-lg font-black text-[#17463b]">🌱 Kelime Bahçesi</h3>
    <p className="mt-1 text-sm text-[#4c7268]">Altı dünyanın görevleri ve keşfettiği İngilizce kelimeler.</p>
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">{report.garden.map(w=><WorldCard key={w.id} world={w}/>)}</ul>
   </section>
   <div className="space-y-6">
    <section aria-labelledby="family-review" className="rounded-[2rem] border border-[#e3efe9] bg-[#fffdf8] p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:p-6">
     <h3 id="family-review" className="text-lg font-black text-[#17463b]">🔁 Tekrar listesi</h3>
     {report.due.length===0?<p className="mt-2 text-sm leading-relaxed text-[#4c7268]">
      Şu an tekrar zamanı gelen kelime yok. Yeni kelimeler keşfettikçe oyunlar onları uygun zamanda yeniden sorar.
     </p>:<>
      <p className="mt-1 text-sm text-[#4c7268]">Evde birlikte söyleyebileceğiniz kelimeler; Türkçesi altında.</p>
      <ul className="mt-4 flex flex-wrap gap-2">{report.due.slice(0,12).map(w=><WordChip key={w.domain+':'+w.id} word={w}/>)}</ul>
      {report.due.length>12&&<p className="mt-3 text-xs text-[#4c7268]">ve {report.due.length-12} kelime daha</p>}
     </>}
    </section>
    <section aria-labelledby="family-skills" className="rounded-[2rem] border border-[#e3efe9] bg-[#fffdf8] p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:p-6">
     <h3 id="family-skills" className="text-lg font-black text-[#17463b]">🧭 Beceri dengesi</h3>
     <p className="mt-1 text-sm text-[#4c7268]">İlk denemede ve yardım almadan verilen doğru cevaplar.</p>
     <ul className="mt-4 space-y-4">{report.skills.map(s=>{
      const share=percent(s.independent,s.attempts);
      return <li key={s.id}>
       <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-black text-[#17463b]">{s.label}</span>
        <span className="text-sm font-black tabular-nums text-[#2a6fa8]">{share===null?'—':`%${share}`}</span>
       </div>
       <p className="mb-2 text-xs text-[#4c7268]">{s.hint}{s.attempts?` · ${s.attempts} deneme`:' · henüz deneme yok'}</p>
       <Bar value={s.independent} total={Math.max(1,s.attempts)} tone="sky" label={`${s.label} yardımsız doğru oranı`}/>
      </li>;
     })}</ul>
    </section>
   </div>
  </div>

  <section aria-labelledby="family-islands" className="rounded-[2rem] border border-[#e3efe9] bg-[#fffdf8] p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:p-6">
   <h3 id="family-islands" className="text-lg font-black text-[#17463b]">🏝️ Diğer adalar</h3>
   <p className="mt-1 text-sm text-[#4c7268]">Cümle, hikâye, konuşma ve yazı görevleri.</p>
   <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{report.islands.map(w=><WorldCard key={w.id} world={w}/>)}</ul>
  </section>

  <section aria-labelledby="family-recent" className="rounded-[2rem] border border-[#e3efe9] bg-[#fffdf8] p-5 shadow-[0_12px_30px_rgba(28,72,84,.08)] sm:p-6">
   <h3 id="family-recent" className="text-lg font-black text-[#17463b]">🕘 Son oyunlar</h3>
   {report.recent.length===0?<p className="mt-2 text-sm text-[#4c7268]">Henüz tamamlanmış bir İngilizce oyun yok.</p>:
   <ul className="mt-4 divide-y divide-[#e3efe9]">{report.recent.map((r,i)=><li key={i} className="flex min-h-14 items-center gap-3 py-2">
    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef6f2] text-xl">{r.icon}</span>
    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-[#17463b]">{r.title}</span>
     <span className="block text-xs text-[#4c7268]">{whenLabel(r.timestamp,now)}</span></span>
    {r.stars!==undefined&&<span className="shrink-0 text-sm font-black" aria-label={`${r.stars} yıldız`}>{'⭐'.repeat(Math.max(0,Math.min(3,r.stars)))}</span>}
   </li>)}</ul>}
  </section>

  <details className="group rounded-[2rem] border border-[#e3efe9] bg-white/70 p-5 sm:p-6">
   <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl text-base font-black text-[#17463b] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#1b7d63]">
    Bu karne nasıl hazırlanıyor? <span aria-hidden="true" className="text-[#1b7d63] transition group-open:rotate-180">⌄</span>
   </summary>
   <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4c7268]">
    <li>Yalnızca oyunlarda verilen cevaplardan hazırlanır; bir seviye sınavı değildir.</li>
    <li>“Yardımsız doğru”, ilk denemede ve ipucu, yazılı destek ya da sesli yardım kullanmadan verilen doğru cevaptır.</li>
    <li>Bir kelime “güçlü” sayılmadan önce farklı günlerde birkaç kez doğru cevaplanmalıdır; unutulmaya başlayınca tekrar listesine döner.</li>
    <li>Kayıtlar bu cihazda tutulur. Ses kaydı ya da çocuğun yazdığı metin saklanmaz. İsterseniz “Yedekleme” ile ilerlemeyi aile hesabınıza bağlayabilirsiniz.</li>
   </ul>
   <button type="button" onClick={onOpenCloud}
    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#d6e7df] bg-white px-4 text-sm font-bold text-[#17463b] hover:bg-[#f3faf6] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#1b7d63]">☁️ Yedekleme ve hesap</button>
  </details>
 </div>;
}
