'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { SiteDialog } from './SiteDialog';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAQS = [
  {
    q: 'Ventra Kids hangi yaş grubu için uygundur?',
    a: 'Ventra Kids yaklaşık 7–12 yaş çocuklar için başlangıç İngilizcesi sunar. Oyunlar çocuğun sınıfına ve İngilizce düzeyine (Pre-A1, A1, A2) göre ayarlanır; sınıf ile düzey ayrı tutulur.'
  },
  {
    q: 'Ventra Life nedir ve ne zaman yayına girecek?',
    a: 'Ventra Life, 13 yaş ve üzeri gençler ile yetişkinlerin pratik İngilizce becerilerini geliştirmeyi amaçlayan, gerçek yaşam odaklı yeni ürünümüzdür. Şu anda geliştirme aşamasındadır ve çok yakında kullanıcılarımızla buluşacaktır.'
  },
  {
    q: 'İnternet bağlantısı olmadan kullanılabilir mi?',
    a: 'Evet. Ventra Kids ilerlemeyi cihazda saklar ve oyunlar çevrimdışı da oynanabilir. İsterseniz aile hesabıyla ilerlemeyi buluta yedekleyip başka bir cihazda sürdürebilirsiniz.'
  },
  {
    q: 'Çocuğumun sesi ya da yazdıkları saklanıyor mu?',
    a: 'Hayır. Ventra ses kaydı, konuşma dökümü ya da çocuğun yazdığı metni saklamaz. Yalnızca oyun sonuçları (yıldız, görev, doğru/yanlış) tutulur; çocuk gerçek adı yerine bir takma ad kullanır.'
  },
  {
    q: 'Okulda öğretmenle birlikte kullanılabilir mi?',
    a: 'Evet. Öğretmen Okul Paneli’nde sınıf kurar ve velilere bir davet gönderir; veli çocuğunu kendi hesabından onaylayarak bağlar. Öğretmen yalnızca takma adı ve İngilizce görev özetini görür.'
  },
  {
    q: 'Uygulama içi reklam veya veri takibi var mı?',
    a: 'Ventra çocuk deneyimi, dikkat dağıtmayan korumalı bir ortam hedefler; harici reklam gösterimleri veya üçüncü taraflara yönelik izinsiz veri paylaşımı barındırmaz.'
  }
];

/** "Sıkça Sorulan Sorular": one answer open at a time, each a real disclosure button. */
export function FaqModal({ isOpen, onClose }: FaqModalProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!isOpen) return null;

  return (
    <SiteDialog onClose={onClose} titleId="site-faq-title" descriptionId="site-faq-desc" maxWidth="max-w-xl">
      <div className="flex items-center gap-3.5 pr-10">
        <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 text-[#1E6BFF] shadow-[inset_0_0_0_1px_#e0f2fe]">
          <HelpCircle className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h2 id="site-faq-title" className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">Sıkça Sorulan Sorular</h2>
          <p id="site-faq-desc" className="text-sm text-slate-600">Ventra hakkında merak edilen temel bilgiler</p>
        </div>
      </div>

      <ul className="mt-6 space-y-2.5">
        {FAQS.map((faq, idx) => {
          const open = openIdx === idx;
          return (
            <li key={faq.q} className={`overflow-hidden rounded-2xl border-2 transition-colors ${open ? 'border-[#BAE6FD] bg-[#F0F9FF] shadow-[0_6px_18px_rgba(56,189,248,.14)]' : 'border-slate-200/80 bg-white'}`}>
              <h3>
                <button
                  type="button"
                  id={`site-faq-q${idx}`}
                  aria-expanded={open}
                  aria-controls={`site-faq-a${idx}`}
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-bold text-slate-900 transition hover:bg-white/70 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#1E6BFF]/60"
                >
                  <span>{faq.q}</span>
                  <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${open ? 'rotate-180 bg-[#1E6BFF] text-white' : 'bg-slate-100 text-slate-500'}`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              <div id={`site-faq-a${idx}`} role="region" aria-labelledby={`site-faq-q${idx}`} hidden={!open}
                className="px-4 pb-4 text-sm leading-relaxed text-slate-700">
                {faq.a}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-12 items-center rounded-full bg-[#1E6BFF] px-7 text-sm font-bold text-white shadow-md shadow-blue-600/30 transition hover:bg-blue-600 active:scale-[.98] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1E6BFF]/50"
        >
          Anladım
        </button>
      </div>
    </SiteDialog>
  );
}
