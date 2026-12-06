'use client';

import React, { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, CloudOff, GraduationCap, ShieldCheck, Sparkles, UserRound, UsersRound } from 'lucide-react';
import { VENTRA_STARTER_AVATARS, type PlayerProfile } from '@ventra/shared';
import { AvatarPortrait } from '../profile/AvatarPortrait';
import { soundService } from '@/lib/audio/SoundService';
import type { CreateProfileInput } from '@/lib/progress';
import { ENGLISH_LEVEL_CHOICES, GRADE_CHOICES, nicknameProblem } from '@/lib/profile/profileHub';
import '../profile/profile-hub.css';
import './kids-welcome.css';

const GATE_ISLANDS = ['story_castle', 'listening_forest', 'speaking_harbor', 'sentence_workshop', 'language_academy'] as const;

type Screen = 'choose' | 'individual' | 'family' | 'school';

interface KidsWelcomeGateProps {
  onCreateProfile: (input: CreateProfileInput) => Promise<void>;
  onOpenParent: () => void;
  existingProfile?: PlayerProfile | null;
  onContinue?: () => void;
}

export function KidsWelcomeGate({ onCreateProfile, onOpenParent, existingProfile, onContinue }: KidsWelcomeGateProps) {
  const [screen, setScreen] = useState<Screen>('choose');
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState(VENTRA_STARTER_AVATARS[0].id);
  const [grade, setGrade] = useState('');
  const [englishLevel, setEnglishLevel] = useState<'Pre-A1' | 'A1' | 'A2'>('Pre-A1');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;
    const trimmed = nickname.trim();
    const problem = nicknameProblem(trimmed);
    if (problem) {
      setError(problem);
      return;
    }
    if (!VENTRA_STARTER_AVATARS.some((item) => item.id === avatar)) {
      setError('Geçerli bir avatar seç.');
      return;
    }
    setIsSaving(true);
    setError(null);
    try {
      await onCreateProfile({
        nickname: trimmed,
        avatarId: avatar,
        gradeLevel: grade ? Number(grade) : null,
        englishLevel
      });
    } catch (err) {
      console.error('Çocuk profili oluşturulamadı:', err);
      setError('Profil kaydedilemedi. Cihazının depolama izinlerini kontrol edip yeniden dene.');
    } finally {
      setIsSaving(false);
    }
  }

  const section = screen === 'choose' ? (existingProfile ? 'Nasıl devam edeceksin?' : 'Macera yolunu seç') :
    screen === 'individual' ? 'Kendi kaşifini oluştur' :
    screen === 'family' ? 'Aile hesabıyla devam et' : 'Okul macerası';

  return (
    <div className="kw-gate">
      <div aria-hidden="true" className="kw-sky">
        {GATE_ISLANDS.map((id, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={id} className={'kw-float kw-float--' + String(index + 1)} src={'/assets/kids-islands/thumbs/' + id + '-320.webp'} alt="" width={160} height={160} />
        ))}
      </div>

      <div className="kw-inner">
        <header className="kw-top">
          <Link href="/" className="kw-chip">
            <ArrowLeft size={16} /> Ana Sayfa
          </Link>
          <span className="kw-chip kw-chip--brand">
            <Sparkles size={15} /> VENTRA KIDS
          </span>
        </header>

        <div className="kw-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kw-hero-island" src="/assets/kids-islands/thumbs/word_garden-320.webp" alt="" width={200} height={200} />
          <p className="kw-eyebrow">Bir dünya, sonsuz keşif</p>
          <h1 className="kw-title">{section}</h1>
          <p className="kw-lead">
            {screen === 'choose' ? (existingProfile ? `${existingProfile.nickname}, yıldızların, avatarın ve görevlerin korunacak. Dilediğin zaman oyun yolunu değiştirebilirsin.` : 'İngilizce öğrenirken adalarını canlandır, yeni görevler keşfet. Başlamak için bir yol seç.') :
             screen === 'individual' ? 'Gerçek adını yazmana gerek yok. Takma ad ve ücretsiz bir avatar yeterli.' :
             screen === 'family' ? 'Çocuğunuzun İngilizce karnesini görün; isterseniz ilerlemesini aile hesabınıza yedekleyin.' :
             'Okul sınıfları ve veli davet kodları yetişkin hesabı ile yönetilir.'}
          </p>
        </div>

        {existingProfile && onContinue && (
          <div className="kw-continue">
            <div className="kw-continue-who">
              <span className="kw-continue-avatar" aria-hidden="true"><AvatarPortrait id={existingProfile.avatarId} size={48} className="h-12 w-12" /></span>
              <div><p className="kw-continue-name">{existingProfile.nickname}</p><p className="kw-continue-note">Aynı çocuk profiliyle devam ediyorsun</p></div>
            </div>
            <button onClick={onContinue} className="kw-btn kw-btn--gold">Oyuna Dön</button>
          </div>
        )}
        {screen === 'choose' && (
          <div className="kw-choices">
            <button onClick={() => { if (existingProfile && onContinue) onContinue(); else { setScreen('individual'); setError(null); } }} className="kw-choice kw-choice--play">
              <span className="kw-choice-icon"><UserRound size={34} /></span>
              <strong className="kw-choice-title">Bireysel Oyna</strong>
              <span className="kw-choice-text">{existingProfile ? 'Kaldığın adadan devam et; yeni kelimeler keşfet, görevlerini tamamla, yıldızlarını topla.' : 'Kendi kaşifini seç, sihirli adalara yolculuğa çık ve İngilizceyi oynayarak keşfet.'}</span>
              <span className="kw-choice-cta">Hemen Başla <ArrowRight size={18} /></span>
            </button>

            <button onClick={() => setScreen('family')} className="kw-choice kw-choice--family">
              <span className="kw-choice-icon"><UsersRound size={34} /></span>
              <strong className="kw-choice-title">Ailemle Oyna</strong>
              <span className="kw-choice-text">Çocuğunun İngilizce macerasına eşlik et; keşfettiği adaları ve kazandığı yıldızları birlikte kutla.</span>
              <span className="kw-choice-cta">Aile Alanı <ArrowRight size={18} /></span>
            </button>

            <button onClick={() => setScreen('school')} className="kw-choice kw-choice--school">
              <span className="kw-choice-icon"><GraduationCap size={34} /></span>
              <strong className="kw-choice-title">Okulumla Oyna</strong>
              <span className="kw-choice-text">Öğretmeninin sınıfına katıl, kelimelerle tanış ve hikâyelerle dolu adaları keşfet.</span>
              <span className="kw-choice-cta">Okul Paneli <ArrowRight size={18} /></span>
            </button>
          </div>
        )}

        {screen === 'individual' && (
          <form onSubmit={handleSubmit} className="kw-card kw-form">
            <button type="button" disabled={isSaving} onClick={() => setScreen('choose')} className="kw-back"><ArrowLeft size={16} /> Seçeneklere Dön</button>
            <label htmlFor="kid-nickname" className="kw-label">Kaşifinin takma adı</label>
            <input id="kid-nickname" required minLength={2} maxLength={15} autoComplete="off" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="Örnek: Minik Kaşif" className="kw-input" />
            <fieldset className="kw-fieldset">
              <legend className="kw-label">İlk macera arkadaşını seç · 5 ücretsiz kahraman</legend>
              <div className="kw-avatars">
                {VENTRA_STARTER_AVATARS.map((item) => (
                  <button type="button" key={item.id} aria-pressed={avatar === item.id} onClick={() => { setAvatar(item.id); soundService.playSfx('tap', 0.4); }}
                    className={'kw-avatar' + (avatar === item.id ? ' kw-avatar--on' : '')}>
                    <AvatarPortrait id={item.id} size={90} className="kw-avatar-art" /><span className="kw-avatar-name">{item.name}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="kw-fieldset">
              <legend className="kw-label">İngilizcede nerede?</legend>
              <div className="kw-levels">
                {ENGLISH_LEVEL_CHOICES.map((choice) => (
                  <button type="button" key={choice.id} aria-pressed={englishLevel === choice.id} onClick={() => setEnglishLevel(choice.id)}
                    className={'ph-option' + (englishLevel === choice.id ? ' ph-option--on' : '')}>
                    <span aria-hidden="true" className="text-2xl">{choice.icon}</span>
                    <span className="min-w-0"><strong className="block text-sm">{choice.title}</strong><span className="kw-option-hint">{choice.hint}</span></span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="kid-grade" className="kw-label kw-label--spaced">Sınıf <span className="kw-optional">(isteğe bağlı)</span>
              <select id="kid-grade" value={grade} onChange={(e) => setGrade(e.target.value)} className="kw-input kw-select">
                <option value="">Şimdilik seçme</option>
                {GRADE_CHOICES.map((n) => <option key={n} value={n}>{n}. sınıf</option>)}
              </select>
            </label>
            <p className="kw-note"><BookOpen size={16} className="kw-note-icon" /> Bu seçim seviye sınavı değildir; oyunlar sana göre gelişirken değiştirilebilir.</p>
            <p className="kw-note kw-note--warm"><CloudOff size={16} className="kw-note-icon" /> İlerleme bu cihazda saklanır; tarayıcı verileri temizlenirse kaybolabilir. Bir yetişkin, Aile Paneli'nden ilerlemeyi aile hesabına yedekleyebilir.</p>
            {error && <p role="alert" className="kw-error">{error}</p>}
            <button type="submit" disabled={isSaving} className="kw-btn kw-btn--gold kw-btn--wide">
              {isSaving ? 'Kaşifin kaydediliyor…' : 'Macera Evrenine Gir'} <ArrowRight size={20} />
            </button>
          </form>
        )}

        {(screen === 'family' || screen === 'school') && (
          <section className="kw-card kw-adult">
            <div className="kw-adult-icon">
              {screen === 'family' ? <ShieldCheck size={34} /> : <GraduationCap size={34} />}
            </div>
            <h2 className="kw-adult-title">{screen === 'family' ? 'Aile Paneli' : 'Okul ve sınıf yönetimi'}</h2>
            <p className="kw-adult-text">
              {screen === 'family'
                ? 'Hangi İngilizce kelimeleri keşfettiğini, neleri tekrar etmesi gerektiğini ve hangi adalarda ilerlediğini tek sayfada görün. Panel ebeveyn doğrulamasıyla açılır.'
                : 'Öğretmenler sınıf oluşturabilir; ebeveynler davet koduyla mevcut çocuk profillerini okula bağlayabilir. Bulut hesabı gerekir.'}
            </p>
            <div className="kw-adult-actions">
              {screen === 'family' && (<>
                <Link href="/progress" className="kw-btn kw-btn--teal">
                  <ShieldCheck size={18} /> Aile Paneli'ni Aç <ArrowRight size={18} />
                </Link>
                <button onClick={onOpenParent} className="kw-btn kw-btn--ghost">
                  ☁️ Yedekleme ve hesap
                </button>
              </>)}
              {screen === 'school' && (
                <Link href="/school" className="kw-btn kw-btn--violet">
                  <GraduationCap size={18} /> Öğretmen / Ebeveyn Okul Paneli <ArrowRight size={18} />
                </Link>
              )}
              <button onClick={() => { if (existingProfile && onContinue) onContinue(); else { setScreen('individual'); setError(null); } }} className="kw-btn kw-btn--ghost">
                {existingProfile ? 'Bireysel Oynamaya Dön' : 'Bireysel Profil Oluştur'}
              </button>
              <button onClick={() => setScreen('choose')} className="kw-back kw-back--center">← Geri Dön</button>
            </div>
          </section>
        )}
        <p className="kw-foot">
          ✨ Her ada yeni bir macera! Dinle, oyna, keşfet ve öğrendiğin her kelimeyle yolculuğunu büyüt.
        </p>
      </div>
    </div>
  );
}
