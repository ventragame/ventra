'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
// Remember the focused control before modals make the page inert (focus return).
import '@/lib/a11y/focusMemory';
import {
  type PlayerProfile,
  getAvatarById,
  ARCHIPELAGO_ISLANDS_CATALOG,
  ARCHIPELAGO_ISLANDS_ORDERED,
  type IslandId
} from '@ventra/shared';
import { getProgressRepository, type CreateProfileInput } from '../../lib/progress';
import {CURRICULUM_SURFACES,type TeachingSurfaceId} from '../../lib/learning/englishCurriculum';
import { KidsWelcomeGate } from '../../components/onboarding/KidsWelcomeGate';
import { saveWordGardenLevelCompletion } from '../../lib/progress/wordGardenProgress';
import {getGardenOverallProgress,type GardenOverallProgress} from '../../lib/progress/gardenOverallProgress';
import {HARBOR_GAME_ID} from '../../lib/learning/harborDialogueEngine';
import {WRITING_WORKSHOP_GAME_ID} from '../../lib/learning/writingWorkshopEngine';
import {ACADEMY_GAME_ID} from '../../lib/learning/academyEngine';
const ProfileSelectorModal = dynamic(() => import('../../components/profile/ProfileSelectorModal').then((module) => module.ProfileSelectorModal), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
const ParentalGateModal = dynamic(() => import('../../components/profile/ParentalGateModal').then((module) => module.ParentalGateModal), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
const AdultAccountModal = dynamic(() => import('../../components/profile/AdultAccountModal').then((module) => module.AdultAccountModal), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
import { CloudTransition } from '../../components/learning/CloudTransition';
const LearningPathModal = dynamic(() => import('../../components/learning/LearningPathModal').then((module) => module.LearningPathModal), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
const EnglishJourneyDashboard=dynamic(() => import('../../components/learning/journey/EnglishJourneyDashboard').then(module=>module.EnglishJourneyDashboard),
 {ssr:false,loading:()=> <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950 text-white" role="status">📚 İngilizce Yolculuğum açılıyor…</div>});
const HarborSpeechAdventure = dynamic(() => import('../../components/learning/harbor/HarborSpeechAdventure').then(m => m.HarborSpeechAdventure), {ssr:false});
const WritingWorkshopAdventure = dynamic(() => import('../../components/learning/writing/WritingWorkshopAdventure').then(m => m.WritingWorkshopAdventure), {ssr:false});
const AcademyAdventure = dynamic(() => import('../../components/learning/academy/AcademyAdventure').then(m => m.AcademyAdventure), {ssr:false});
const SentencePlazaAdventure = dynamic(() => import('../../components/learning/sentence/SentencePlazaAdventure').then((module) => module.SentencePlazaAdventure), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
const StoryForestHome = dynamic(() => import('../../components/learning/story/StoryForestHome').then((module) => module.StoryForestHome), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
import { getSequenceProgress, type SequenceProgress } from '../../lib/progress/storySequenceProgress';
import { getDetectiveProgress, type DetectiveProgress } from '../../lib/progress/storyDetectiveProgress';
import { getStoryForestProgress, type ForestProgress } from '../../lib/progress/storyForestProgress';
import {getSentencePlazaProgress,type SentencePlazaProgress} from '../../lib/progress/sentencePlazaProgress';
const KidsPassport = dynamic(() => import('../../components/rewards/KidsPassport').then((module) => module.KidsPassport), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
import { CosmeticArtwork } from '../../components/rewards/CosmeticArtwork';
import { getPassport } from '../../lib/rewards/economyRepository';
import { COSMETICS,type CosmeticId } from '../../lib/rewards/economyEngine';
import { soundService } from '../../lib/audio/SoundService';
import { AvatarPortrait } from '../../components/profile/AvatarPortrait';
const AudioSettingsPanel = dynamic(() => import('../../components/audio/AudioSettingsPanel').then((module) => module.AudioSettingsPanel), { loading: () => <div role="status" className="text-center text-sm text-sky-100 p-6">Ventra bölümü yükleniyor…</div> });
import { EventBus, setWorldInputLocked } from '../../lib/game/EventBus';
import {loadJourneySnapshot,buildJourneyViewModel} from '../../lib/learning/englishCourseJourney';
import {islandHomeStates,nextStepFrom,type HomeJourney,type IslandProgressRead} from '../../lib/home/kidsHomeModel';
import {KidsNextStepCard,islandThumb} from '../../components/learning/home/KidsNextStepCard';
import {KidsSkyPath} from '../../components/learning/home/KidsSkyPath';
import {KidsAdultMenu} from '../../components/learning/home/KidsAdultMenu';
import './kids-world-premium.css';

/** The home island's art starts downloading with the page, before the map's
 * code arrives: the same file the map draws first (WorldScene uses the mobile
 * picture below 768 px or on touch screens) and the placeholder shown while
 * the map gets ready. */
const ISLAND_PRELOAD=<>
 <link rel="preload" as="image" href={ARCHIPELAGO_ISLANDS_CATALOG.word_garden.mobileAsset} media="(max-width: 767.98px), (pointer: coarse)" fetchPriority="high"/>
 <link rel="preload" as="image" href={ARCHIPELAGO_ISLANDS_CATALOG.word_garden.desktopAsset} media="(min-width: 768px) and (pointer: fine)" fetchPriority="high"/>
 <link rel="preload" as="image" href="/assets/kids-islands/thumbs/word_garden-320.webp" fetchPriority="high"/>
</>;

// PhaserGame dinamik olarak yüklenir (SSR hydration hatalarını önler)
const DynamicPhaserGame = dynamic(
  () => import('../../components/game/PhaserGame').then((mod) => mod.PhaserGame),
  {
    ssr: false,
    loading: () => (
      <div role="status" aria-live="polite" className="kids-boot kids-boot--inline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="kids-boot-island" src="/assets/kids-islands/thumbs/word_garden-320.webp" alt="" width={320} height={320} />
        <p className="kids-boot-eyebrow">VENTRA · BÜYÜLÜ ADALAR</p>
        <h2 className="kids-boot-title">Maceran Başlıyor!</h2>
        <p className="kids-boot-text">Sihirli adalar seni bekliyor. Birazdan keşfe çıkıyoruz!</p>
      </div>
    )
  }
);

export default function VentraKidsWorldPage() {
  // Profil ve Ebeveyn Durumları
  const [activeProfile, setActiveProfile] = useState<PlayerProfile | null>(null);
  const [bootState, setBootState] = useState<'loading' | 'new' | 'ready' | 'error'>('loading');
  const [bootRetry, setBootRetry] = useState(0);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isModeGateOpen, setIsModeGateOpen] = useState<boolean>(false);
  const [isParentGateOpen, setIsParentGateOpen] = useState<boolean>(false);
  const [isAdultAccountModalOpen, setIsAdultAccountModalOpen] = useState<boolean>(false);

  // Oyun ve Bölge Durumu
  const [wordGardenStatus, setWordGardenStatus] = useState<'dormant' | 'blooming'>('dormant');
  const [wordGardenCompletedLevels, setWordGardenCompletedLevels] = useState<number>(0);
  const [gardenOverall,setGardenOverall]=useState<GardenOverallProgress|null>(null);
  const [plazaProgress,setPlazaProgress]=useState<SentencePlazaProgress|null>(null);
  const [forestProgress,setForestProgress]=useState<ForestProgress|null>(null);
  const [sequenceProgress,setSequenceProgress]=useState<SequenceProgress|null>(null);
  const [detectiveProgress,setDetectiveProgress]=useState<DetectiveProgress|null>(null);
  // null = not read (yet) or the read failed: never shown as zero progress.
  const [harborCompleted,setHarborCompleted]=useState<number|null>(null);
  const [workshopCompleted,setWorkshopCompleted]=useState<number|null>(null);
  const [academyCompleted,setAcademyCompleted]=useState<number|null>(null);
  const [wordGardenStarsByLevel, setWordGardenStarsByLevel] = useState<Record<number, number>>({});
  const [totalStars, setTotalStars] = useState<number|null>(null);
  const [isPassportOpen,setIsPassportOpen]=useState(false);
  const [coinBalance,setCoinBalance]=useState<number|null>(null);
  const [avatarEquipment,setAvatarEquipment]=useState<Partial<Record<'hat'|'badge'|'aura',CosmeticId>>>({});
  const [isMuted, setIsMuted] = useState<boolean>(() => soundService.getMuted());
  const [isAudioSettingsOpen,setIsAudioSettingsOpen]=useState(false);

  // Aktif Seçili / Odaklanılan Ada (Navigasyon ve Detay Kartı İçin)
  const [focusedIsland, setFocusedIsland] = useState<IslandId>('word_garden');
  /** Desktop card: the next step, or an island the child picked in the dock. */
  const [isIslandPinned, setIsIslandPinned] = useState(false);
  const [isWorldOverview, setIsWorldOverview] = useState(false);
  /** The course journey's recommendation drives the one "play next" button. */
  const [journey, setJourney] = useState<HomeJourney>({status:'loading'});
  /** ≤900 px: the scrollable sky path (no Phaser); wider: the Phaser panorama. */
  const [isCompactHome, setIsCompactHome] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches);

  // Öğrenme Yolu ve Bulut Geçişi
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [isJourneyOpen,setIsJourneyOpen]=useState(false);
  const [journeySurface,setJourneySurface]=useState<TeachingSurfaceId|null>(null);
  const [isTransitionActive, setIsTransitionActive] = useState<boolean>(false);
  const pendingRegionRef = useRef<string | null>(null);
  /** Only the latest profile/progress load may write state (profile switches race). */
  const progressLoadRef = useRef(0);

  // Ortak Oyun Durumu & Etkileşim Kilidi: Herhangi bir modal veya aktivite açıkken arka plan kilitlenir
  const isWorldLocked = Boolean(
    activeRegion ||
    isJourneyOpen ||
    isModeGateOpen ||
    isProfileModalOpen ||
    isParentGateOpen ||
    isAdultAccountModalOpen ||
    isPassportOpen ||
    isAudioSettingsOpen ||
    isTransitionActive
  );

  useEffect(() => {
    setWorldInputLocked(isWorldLocked);
  }, [isWorldLocked]);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const sync = () => setIsCompactHome(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onOverviewChange = (overview: boolean) => {
      setIsWorldOverview(Boolean(overview));
    };
    EventBus.on('WORLD_OVERVIEW_CHANGED', onOverviewChange);
    if (new URLSearchParams(window.location.search).get('overview') === '1') {
      setIsWorldOverview(true);
    }
    return () => EventBus.off('WORLD_OVERVIEW_CHANGED', onOverviewChange);
  }, []);

  useEffect(() => {
    setIsMuted(soundService.getMuted());
    const handleMuteChange = (muted: boolean) => {
      setIsMuted(muted);
    };
    EventBus.on('MUTE_STATE_CHANGED', handleMuteChange);
    return () => {
      EventBus.off('MUTE_STATE_CHANGED', handleMuteChange);
    };
  }, []);

  useEffect(()=>{
    soundService.setMusicScene(activeRegion==='story_castle'?'plaza':activeRegion?'garden':'archipelago');
  },[activeRegion]);

  // Toast Bildirimi
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Toast Bildirim Fonksiyonu
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  }, []);

  // 1. Profil ve İlerleme Yükleme
  const loadProfileAndProgress = useCallback(async (profile: PlayerProfile) => {
    const load = ++progressLoadRef.current;
    const stale = () => load !== progressLoadRef.current;
    try {
      const overview=await getGardenOverallProgress(getProgressRepository(),profile.id,profile.gradeLevel??null,profile.englishLevel??'Pre-A1');
      const plaza=await getSentencePlazaProgress(getProgressRepository(),profile.id);
      const [forest,sequence,detective,harborLevels,workshopLevels,academyLevels]=await Promise.all([
        getStoryForestProgress(getProgressRepository(),profile.id),
        getSequenceProgress(getProgressRepository(),profile.id),
        getDetectiveProgress(getProgressRepository(),profile.id),
        getProgressRepository().getAllLevelProgress(HARBOR_GAME_ID,profile.id),
        getProgressRepository().getAllLevelProgress(WRITING_WORKSHOP_GAME_ID,profile.id),
        getProgressRepository().getAllLevelProgress(ACADEMY_GAME_ID,profile.id)
      ]);
      const stars=await getProgressRepository().getTotalStars(profile.id);
      // The "play next" recommendation; a failed read shows an honest error, never a guess.
      let nextJourney:HomeJourney;
      try{
        const snapshot=await loadJourneySnapshot(getProgressRepository(),profile.id,profile.englishLevel??'Pre-A1',profile.gradeLevel??null);
        nextJourney={status:'ready',model:buildJourneyViewModel(snapshot)};
      }catch(err){console.warn('Course journey could not be read',err);nextJourney={status:'error'};}
      let passport:Awaited<ReturnType<typeof getPassport>>|null=null;
      try{passport=await getPassport(getProgressRepository(),profile.id);}
      catch(err){console.warn('P5 rewards could not be read',err);}
      // A slower load for a previous child must never overwrite this child.
      if(stale())return;
      let harborCount=0;
      for(let level=1;level<=5;level++){
        if(!harborLevels[level]||harborLevels[level].completedCount<=0)break;
        harborCount++;
      }
      setHarborCompleted(harborCount);
      let workshopCount=0;
      for(let level=1;level<=5;level++){
        if(!workshopLevels[level]||workshopLevels[level].completedCount<=0)break;
        workshopCount++;
      }
      setWorkshopCompleted(workshopCount);
      let academyCount=0;
      for(let level=1;level<=6;level++){
        if(!academyLevels[level]||academyLevels[level].completedCount<=0)break;
        academyCount++;
      }
      setAcademyCompleted(academyCount);
      setPlazaProgress(plaza);
      setForestProgress(forest);
      setSequenceProgress(sequence);
      setDetectiveProgress(detective);
      setGardenOverall(overview);
      setWordGardenCompletedLevels(overview.animals.completedLevels);
      setWordGardenStarsByLevel(overview.animals.starsByLevel);
      setTotalStars(stars);
      setCoinBalance(passport?passport.balance:null);
      setAvatarEquipment(passport?passport.economy.equipped:{});
      setWordGardenStatus(overview.completedWorlds===6?'blooming':'dormant');
      setJourney(nextJourney);
    } catch (error) {
      console.error('Kelime Bahçesi ilerlemesi yüklenemedi:', error);
      if(stale())return;
      // Unknown, not zero — and never the previous child's totals.
      setTotalStars(null);setCoinBalance(null);
      setGardenOverall(null);
      setPlazaProgress(null);
      setForestProgress(null);
      setSequenceProgress(null);
      setDetectiveProgress(null);
      setHarborCompleted(null);
      setWorkshopCompleted(null);
      setAcademyCompleted(null);
      setJourney({status:'error'});
      showToast('İlerleme yüklenemedi. Lütfen tekrar deneyin.');
    }
  }, [showToast]);

  useEffect(() => {
    let isMounted = true;
    async function init() {
      try {
        // Never create a synthetic child profile before the visitor chooses a path.
        // Existing profiles (including migrated legacy players) retain their IDs and progress.
        if (!window.indexedDB) throw new Error('IndexedDB is unavailable');
        const repo = getProgressRepository();
        const prof = await repo.getActiveProfile();
        if (!isMounted) return;
        if (!prof) {
          setBootState('new');
          return;
        }
        setActiveProfile(prof);
        await loadProfileAndProgress(prof);
        if (isMounted) setBootState('ready');
      } catch (err) {
        console.error('Ventra Kids profil başlangıcı başarısız:', err);
        if (isMounted) setBootState('error');
      }
    }
    init();

    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const requested=searchParams.get('open');
      if(requested==='word_garden'||requested==='story_castle'||requested==='listening_forest'||requested==='speaking_harbor'||requested==='sentence_workshop'||requested==='language_academy')setActiveRegion(requested);
      const islandParam = searchParams.get('island') as IslandId;
      if (islandParam && ARCHIPELAGO_ISLANDS_CATALOG[islandParam]) {
        setFocusedIsland(islandParam);
      }
    }

    // Phaser'dan gelen ada seçimi bildirimini dinle
    const handleSelectFromPhaser = (islandId: IslandId) => {
      setFocusedIsland(islandId);
    };
    EventBus.on('SELECT_ISLAND', handleSelectFromPhaser);

    return () => {
      isMounted = false;
      EventBus.off('SELECT_ISLAND', handleSelectFromPhaser);
    };
  }, [loadProfileAndProgress, bootRetry]);

  const handleFirstProfile = useCallback(async (input: CreateProfileInput) => {
    const repo = getProgressRepository();
    const created = await repo.createProfile(input);
    setActiveProfile(created);
    await loadProfileAndProgress(created);
    setBootState('ready');
  }, [loadProfileAndProgress]);

  const handleRetryBoot = useCallback(() => {
    setBootState('loading');
    setBootRetry((value) => value + 1);
  }, []);

  const handleCloudProfilesChanged = useCallback(async () => {
    const repo = getProgressRepository();
    const current = await repo.getActiveProfile();
    if (!current) return;
    setActiveProfile(current);
    await loadProfileAndProgress(current);
    setBootState('ready');
    showToast('Çocuk profilleri güncellendi. Oyuncu seçimi menüsünden geçiş yapabilirsin.');
  }, [loadProfileAndProgress, showToast]);

  const handleProfileSwitched = useCallback(
    async (newProf: PlayerProfile) => {
      setIsPassportOpen(false);
      setJourney({status:'loading'});
      setActiveProfile(newProf);
      await loadProfileAndProgress(newProf);
      showToast(`Aktif Profil: ${newProf.nickname}`);
    },
    [loadProfileAndProgress, showToast]
  );

  // 2. Bölgeye Geçiş (Bulut Geçiş Efekti)
  const handleOpenLearningPath = useCallback((regionId: string,surfaceId?:TeachingSurfaceId) => {
    // Guard rapid double taps until the current transition fully finishes.
    if (pendingRegionRef.current) return;
    pendingRegionRef.current = regionId;
    setJourneySurface(surfaceId??null);
    // Back from a game, the card shows what to play next again.
    setIsIslandPinned(false);
    soundService.unlockAudio();
    soundService.playSfx('island_portal',0.85);
    setIsTransitionActive(true);
  }, []);

  const handleOpenCourseSurface=useCallback((surfaceId:TeachingSurfaceId)=>{
    const surface=CURRICULUM_SURFACES.find(item=>item.id===surfaceId);
    if(!surface||!activeProfile)return;
    setIsJourneyOpen(false);
    handleOpenLearningPath(surface.islandId,surfaceId);
  },[activeProfile,handleOpenLearningPath]);

  const handleTransitionCovered = useCallback(() => {
    // Never issue a state update from inside another state updater.
    const region = pendingRegionRef.current;
    pendingRegionRef.current = null;
    if (region) setActiveRegion(region);
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setIsTransitionActive(false);
  }, []);

  const handleCloseLearningPath = useCallback(() => {
    setJourneySurface(null);
    soundService.playSfx('whoosh');
    setActiveRegion(null);
    setIsTransitionActive(false);
    pendingRegionRef.current = null;
  }, []);

  // 3. Bölge Tamamlandığında (Kelime Bahçesi Bitimi)
  const handleRegionCompleted = useCallback(async () => {
    if (!activeProfile) return;
    // All five steps were persisted individually when their activities finished.
    // Do not create a synthetic whole-island completion or overwrite the true count.
    await loadProfileAndProgress(activeProfile);
    showToast('🌿 Hayvan Çayırı tamamlandı!');
  }, [activeProfile, loadProfileAndProgress, showToast]);

  // Ada Kamera Odağını Değiştirme
  const handleFocusIsland = useCallback(
    (islandId: IslandId) => {
      setIsWorldOverview(false);
      setIsIslandPinned(true);
      setFocusedIsland(islandId);
      soundService.playSfx('tap', 0.5);
      EventBus.emit('FOCUS_ISLAND', islandId);

      const targetDef = ARCHIPELAGO_ISLANDS_CATALOG[islandId];
      if (!targetDef.isUnlockedDefault) {
        showToast(
          `🔒 ${targetDef.nameTr}: ${targetDef.unlockRequirementNotice || 'Henüz kilitli!'}`
        );
      }
    },
    [showToast]
  );

  // Genel Harita Görünümüne Geç
  const handleShowWorldOverview = useCallback(() => {
    setIsWorldOverview(true);
    setIsIslandPinned(false);
    soundService.playSfx('whoosh', 0.6);
    EventBus.emit('ZOOM_WORLD_OVERVIEW');
  }, []);

  const handleRetryJourney = useCallback(() => {
    if (!activeProfile) return;
    setJourney({status:'loading'});
    void loadProfileAndProgress(activeProfile);
  }, [activeProfile, loadProfileAndProgress]);

  // Render the entrance before mounting Phaser. First-time users must explicitly
  // create a profile, while existing players skip onboarding entirely.
  if (bootState === 'loading' || bootState === 'error') {
    return (
      <div className="kids-boot">
        {ISLAND_PRELOAD}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="kids-boot-island" src="/assets/kids-islands/thumbs/word_garden-320.webp" alt="" width={320} height={320} />
        <h1 className="kids-boot-title">Ventra Kids</h1>
        {bootState === 'loading' ? (
          <p role="status" className="kids-boot-text">Oyuncu bilgileri kontrol ediliyor…</p>
        ) : (
          <>
            <p role="alert" className="kids-boot-text kids-boot-text--alert">
              Cihazdaki oyuncu kayıtlarına erişilemedi. Güvenliğin için yeni profil oluşturmuyoruz.
              Tarayıcının yerel depolama izinlerini kontrol et.
            </p>
            <button onClick={handleRetryBoot} className="kids-boot-retry">
              Yeniden Dene
            </button>
          </>
        )}
      </div>
    );
  }

  if (bootState === 'new') {
    return (
      <>
        {ISLAND_PRELOAD}
        <KidsWelcomeGate onCreateProfile={handleFirstProfile} onOpenParent={() => setIsParentGateOpen(true)} />
        {isParentGateOpen && (
          <ParentalGateModal isOpen onClose={() => setIsParentGateOpen(false)} onSuccess={() => {
            setIsParentGateOpen(false);
            setIsAdultAccountModalOpen(true);
          }} />
        )}
        {isAdultAccountModalOpen && (
          <AdultAccountModal isOpen onClose={() => setIsAdultAccountModalOpen(false)} onSyncCompleted={() => { void handleCloudProfilesChanged(); }} />
        )}
      </>
    );
  }

  const currentAvatar = getAvatarById(activeProfile?.avatarId || 'avatar_explorer');
  const avatarId = activeProfile?.avatarId || 'avatar_explorer';
  const wordGardenProgressPercent = gardenOverall?.percent ?? 0;
  const currentIslandDef = ARCHIPELAGO_ISLANDS_CATALOG[focusedIsland];
  const focusedPercent = focusedIsland==='story_castle'
    ?Math.round(100*(plazaProgress?.completedLevels??0)/6)
    :focusedIsland==='listening_forest'
    ?Math.round(100*((forestProgress?.completedLevels??0)+(sequenceProgress?.completedLevels??0)+(detectiveProgress?.completedLevels??0))/18)
    :focusedIsland==='speaking_harbor'?Math.round(100*(harborCompleted??0)/5)
    :focusedIsland==='sentence_workshop'?Math.round(100*(workshopCompleted??0)/5)
    :focusedIsland==='language_academy'?Math.round(100*(academyCompleted??0)/6):wordGardenProgressPercent;
  const focusedCountText=focusedIsland==='story_castle'
    ?(plazaProgress?'Uyanan Meydan · '+String(plazaProgress.completedLevels)+' / 6 görev tamamlandı':'İlerleme okunamadı')
    :focusedIsland==='listening_forest'
    ?(forestProgress&&sequenceProgress&&detectiveProgress?String(forestProgress.completedLevels+sequenceProgress.completedLevels+detectiveProgress.completedLevels)+' / 18 hikâye görevi tamamlandı':'İlerleme okunamadı')
    :focusedIsland==='speaking_harbor'?(harborCompleted===null?'İlerleme okunamadı':String(harborCompleted)+' / 5 diyalog görevi tamamlandı')
    :focusedIsland==='sentence_workshop'?(workshopCompleted===null?'İlerleme okunamadı':String(workshopCompleted)+' / 5 yazı bölümü tamamlandı')
    :focusedIsland==='language_academy'?(academyCompleted===null?'İlerleme okunamadı':String(academyCompleted)+' / 6 keşif bölgesi tamamlandı')
    :(gardenOverall?String(gardenOverall.completed)+' / '+String(gardenOverall.total)+' görev tamamlandı':'İlerleme okunamadı');

  // Kids home V2: every island's real progress (null = not read, never zero).
  const islandReads:Record<IslandId,IslandProgressRead>={
    word_garden:gardenOverall?{completed:gardenOverall.completed,total:gardenOverall.total}:null,
    // Only Uyanan Meydan is published; four planned regions are still locked.
    story_castle:plazaProgress?{completed:plazaProgress.completedLevels,total:6,upcoming:true}:null,
    listening_forest:forestProgress&&sequenceProgress&&detectiveProgress
      ?{completed:forestProgress.completedLevels+sequenceProgress.completedLevels+detectiveProgress.completedLevels,total:18}:null,
    speaking_harbor:harborCompleted===null?null:{completed:harborCompleted,total:5},
    sentence_workshop:workshopCompleted===null?null:{completed:workshopCompleted,total:5},
    language_academy:academyCompleted===null?null:{completed:academyCompleted,total:6}
  };
  const nextStep = nextStepFrom(journey);
  const islandStates = islandHomeStates(islandReads, nextStep?.islandId ?? null);
  const islandStatesForMap = {
    looks: Object.fromEntries(islandStates.map(state => [state.id, state.look])) as Record<IslandId, typeof islandStates[number]['look']>,
    next: nextStep?.islandId ?? null
  };
  const journeyLoad = journey.status;
  const openJourney = () => { setIsJourneyOpen(true); soundService.playSfx('tap', 0.5); };
  const openParentGate = () => { soundService.unlockAudio(); setIsParentGateOpen(true); };
  const openModeGate = () => { soundService.unlockAudio(); setIsModeGateOpen(true); };

  return (
    <div
      className="kids-world-root relative w-screen h-screen overflow-hidden flex flex-col select-none"
      data-home={isCompactHome ? 'path' : 'map'}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        backgroundColor: '#79c7ef'
      }}
    >
      <div className="kids-world-atmosphere" aria-hidden="true" />
      {ISLAND_PRELOAD}
      {!activeRegion&&<h1 className="sr-only">Ventra Kids · Adalar Evreni</h1>}

      {/* 1. ÇOCUĞUN ÜST ÇUBUĞU: avatar, yıldız, pasaport, ses; yetişkin araçları tek düğmede. */}
      <header
        aria-hidden={isWorldLocked}
        inert={isWorldLocked}
        className={`kids-world-hud ${isWorldLocked ? 'kids-world-hud--hidden' : ''}`}
      >
        <button
          onClick={() => {
            soundService.unlockAudio();
            soundService.playSfx('tap');
            setIsProfileModalOpen(true);
          }}
          className="kh-chip kh-chip--profile"
          aria-label={`${activeProfile?.nickname || 'Kaşif'}: profili veya avatarı değiştir`}
        >
          <span className="kh-profile-avatar" style={{ backgroundColor: currentAvatar.bgColor }}>
            <AvatarPortrait id={activeProfile?.avatarId||'avatar_explorer'} size={40} className="h-full w-full"/>
            {avatarEquipment.hat&&<span aria-hidden="true" className="kh-profile-hat">
              {<CosmeticArtwork id={avatarEquipment.hat} size={24}/>}
            </span>}
          </span>
          <span className="kh-profile-copy">
            <strong>{activeProfile?.nickname || 'Kaşif'}</strong>
            <small>Profil değiştir</small>
          </span>
        </button>

        <div className="kh-hud-right">
          {!isCompactHome && !isWorldOverview && isIslandPinned && (
            <button
              onClick={handleShowWorldOverview}
              className="kh-chip kh-chip--icon" aria-label="Genel haritayı göster"
              title="Bütün adalar"
            >🗺️</button>
          )}
          <div className="kh-chip kh-chip--stars" aria-label={totalStars===null?'Yıldızlar okunamadı':`${totalStars} yıldız`}>
            <span aria-hidden="true">⭐</span>
            <span>{totalStars??'—'}</span>
          </div>
          <button onClick={()=>{soundService.playSfx('tap');setIsPassportOpen(true);}}
            className="kh-chip kh-chip--coins"
            aria-label={coinBalance===null?'Maceracı Pasaportu':`Maceracı Pasaportu: ${coinBalance} coin`}
            title="Maceracı Pasaportu, görevler ve kozmetik koleksiyonu">
            <span aria-hidden="true">🪙</span><span>{coinBalance??'—'}</span><span className="kh-chip-word">Pasaport</span>
          </button>
          {/* Ses stüdyosu: kullanıcı isteği olmadan müzik başlamaz. */}
          <button
            onClick={()=>{soundService.unlockAudio();setIsAudioSettingsOpen(true);}}
            className="kh-chip kh-chip--icon" aria-label="Ses ve müzik ayarlarını aç"
            title="Ses ve Müzik Ayarları"
          >
            <span aria-hidden="true">{isMuted?'🔇':'🔊'}</span>
          </button>
          <KidsAdultMenu compact={isCompactHome} onOpenJourney={openJourney}
            onOpenMode={openModeGate} onOpenParent={openParentGate} />
        </div>
      </header>

      {/* 2. ANA ALAN: geniş ekranda Phaser adalar haritası, telefonda/tablette gökyüzü yolu. */}
      <main
        className={`kids-world-canvas w-full h-full flex-1 relative ${isCompactHome ? 'kids-world-canvas--path' : 'overflow-hidden'}`}
        aria-hidden={isCompactHome && isWorldLocked ? true : undefined}
        inert={isCompactHome && isWorldLocked}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: isCompactHome ? undefined : 'hidden'
        }}
      >
        {isCompactHome ? (
          <KidsSkyPath states={islandStates} name={activeProfile?.nickname || ''} avatarId={avatarId}
            onOpenIsland={(id) => handleOpenLearningPath(id)} />
        ) : (
          <DynamicPhaserGame
            wordGardenStatus={wordGardenStatus}
            wordGardenCompletedLevels={gardenOverall?.completed??0}
            wordGardenTotalLevels={gardenOverall?.total??73}
            plazaCompletedLevels={plazaProgress?.completedLevels??0}
            forestCompletedLevels={(forestProgress?.completedLevels??0)+(sequenceProgress?.completedLevels??0)+(detectiveProgress?.completedLevels??0)}
            harborCompletedLevels={harborCompleted??0}
            islandStates={islandStatesForMap}
            onOpenLearningPath={handleOpenLearningPath}
            onToast={showToast}
          />
        )}
      </main>

      {/* 3. Sıradaki macera: bir büyük "Oyna"; ada şeridinden seçilen adanın kartı. */}
      {isCompactHome ? (
        <div aria-hidden={isWorldLocked} inert={isWorldLocked}
          className={`kids-path-bar ${isWorldLocked ? 'kids-path-bar--hidden' : ''}`}>
          <KidsNextStepCard variant="bar" name={activeProfile?.nickname || ''} avatarId={avatarId}
            status={journeyLoad} next={nextStep} onPlay={handleOpenCourseSurface}
            onOpenJourney={openJourney} onRetry={handleRetryJourney} />
        </div>
      ) : (
      <aside
        aria-hidden={isWorldLocked}
        inert={isWorldLocked}
        aria-label={isIslandPinned ? 'Seçili ada bilgisi' : 'Sıradaki macera'}
        className={`kids-island-detail ${isWorldLocked ? 'kids-island-detail--hidden' : ''}`}
      >
        {!isIslandPinned ? (
          <KidsNextStepCard variant="card" name={activeProfile?.nickname || ''} avatarId={avatarId}
            status={journeyLoad} next={nextStep} onPlay={handleOpenCourseSurface}
            onOpenJourney={openJourney} onRetry={handleRetryJourney} />
        ) : (
        <div className="kids-island-detail-inner" style={{['--island-accent' as string]:currentIslandDef.accentBorder}}>
          <button type="button" className="kids-island-close"
            onClick={handleShowWorldOverview} aria-label="Ada kartını kapat, sıradaki maceraya dön">✕</button>
          <div className="kids-island-heading">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="kids-island-thumb" src={islandThumb(focusedIsland)} alt="" width={72} height={72} decoding="async" />
            <div>
              <p className="kh-eyebrow">{currentIslandDef.emoji} Ada</p>
              <h2>{currentIslandDef.nameTr}</h2>
              <small>{currentIslandDef.subtitleTr}</small>
            </div>
          </div>
          <p className="kids-island-description">{currentIslandDef.descriptionTr}</p>
          {currentIslandDef.contentPublished ? (
            <>
              <div className="kids-island-meter-label">
                <span>{focusedCountText}</span>
                <strong>%{focusedPercent}</strong>
              </div>
              <div className="kh-meter" role="progressbar" aria-label="Seçili adanın öğrenme ilerlemesi"
                aria-valuemin={0} aria-valuemax={100} aria-valuenow={focusedPercent}>
                <span style={{width:String(focusedPercent)+'%'}}/>
              </div>
              <button className="kh-play" onClick={()=>handleOpenLearningPath(focusedIsland)}>
                <span className="kh-play-icon" aria-hidden="true">▶</span>
                <span>{focusedIsland==='speaking_harbor'?'Diyalog Limanı’na Gir':focusedIsland==='sentence_workshop'?'Yazı Atölyesi’ne Gir':focusedIsland==='language_academy'?'Keşif Akademisi’ne Gir':focusedIsland==='listening_forest'?'Hikâye Ormanı’na Gir':focusedIsland==='story_castle'?'Uyanan Meydan’a Gir':
                  gardenOverall?.completedWorlds===6?'Yeniden Keşfet':'Kelime Bahçesi’ne Gir'}</span>
              </button>
            </>
          ) : (
            <div className="kids-island-locked" role="status">
              {currentIslandDef.isUnlockedDefault?'✨ Bu adanın maceraları hazırlanıyor.':
                '🔒 Bu adanın maceraları henüz açılmadı.'}
            </div>
          )}
        </div>
        )}
      </aside>
      )}

      {/* 4. Ada şeridi (geniş ekran): altı adanın resmi ve gerçek ilerleme halkası; klavyeyle de gezilir. */}
      {!isCompactHome && (
      <nav aria-label="Altı ada arasında gezin" aria-hidden={isWorldLocked} inert={isWorldLocked}
        className={`kids-world-dock ${isWorldLocked ? 'kids-world-dock--hidden' : ''}`}>
        {ARCHIPELAGO_ISLANDS_ORDERED.map(island=>{
          const selected=isIslandPinned&&focusedIsland===island.id;
          const playable=island.contentPublished;
          const state=islandStates.find(item=>item.id===island.id);
          const completed=playable&&(island.id==='story_castle'?plazaProgress?.completedLevels===6:
            island.id==='listening_forest'?(forestProgress?.completedLevels??0)+(sequenceProgress?.completedLevels??0)+(detectiveProgress?.completedLevels??0)===18:
            island.id==='speaking_harbor'?harborCompleted===5:
            island.id==='sentence_workshop'?workshopCompleted===5:
            island.id==='language_academy'?academyCompleted===6:gardenOverall?.completedWorlds===6);
          return <button key={island.id} type="button"
            onClick={()=>handleFocusIsland(island.id)}
            aria-pressed={selected}
            aria-label={`${island.nameTr} adasını seç`}
            title={`${island.nameTr}: adayı seç, maceraya bilgi kartından gir`}
            data-selected={selected}
            data-available={playable}
            data-look={state?.look??'unknown'}
            data-next={state?.isNext?'true':'false'}
            className="kids-dock-island">
            <span className="kids-dock-ring" style={{'--p':String(state?.percent??0)} as React.CSSProperties} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={islandThumb(island.id)} alt="" width={56} height={56} decoding="async" />
              {state?.isNext&&<span className="kids-dock-star">★</span>}
            </span>
            <span className="kids-dock-copy">
              <span className="kids-dock-title">{island.nameTr}</span>
              <span className="kids-dock-status">{selected?'✓ Seçili':completed?(state?.upcoming?'✓ Bölge bitti':'✓ Tamamlandı'):state?.isNext?'★ Sıradaki':playable?'✦ Ada Seç':'🔒 Yakında'}</span>
            </span>
          </button>;
        })}
      </nav>
      )}

      {/* 5. BULUT GEÇİŞ ANİMASYONU */}
      <CloudTransition
        isActive={isTransitionActive}
        onCovered={handleTransitionCovered}
        onComplete={handleTransitionComplete}
      />

      {/* 6. ÖĞRENME PATİKASI VE DERS MODALI */}
      {isJourneyOpen&&activeProfile&&<EnglishJourneyDashboard
        key={activeProfile.id+':'+(activeProfile.englishLevel??'Pre-A1')}
        profileId={activeProfile.id} playerName={activeProfile.nickname}
        placement={activeProfile.englishLevel??'Pre-A1'} gradeLevel={activeProfile.gradeLevel??null}
        onClose={()=>setIsJourneyOpen(false)} onOpenSurface={handleOpenCourseSurface}
      />}
      {activeRegion==='word_garden'&&(
        <LearningPathModal
          key={activeProfile?.id+':'+(journeySurface??'garden-overview')}
          regionId={activeRegion}
          initialSurface={journeySurface}
          profileId={activeProfile?.id || ''}
          playerName={activeProfile?.nickname}
          coinBalance={coinBalance}
          onOpenPassport={()=>{handleCloseLearningPath();setIsPassportOpen(true);}}
          englishLevel={activeProfile?.englishLevel || 'Pre-A1'}
          gradeLevel={activeProfile?.gradeLevel ?? null}
          onClose={handleCloseLearningPath}
          onRegionCompleted={handleRegionCompleted}
          onColorProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onNumberProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onFoodProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onFamilyProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onTempleProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onAlphabetProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          onThemeProgressSaved={() => { if (activeProfile) void loadProfileAndProgress(activeProfile); }}
          initialCompletedLevels={wordGardenCompletedLevels}
          initialStarsByLevel={wordGardenStarsByLevel}
          onProgressUpdate={async (_completed, _total, levelOrder, starsEarned, telemetry) => {
            if (!activeProfile) throw new Error('Aktif çocuk profili bulunamadı.');
            const result = await saveWordGardenLevelCompletion(
              getProgressRepository(), activeProfile.id, levelOrder, starsEarned, telemetry
            );
            setWordGardenCompletedLevels(result.completedLevels);
            setWordGardenStarsByLevel(result.starsByLevel);
            setTotalStars(await getProgressRepository().getTotalStars(activeProfile.id));
            await loadProfileAndProgress(activeProfile);
          }}
        />
      )}

      {activeRegion==='story_castle'&&activeProfile&&
        <SentencePlazaAdventure key={activeProfile.id} profileId={activeProfile.id}
          gradeLevel={activeProfile.gradeLevel??null}
          englishLevel={activeProfile.englishLevel??'Pre-A1'}
          onBack={handleCloseLearningPath}
          onSaved={()=>void loadProfileAndProgress(activeProfile)}/>}
      {activeRegion==='speaking_harbor'&&activeProfile&&
        <HarborSpeechAdventure key={activeProfile.id} profileId={activeProfile.id}
          gradeLevel={activeProfile.gradeLevel??null}
          englishLevel={activeProfile.englishLevel??'Pre-A1'}
          onBack={handleCloseLearningPath}
          onSaved={()=>void loadProfileAndProgress(activeProfile)}/>}
      {activeRegion==='sentence_workshop'&&activeProfile&&
        <WritingWorkshopAdventure key={activeProfile.id} profileId={activeProfile.id}
          gradeLevel={activeProfile.gradeLevel??null}
          englishLevel={activeProfile.englishLevel??'Pre-A1'}
          onBack={handleCloseLearningPath}
          onSaved={()=>void loadProfileAndProgress(activeProfile)}/>}
      {activeRegion==='language_academy'&&activeProfile&&
        <AcademyAdventure key={activeProfile.id} profileId={activeProfile.id}
          gradeLevel={activeProfile.gradeLevel??null}
          englishLevel={activeProfile.englishLevel??'Pre-A1'}
          onBack={handleCloseLearningPath}
          onSaved={()=>void loadProfileAndProgress(activeProfile)}/>}
      {activeRegion==='listening_forest'&&activeProfile&&
        <StoryForestHome key={activeProfile.id+':'+(journeySurface??'forest-home')}
          initialGame={journeySurface==='forest.discovery'?'discover':journeySurface==='forest.sequence'?'sequence':journeySurface==='forest.detective'?'detective':'home'}
          profileId={activeProfile.id}
          gradeLevel={activeProfile.gradeLevel??null}
          englishLevel={activeProfile.englishLevel??'Pre-A1'}
          onBack={handleCloseLearningPath}
          onSaved={()=>void loadProfileAndProgress(activeProfile)}/>}
      {isAudioSettingsOpen&&<AudioSettingsPanel onClose={()=>setIsAudioSettingsOpen(false)}/>}

      {isPassportOpen&&activeProfile&&<KidsPassport
        key={activeProfile.id}
        profileId={activeProfile.id}
        nickname={activeProfile.nickname}
        avatarId={activeProfile.avatarId}
        gradeLevel={activeProfile.gradeLevel??null}
        englishLevel={activeProfile.englishLevel??'Pre-A1'}
        onClose={()=>{setIsPassportOpen(false);void loadProfileAndProgress(activeProfile);}}
        onChanged={()=>void loadProfileAndProgress(activeProfile)}
      />}

      {/* 7. TOAST MESAJI */}
      {toastMessage && (
        <div className="absolute bottom-24 md:bottom-28 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/95 border border-sky-500/60 text-white text-xs md:text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-xl shadow-black/50 animate-bounce pointer-events-none text-center max-w-[90vw]">
          {toastMessage}
        </div>
      )}

      {isModeGateOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Oyun yolunu seç">
          <KidsWelcomeGate
            existingProfile={activeProfile}
            onContinue={() => setIsModeGateOpen(false)}
            onCreateProfile={handleFirstProfile}
            onOpenParent={() => setIsParentGateOpen(true)}
          />
        </div>
      )}

      {/* 8. MODALLAR (Profil, Ebeveyn Kapısı, Yetişkin Bulut Hesabı) */}
      {isProfileModalOpen && (
        <ProfileSelectorModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onProfileSwitched={handleProfileSwitched}
          onOpenParentGate={() => {
            setIsProfileModalOpen(false);
            setIsParentGateOpen(true);
          }}
        />
      )}

      {isParentGateOpen && (
        <ParentalGateModal
          isOpen={isParentGateOpen}
          onClose={() => setIsParentGateOpen(false)}
          onSuccess={() => {
            setIsParentGateOpen(false);
            setIsAdultAccountModalOpen(true);
          }}
        />
      )}

      {isAdultAccountModalOpen && (
        <AdultAccountModal
          isOpen={isAdultAccountModalOpen}
          onClose={() => setIsAdultAccountModalOpen(false)}
          onSyncCompleted={() => { void handleCloudProfilesChanged(); }}
        />
      )}
    </div>
  );
}
