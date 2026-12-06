import type { IslandId } from '@ventra/shared';

/** Artwork-local label anchors (world pixels). Two-tier waterfall compositions
 * cannot share the same plaque offset without overlapping the next island. */
export interface ArchipelagoBadgeAnchor { x:number; y:number; }
export const ARCHIPELAGO_DESKTOP_BADGES:Readonly<Record<IslandId,ArchipelagoBadgeAnchor>>=Object.freeze({
  word_garden:       {x:252,y:174}, // right of waterfall, clear of Academy
  listening_forest:  {x:265,y:140},
  speaking_harbor:   {x:252,y:105}, // right of harbor, clear of Workshop
  sentence_workshop: {x:0,y:-253}, // right of lower island, clear of dock
  story_castle:      {x:0,y:242},  // above castle; below Forest plaque
  language_academy:  {x:0,y:236}
});
export function archipelagoBadgeAnchor(id:IslandId,portrait:boolean):ArchipelagoBadgeAnchor {
  // On a narrow screen we focus one island at a time; side plaques would
  // leave the viewport. Keep the plaque below the featured illustration.
  return portrait?{x:0,y:223}:ARCHIPELAGO_DESKTOP_BADGES[id];
}

/** Kids home V2: on wide screens the "play next" card sits bottom-left
 * (kids-world-premium.css: width 340 px up to 1240 px, then 372 px, left
 * margin clamp(14px,2.4vw,40px)). The panorama keeps that column free. */
export function archipelagoLeftReservePixels(viewportWidth:number):number {
  if(!Number.isFinite(viewportWidth)||viewportWidth<=900)return 0;
  const card=viewportWidth<=1240?340:372;
  const margin=Math.min(40,Math.max(14,viewportWidth*0.024));
  return Math.round(card+margin+18);
}

/** The panorama is centred in the space right of the card, not on screen. */
export function archipelagoOpticalShiftPixels(viewportWidth:number):number {
  const reserve=archipelagoLeftReservePixels(viewportWidth);
  return reserve>0?Math.round((reserve-20)/2):0;
}

export interface ArchipelagoCameraFrameInput {
  width: number;
  height: number;
  bounds: { width: number; height: number; centerX: number; centerY: number };
  mode: 'focus' | 'overview';
  target?: { x: number; y: number };
}
export interface ArchipelagoCameraFrame { x: number; y: number; zoom: number; }

/** Fit the world into the area not covered by the HUD, detail sheet and dock.
 * An explicit overview ALWAYS fits the six islands, including on portrait phones.
 */
export function archipelagoCameraFraming({
  width, height, bounds, mode, target
}: ArchipelagoCameraFrameInput): ArchipelagoCameraFrame {
  const shortLandscape = width <= 900 && height <= 520;
  const narrow = width <= 900;
  // The desktop panorama needs a different composition from the single-island
  // camera. Preserve the existing <=900px framing exactly as it is.
  const desktopOverview = !narrow && mode === 'overview';
  const top = desktopOverview
    ? Math.min(110, Math.max(84, height * 0.13))
    : narrow ? (shortLandscape ? 64 : 94) : 96;
  // Desktop: the island dock (bottom right) is ~138 px tall, ~104 px below 900 px
  // height (kids-world-premium.css); the bottom row of islands stays above it.
  const bottom = desktopOverview
    ? (height >= 900 ? 156 : 122)
    : narrow ? (mode === 'overview' ? 86 : shortLandscape ? 88 : 230) : 240;
  const availableWidth = Math.max(160, width - (width <= 900 ? 36 : 160));
  const availableHeight = Math.max(110, height - top - bottom);
  let zoom: number;
  let x: number;
  let y: number;

  if (mode === 'focus' && target) {
    // The island illustration spans 460 world pixels in WorldScene.
    zoom = Math.max(0.22, Math.min(1.05, availableWidth / 460, availableHeight / 460));
    x = target.x;
    y = target.y + (bottom - top) / (2 * zoom);
    if (shortLandscape) {
      // Leave the left-hand detail sheet clear in landscape phone layouts.
      x -= Math.min(110, width * 0.12) / zoom;
    }
  } else {
    const inset = desktopOverview ? 100 : narrow ? 100 : 150;
    // Desktop: the islands must also fit beside the left card (20 px air each side).
    const fitWidth = desktopOverview
      ? Math.max(160, width - archipelagoLeftReservePixels(width) - 40) / bounds.width
      : availableWidth / (bounds.width + inset);
    zoom = Math.max(0.12, Math.min(1.15, fitWidth,
      availableHeight / (bounds.height + inset)));
    x = bounds.centerX;
    y = bounds.centerY + (bottom - top) / (2 * zoom);
  }
  return { x, y, zoom };
}
