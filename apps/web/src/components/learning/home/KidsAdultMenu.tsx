'use client';
/**
 * Kids home V2: grown-up tools live behind one button, so the child's top bar
 * only shows their avatar, stars, passport and sound. "Ebeveyn & Bulut" still
 * opens through the parental gate (the page decides what each item does).
 */
import React,{useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {soundService} from '@/lib/audio/SoundService';

type Props={
 onOpenJourney:()=>void;
 onOpenMode:()=>void;
 onOpenParent:()=>void;
 /** Desktop shows "Yetişkin" beside the icon; phones the icon only. */
 compact:boolean;
};

export function KidsAdultMenu({onOpenJourney,onOpenMode,onOpenParent,compact}:Props){
 const [open,setOpen]=useState(false);
 const rootRef=useRef<HTMLDivElement>(null);
 const triggerRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  if(!open)return;
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();setOpen(false);triggerRef.current?.focus();}
  };
  const onPointer=(event:PointerEvent)=>{
   if(rootRef.current&&!rootRef.current.contains(event.target as Node))setOpen(false);
  };
  window.addEventListener('keydown',onKey);
  window.addEventListener('pointerdown',onPointer);
  rootRef.current?.querySelector<HTMLElement>('.kh-adult-item')?.focus();
  return()=>{window.removeEventListener('keydown',onKey);window.removeEventListener('pointerdown',onPointer);};
 },[open]);
 const run=(action:()=>void)=>()=>{setOpen(false);soundService.playSfx('tap',0.45);action();};
 return <div className="kh-adult" ref={rootRef}>
  <button ref={triggerRef} type="button" className="kh-chip kh-chip--adult" aria-expanded={open}
   aria-controls="kids-adult-tools" onClick={()=>{soundService.unlockAudio();setOpen(value=>!value);}}
   aria-label={open?'Yetişkin menüsünü kapat':'Yetişkinler için: oyun yolu, ebeveyn paneli ve bulut yedeği'}>
   <span aria-hidden="true">{open?'✕':'🛡️'}</span>{!compact&&<span>Yetişkin</span>}
  </button>
  {open&&<div id="kids-adult-tools" className="kh-adult-menu" role="group" aria-label="Yetişkinler için">
   <p className="kh-adult-head">Yetişkinler için</p>
   <button type="button" className="kh-adult-item" onClick={run(onOpenJourney)}>
    <span aria-hidden="true">📚</span><span><strong>İngilizce Yolculuğum</strong><small>Bütün oyunlar ve öğrenme rehberi</small></span>
   </button>
   <button type="button" className="kh-adult-item" onClick={run(onOpenMode)}>
    <span aria-hidden="true">🧭</span><span><strong>Oyun yolu</strong><small>Bireysel, aile veya okul</small></span>
   </button>
   <button type="button" className="kh-adult-item" onClick={run(onOpenParent)}>
    <span aria-hidden="true">🛡️</span><span><strong>Ebeveyn ve bulut</strong><small>Ebeveyn doğrulamasıyla açılır</small></span>
   </button>
   <Link href="/" className="kh-adult-item" onClick={()=>setOpen(false)}>
    <span aria-hidden="true">🏠</span><span><strong>Ventra ana sayfası</strong><small>Oyundan çık</small></span>
   </Link>
  </div>}
 </div>;
}
