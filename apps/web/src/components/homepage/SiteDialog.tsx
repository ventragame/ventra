'use client';

import React, { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useDialogFocus } from '@/lib/a11y/useDialogFocus';
import './site-dialog.css';

/** Brand accents of the marketing site: Kids sky blue, Life violet. */
const TONES = {
  blue: {
    band: 'from-[#38BDF8] via-[#1E6BFF] to-[#6366F1]',
    glow: 'bg-sky-200/60',
    ring: 'shadow-[0_30px_80px_rgba(30,107,255,.28),0_0_0_1px_rgba(186,230,253,.9)]',
  },
  violet: {
    band: 'from-[#C084FC] via-[#8B5CF6] to-[#6366F1]',
    glow: 'bg-purple-200/60',
    ring: 'shadow-[0_30px_80px_rgba(139,92,246,.28),0_0_0_1px_rgba(221,214,254,.9)]',
  },
} as const;

interface SiteDialogProps {
  onClose: () => void;
  titleId: string;
  descriptionId?: string;
  tone?: keyof typeof TONES;
  maxWidth?: string;
  children: ReactNode;
}

/**
 * One frame for every window of the public site: a real modal dialog
 * (role, label, Escape, click outside, focus kept inside and given back),
 * a light frosted backdrop in the site's own sky, a brand-coloured band and
 * a 44 px close button.
 */
export function SiteDialog({ onClose, titleId, descriptionId, tone = 'blue', maxWidth = 'max-w-md', children }: SiteDialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  useDialogFocus(ref, true);
  const t = TONES[tone];

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, []);

  return (
    <div
      className="site-dialog-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#dbeafe]/70 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={`site-dialog relative my-auto flex max-h-[calc(100dvh-24px)] w-full ${maxWidth} flex-col overflow-hidden rounded-[28px] border-[3px] border-white bg-gradient-to-b from-white to-[#F7FAFF] text-slate-900 outline-none ${t.ring}`}
      >
        <div aria-hidden="true" className={`h-1.5 shrink-0 bg-gradient-to-r ${t.band}`} />
        <div aria-hidden="true" className={`pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full blur-3xl ${t.glow}`} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-3 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1E6BFF]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
          {children}
        </div>
      </div>
    </div>
  );
}
