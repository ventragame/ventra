'use client';
import React from 'react';
import type {GardenDistrictId} from './world/gardenTheme';
import {cardArt} from '@/lib/learning/cardArt';

/**
 * The world's adventure-card picture (lib/learning/cardArt.ts): a painted scene with the
 * world's own cast, locally hosted, never a remote fetch. Phones get a square crop around the
 * cast. Parent world cards expose the full accessible name, progress and status; artwork is
 * decorative.
 */
export function DistrictPreviewArt({id}:{id:GardenDistrictId}){
 const description=id==='animals'?'Hayvanlarla dolu çayır':
  id==='colors'?'Işıltılı renk korusu':
  id==='numbers'?'Kristal sayı vadisi':
  id==='food'?'Meyve ve ekmek tezgâhlı pazar':
  id==='family'?'Renkli aile köyü':
  id==='sanctuary'?'Işıklı keşif tapınağı':'Kelime Bahçesi';
 const art=cardArt('garden',id);
 return <picture className="wg-card-media" title={description}>
  <source media="(max-width: 640px)" type="image/webp" srcSet={art.mobile}/>
  <img className="wg-card-artwork" src={art.desktop} width={1200} height={750}
   alt="" aria-hidden="true" loading="lazy" decoding="async"/>
 </picture>;
}
