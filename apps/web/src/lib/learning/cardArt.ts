/**
 * Adventure-card art (2026-12-09): one painted key-art picture per game card, shown only on the
 * island chapter cards and the Word Garden world cards. Each picture is an SDXL environment with
 * the game's own painted cast composited in front (provenance: docs/VENTRA_CARD_ART_V1.md).
 * Desktop is 1200x750 (the 16:10 card window); phones get a 560x560 crop around the cast.
 */
export type CardArtIsland='garden'|'sentence'|'forest'|'harbor'|'writing'|'academy';
export type CardArt={readonly desktop:string;readonly mobile:string};

export const CARD_ART_ROOT='/assets/card-art/v1/';

export function cardArt(island:CardArtIsland,id:string|number):CardArt{
 const base=CARD_ART_ROOT+island+'-'+id;
 return {desktop:base+'.webp',mobile:base+'_m.webp'};
}

/** Every card picture that ships, for asset tests. */
export const CARD_ART_IDS:Readonly<Record<CardArtIsland,readonly (string|number)[]>>={
 garden:['animals','colors','numbers','food','family','sanctuary'],
 sentence:[1,2,3,4,5,6],
 forest:[1,2,3],
 harbor:[1,2,3,4,5],
 writing:[1,2,3,4,5],
 academy:[1,2,3,4,5,6]
};
