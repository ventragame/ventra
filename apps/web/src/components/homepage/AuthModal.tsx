'use client';

import React from 'react';
import { Shield, ArrowRight, School, Lock } from 'lucide-react';
import Link from 'next/link';
import { SiteDialog } from './SiteDialog';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROW =
  'group flex min-h-[76px] items-center gap-4 rounded-2xl border-2 p-3 pr-4 text-left transition hover:-translate-y-0.5 ' +
  'focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1E6BFF] motion-reduce:hover:translate-y-0';

/** "Giriş": one place to choose who is coming in — the child, a parent or a teacher. */
export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  if (!isOpen) return null;

  return (
    <SiteDialog onClose={onClose} titleId="site-auth-title" descriptionId="site-auth-desc">
      <div className="pr-10">
        <p className="text-xs font-black uppercase tracking-[.18em] text-[#1E6BFF]">Ventra'ya giriş</p>
        <h2 id="site-auth-title" className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-[1.7rem]">Kim giriyor?</h2>
        <p id="site-auth-desc" className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Çocuklar oyuna doğrudan girer; aile ve okul panelleri yetişkinler içindir.
        </p>
      </div>

      <nav aria-label="Giriş seçenekleri" className="mt-6 space-y-3">
        <Link
          href="/kids"
          className={`${ROW} border-[#7DD3FC] bg-gradient-to-r from-[#E0F2FE] via-[#F0F9FF] to-white shadow-[0_8px_22px_rgba(56,189,248,.22)] hover:border-[#38BDF8]`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/kids-islands/thumbs/word_garden-320.webp"
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-2xl object-cover shadow-[0_0_0_3px_#fff,0_4px_10px_rgba(14,116,144,.25)]"
          />
          <span className="min-w-0 flex-1">
            <span className="block text-base font-black text-slate-900">Ventra Kids</span>
            <span className="block text-sm text-slate-600">Çocuğun İngilizce adaları ve oyunları</span>
          </span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E6BFF] text-white shadow-md shadow-blue-600/30 transition group-hover:translate-x-0.5"
          >
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <Link href="/progress" className={`${ROW} border-slate-200 bg-white shadow-sm hover:border-indigo-300`}>
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 shadow-[inset_0_0_0_1px_#e0e7ff]">
            <Shield className="h-7 w-7" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-black text-slate-900">Aile Paneli</span>
            <span className="block text-sm text-slate-600">İngilizce karne, tekrar listesi ve yedekleme</span>
          </span>
          <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
        </Link>

        <Link href="/school" className={`${ROW} border-slate-200 bg-white shadow-sm hover:border-sky-300`}>
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 text-sky-700 shadow-[inset_0_0_0_1px_#e0f2fe]">
            <School className="h-7 w-7" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-black text-slate-900">Okul Paneli</span>
            <span className="block text-sm text-slate-600">Öğretmenler sınıf kurar, veliler daveti onaylar</span>
          </span>
          <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-700" />
        </Link>
      </nav>

      <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600">
        <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6BFF]" />
        <span>Çocuk takma ad ve avatarla oynar; e-posta ya da şifre istenmez. Aile Paneli ebeveyn doğrulamasıyla, Okul Paneli e-postaya gelen kodla açılır.</span>
      </p>
    </SiteDialog>
  );
}
