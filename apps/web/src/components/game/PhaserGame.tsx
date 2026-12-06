'use client';

import React, { useEffect, useRef, useState, memo } from 'react';
import Phaser from 'phaser';
import { WorldScene, type IslandStatesUpdate } from './scenes/WorldScene';
import { EventBus, isWorldInputLocked } from '@/lib/game/EventBus';

interface PhaserGameProps {
  wordGardenStatus: 'dormant' | 'blooming';
  wordGardenCompletedLevels?: number;
  wordGardenTotalLevels?: number;
  plazaCompletedLevels?: number;
  forestCompletedLevels?: number;
  harborCompletedLevels?: number;
  /** Kids home V2: sleeping / awake / complete islands and the next one. */
  islandStates?: IslandStatesUpdate;
  onOpenLearningPath: (regionId: string) => void;
  onToast: (msg: string) => void;
}

const PhaserGameComponent: React.FC<PhaserGameProps> = ({
  wordGardenStatus,
  wordGardenCompletedLevels = 0,
  wordGardenTotalLevels = 73,
  plazaCompletedLevels = 0,
  forestCompletedLevels = 0,
  harborCompletedLevels = 0,
  islandStates,
  onOpenLearningPath,
  onToast
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  // Until the first frame is drawn the island art is still downloading; a
  // small picture of the home island holds its place so the sky is never empty.
  const [sceneReady, setSceneReady] = useState(false);
  const [posterGone, setPosterGone] = useState(false);

  const callbacksRef = useRef({ onOpenLearningPath, onToast });
  // The scene reads the latest island looks when it starts (it may start after they arrive).
  const islandStatesRef = useRef(islandStates);
  islandStatesRef.current = islandStates;
  callbacksRef.current = { onOpenLearningPath, onToast };

  useEffect(() => {
    let isCancelled = false;
    const applyFrameBudget = () => {
      const game=gameRef.current;
      if(!game)return;
      try {
        const sleeping=game.scene.isSleeping('WorldScene');
        // The shared lock survives a remount of this component; a ref did not.
        const shouldSleep=isWorldInputLocked() || document.hidden;
        if(shouldSleep && !sleeping)game.scene.sleep('WorldScene');
        else if(!shouldSleep && sleeping)game.scene.wake('WorldScene');
      } catch {
        // Scene may not have finished its initial Phaser preload.
      }
    };
    const onWorldLock=()=>applyFrameBudget();
    EventBus.on('SET_WORLD_INPUT_LOCKED',onWorldLock);
    // A scene can only sleep once it runs; a lock sent while it loaded applies then.
    EventBus.on('WORLD_SCENE_READY',applyFrameBudget);
    const onSceneReady=()=>setSceneReady(true);
    EventBus.on('WORLD_SCENE_READY',onSceneReady);
    document.addEventListener('visibilitychange',applyFrameBudget);

    const timer = setTimeout(() => {
      if (isCancelled || !containerRef.current || gameRef.current) return;
      console.log('[PhaserGame] Initializing archipelago Phaser.Game instance...');

      while (containerRef.current.firstChild) {
        containerRef.current.removeChild(containerRef.current.firstChild);
      }

      // Phaser WebGL şeffaf kanvas yapılandırması (Gökyüzü CSS kompozitöründe kusursuz render edilir)
      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        parent: containerRef.current,
        width: '100%',
        height: '100%',
        transparent: true,
        render: {
          powerPreference: 'high-performance',
          antialias: true,
          roundPixels: true,
          batchSize: 4096
        },
        fps: {
          target: 60,
          min: 30,
          smoothStep: true
        },
        scale: {
          mode: Phaser.Scale.RESIZE,
          autoCenter: Phaser.Scale.CENTER_BOTH
        },
        // Image elements share the browser's image cache, so the island the
        // page preloads (see app/kids/page.tsx) is not downloaded twice.
        loader: { imageLoadType: 'HTMLImageElement' },
        scene: [WorldScene]
      };

      const game = new Phaser.Game(config);
      gameRef.current = game;

      if (typeof window !== 'undefined') {
        (window as any).Phaser = Phaser;
        (window as any).__VENTRA_PHASER_GAME__ = game;
        (window as any).__EVENT_BUS__ = EventBus;
      }

      game.scene.start('WorldScene', { wordGardenStatus, wordGardenCompletedLevels,wordGardenTotalLevels,plazaCompletedLevels,forestCompletedLevels,harborCompletedLevels,
        islandStates: islandStatesRef.current });
      applyFrameBudget();
    }, 16);

    const handleOpenPath = (regionId: string) => {
      callbacksRef.current.onOpenLearningPath(regionId);
    };

    const handleToast = (msg: string) => {
      callbacksRef.current.onToast(msg);
    };

    EventBus.on('OPEN_LEARNING_PATH', handleOpenPath);
    EventBus.on('SHOW_TOAST', handleToast);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      console.log('[PhaserGame] Cleaning up archipelago Phaser.Game instance...');
      EventBus.off('OPEN_LEARNING_PATH', handleOpenPath);
      EventBus.off('SHOW_TOAST', handleToast);
      EventBus.off('SET_WORLD_INPUT_LOCKED',onWorldLock);
      EventBus.off('WORLD_SCENE_READY',applyFrameBudget);
      EventBus.off('WORLD_SCENE_READY',onSceneReady);
      document.removeEventListener('visibilitychange',applyFrameBudget);

      if (gameRef.current) {
        if (typeof window !== 'undefined' && (window as any).__VENTRA_PHASER_GAME__ === gameRef.current) {
          delete (window as any).__VENTRA_PHASER_GAME__;
        }
        gameRef.current.destroy(true, false);
        gameRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    EventBus.emit('UPDATE_REGION_STATE', wordGardenStatus);
  }, [wordGardenStatus]);

  useEffect(() => {
    if (typeof wordGardenCompletedLevels === 'number') {
      EventBus.emit('UPDATE_ISLAND_PROGRESS', {
        islandId: 'word_garden',
        completed: wordGardenCompletedLevels,
        total: wordGardenTotalLevels
      });
    }
  }, [wordGardenCompletedLevels,wordGardenTotalLevels]);

  useEffect(()=>{
    EventBus.emit('UPDATE_ISLAND_PROGRESS',{islandId:'story_castle',completed:plazaCompletedLevels,total:6});
  },[plazaCompletedLevels]);
  useEffect(()=>{
    EventBus.emit('UPDATE_ISLAND_PROGRESS',{islandId:'listening_forest',completed:forestCompletedLevels,total:18});
  },[forestCompletedLevels]);
  useEffect(()=>{
    EventBus.emit('UPDATE_ISLAND_PROGRESS',{islandId:'speaking_harbor',completed:harborCompletedLevels,total:5});
  },[harborCompletedLevels]);
  const islandStatesKey = islandStates ? JSON.stringify(islandStates) : '';
  useEffect(()=>{
    if(islandStatesRef.current)EventBus.emit('UPDATE_ISLAND_STATES',islandStatesRef.current);
  },[islandStatesKey]);

  return (
    <>
    <div
      ref={containerRef}
      id="phaser-game-container"
      className="w-full h-full relative overflow-hidden select-none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        touchAction: 'none',
        userSelect: 'none',
        background: 'transparent' // CSS cinematic sky lives below this transparent Phaser canvas
      }}
    />
    {!posterGone && (
      <div
        className="ventra-world-poster"
        data-ready={sceneReady ? 'true' : 'false'}
        onTransitionEnd={() => { if (sceneReady) setPosterGone(true); }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/kids-islands/thumbs/word_garden-320.webp" alt="" width={320} height={320} decoding="async" />
        {!sceneReady && <span role="status" className="sr-only">Adalar yükleniyor…</span>}
      </div>
    )}
    </>
  );
};

export const PhaserGame = memo(PhaserGameComponent, (prev, next) => {
  return (
    prev.wordGardenStatus === next.wordGardenStatus &&
    prev.wordGardenCompletedLevels === next.wordGardenCompletedLevels &&
    prev.wordGardenTotalLevels === next.wordGardenTotalLevels &&
    prev.plazaCompletedLevels === next.plazaCompletedLevels &&
    prev.forestCompletedLevels === next.forestCompletedLevels &&
    prev.harborCompletedLevels === next.harborCompletedLevels &&
    JSON.stringify(prev.islandStates ?? null) === JSON.stringify(next.islandStates ?? null)
  );
});

export default PhaserGame;
