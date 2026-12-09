'use client';

import React from 'react';
import { Sparkles, ArrowRight, Rocket } from 'lucide-react';
import Link from 'next/link';
import { SiteDialog } from './SiteDialog';

interface LifeComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Ventra Life is not out yet: say so plainly and point to what can be played today. */
export function LifeComingSoonModal({ isOpen, onClose }: LifeComingSoonModalProps) {
  if (!isOpen) return null;

  return (
    <SiteDialog onClose={onClose} titleId="site-life-title" descriptionId="site-life-desc" tone="violet">
      <div className="text-center">
        <span aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#C084FC] to-[#6366F1] text-white shadow-[0_0_0_4px_#fff,0_10px_24px_rgba(139,92,246,.35)]">
          <Sparkles className="h-8 w-8" />
        </span>
        <p className="mt-4 inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-black text-purple-700">
          13+ yaş · Hazırlık aşamasında
        </p>
        <h2 id="site-life-title" className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-[1.7rem]">Ventra Life çok yakında!</h2>
        <p id="site-life-desc" className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
          Gençler ve yetişkinler için tasarlanan gerçek yaşam İngilizcesi, mesleki senaryolar ve dinamik diyalog modülleri üzerinde ekibimiz titizlikle çalışıyor.
        </p>
      </div>

      <div className="mt-5 flex gap-3 rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-4 text-left">
        <Rocket aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" />
        <div>
          <p className="text-sm font-black text-purple-900">Neler geliyor?</p>
          <p className="mt-0.5 text-sm leading-relaxed text-purple-900/80">
            Gerçek yaşam diyalog simülasyonları, iş &amp; seyahat İngilizcesi ve yapay zeka destekli konuşma pratiği.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/kids"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#1E6BFF] px-5 text-sm font-bold text-white shadow-md shadow-blue-600/30 transition hover:bg-blue-600 active:scale-[.98] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1E6BFF]/50"
        >
          Ventra Kids'i dene <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-slate-200 bg-white px-6 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1E6BFF]/50"
        >
          Tamam
        </button>
      </div>
    </SiteDialog>
  );
}
