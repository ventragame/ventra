'use client';

import React,{useCallback,useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import type {PlayerProfile} from '@ventra/shared';
import {getProgressRepository} from '../../lib/progress';
import {loadFamilyReport,type FamilyReport} from '../../lib/family/familyReport';
import {ParentalGateModal} from '../../components/profile/ParentalGateModal';
import {AdultAccountModal} from '../../components/profile/AdultAccountModal';
import {FamilyDashboard} from '../../components/family/FamilyDashboard';

/** The family panel shows a child's records and the account tools: an adult
 * opens it once per browser session (30 minutes), never the child by accident.
 * Going back to the game locks it again, so the browser's back button cannot
 * reopen it for a child. */
const GATE_KEY='ventra:family-panel:unlocked-at';
const GATE_MS=30*60*1000;
function gateStillOpen():boolean{
 try{const at=Number(window.sessionStorage.getItem(GATE_KEY));return Number.isFinite(at)&&at>0&&Date.now()-at<GATE_MS;}
 catch{return false;}
}
function rememberGate(){try{window.sessionStorage.setItem(GATE_KEY,String(Date.now()));}catch{/* private mode: ask again next time */}}
function forgetGate(){try{window.sessionStorage.removeItem(GATE_KEY);}catch{/* nothing stored */}}

export default function FamilyPanelPage(){
 const router=useRouter();
 // checking → (ask → open) | open: nothing about a child renders before 'open'.
 const [gate,setGate]=useState<'checking'|'ask'|'open'>('checking');
 const unlocked=gate==='open';
 const [profiles,setProfiles]=useState<PlayerProfile[]>([]);
 const [selectedId,setSelectedId]=useState<string|null>(null);
 const [report,setReport]=useState<FamilyReport|null>(null);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [cloudOpen,setCloudOpen]=useState(false);
 const [now,setNow]=useState(()=>new Date());
 const request=useRef(0);

 useEffect(()=>{setGate(gateStillOpen()?'open':'ask');},[]);

 const loadProfiles=useCallback(async()=>{
  const repo=getProgressRepository();
  const [all,active]=await Promise.all([repo.getAllProfiles(),repo.getActiveProfile()]);
  setProfiles(all);
  setSelectedId(old=>old&&all.some(p=>p.id===old)?old:active?.id??all[0]?.id??null);
  if(all.length===0)setLoading(false);
 },[]);
 useEffect(()=>{
  if(!unlocked)return;
  loadProfiles().catch(err=>{console.error('Aile paneli profilleri okunamadı',err);setError('Çocuk profilleri okunamadı.');setLoading(false);});
 },[unlocked,loadProfiles]);

 const profile=profiles.find(p=>p.id===selectedId)??null;
 useEffect(()=>{
  if(!unlocked||!profile)return;
  const id=++request.current;
  const at=new Date();
  setLoading(true);setError('');
  loadFamilyReport(getProgressRepository(),profile,at)
   .then(next=>{if(id===request.current){setReport(next);setNow(at);}})
   .catch(err=>{console.error('Aile karnesi hazırlanamadı',err);if(id===request.current)setError('Karne hazırlanamadı. Sayfayı yenileyip tekrar deneyin.');})
   .finally(()=>{if(id===request.current)setLoading(false);});
 },[unlocked,profile]);

 // Every way back to the game (header, dashboard, logo) locks the panel again.
 const lockOnLeave=(event:React.MouseEvent)=>{
  const href=(event.target as HTMLElement).closest('a[href]')?.getAttribute('href');
  if(href==='/kids'||href==='/')forgetGate();
 };

 return <div onClickCapture={lockOnLeave} className="min-h-[100dvh] bg-[linear-gradient(168deg,#d3efff_0%,#ddf6e6_48%,#fff4dc_100%)] text-[#17463b]">
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
   <div className="absolute -left-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-white/60 blur-3xl"/>
   <div className="absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[#fff2b8]/50 blur-3xl"/>
  </div>
  <header className="relative z-30 border-b sm:sticky sm:top-0 border-[#e3efe9] bg-[#fffdf8]/85 shadow-[0_6px_20px_rgba(28,72,84,.06)] backdrop-blur-xl" style={{paddingTop:'env(safe-area-inset-top)'}}>
   <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
    <Link href="/" className="flex min-h-11 items-center gap-3 rounded-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1b7d63]">
     <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8fe0a8] to-[#1b9e74] text-xl shadow-[0_0_0_3px_#fff,0_6px_14px_rgba(27,125,99,.28)]">🛡️</span>
     <span className="leading-tight"><span className="block text-sm font-black tracking-[.18em] text-[#1b7d63]">VENTRA</span>
      <span className="block text-base font-black text-[#17463b]">Aile Paneli</span></span>
    </Link>
    {unlocked&&<nav aria-label="Aile paneli bağlantıları" className="flex flex-wrap items-center gap-2">
     <button type="button" onClick={()=>setCloudOpen(true)} className="min-h-11 rounded-xl border border-[#d6e7df] bg-white/85 px-3 text-sm font-bold text-[#17463b] hover:bg-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#1b7d63]">☁️ Yedekleme</button>
     <Link href="/school" className="flex min-h-11 items-center rounded-xl border border-[#d6e7df] bg-white/85 px-3 text-sm font-bold text-[#17463b] hover:bg-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#1b7d63]">🏫 Okul</Link>
     <Link href="/kids" className="flex min-h-11 items-center rounded-xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] px-4 text-sm font-black text-[#5b3300] shadow-[0_3px_0_#df8f0c] hover:brightness-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1b7d63]">🏝️ Oyuna Dön</Link>
    </nav>}
   </div>
  </header>
  <main className="relative mx-auto max-w-6xl px-4 pb-16 pt-6" style={{paddingBottom:'max(64px,env(safe-area-inset-bottom))'}}>
   {gate==='ask'&&<h1 className="sr-only">Aile Paneli</h1>}
   {unlocked&&<>
    <h1 className="sr-only">Aile Paneli</h1>
    {error&&<p role="alert" className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-900">⚠️ {error}</p>}
    {!error&&profiles.length===0&&!loading&&<section className="mx-auto mt-6 max-w-xl rounded-[2rem] border-[3px] border-white bg-gradient-to-b from-[#fffdf8] to-[#f3fbf6] p-8 text-center shadow-[0_20px_46px_rgba(28,72,84,.16),0_0_0_1px_#dcebe4]">
     <div aria-hidden="true" className="text-5xl">🏝️</div>
     <h2 className="mt-4 text-2xl font-black text-[#17463b]">Henüz çocuk profili yok</h2>
     <p className="mt-2 text-sm leading-relaxed text-[#4c7268]">Çocuğunuz Ventra Kids'te bir takma ad ve avatar seçtiğinde karnesi burada görünür. Gerçek ad gerekmez.</p>
     <Link href="/kids" className="mt-5 inline-flex min-h-12 items-center rounded-xl border-2 border-[#fff3c2] bg-gradient-to-b from-[#ffd968] to-[#ffbd2e] px-5 font-black text-[#5b3300] shadow-[0_4px_0_#df8f0c] hover:brightness-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1b7d63]">Ventra Kids'e Git →</Link>
    </section>}
    {profile&&report&&<FamilyDashboard profile={profile} profiles={profiles} report={report} now={now}
     onSelect={id=>setSelectedId(id)} onOpenCloud={()=>setCloudOpen(true)}/>}
    {loading&&profiles.length>0&&!report&&<p role="status" className="mx-auto mt-10 flex w-fit items-center gap-3 rounded-full border border-[#e3efe9] bg-[#fffdf8] px-5 py-3 text-sm font-bold text-[#4c7268] shadow-[0_8px_20px_rgba(28,72,84,.1)]"><span aria-hidden="true" className="h-3 w-3 animate-pulse rounded-full bg-[#5fd0a5] motion-reduce:animate-none"/>Karne hazırlanıyor…</p>}
   </>}
  </main>
  {gate==='ask'&&<ParentalGateModal isOpen
   title="Aile Paneli"
   description="Bu sayfa ebeveynler içindir: çocuğunun İngilizce karnesi ve hesap ayarları."
   confirmLabel="Paneli Aç"
   onClose={()=>router.push('/kids')}
   onSuccess={()=>{rememberGate();setGate('open');}}/>}
  {cloudOpen&&<AdultAccountModal isOpen showReportLink={false} onClose={()=>setCloudOpen(false)}
   onSyncCompleted={()=>{void loadProfiles();}}/>}
 </div>;
}
