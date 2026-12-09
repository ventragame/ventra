# Ventra repository agent instructions

## Mandatory context — read first
- [docs/VENTRA_PRODUCT_CHARTER.md](docs/VENTRA_PRODUCT_CHARTER.md) defines the product's canonical scope and explicit exclusions.
- [docs/PRODUCT_ROADMAP.md](docs/PRODUCT_ROADMAP.md) tracks work priority and acceptance gates.
- [docs/VENTRA_ENGLISH_LEARNING_JOURNEY_V2.md](docs/VENTRA_ENGLISH_LEARNING_JOURNEY_V2.md) is the **canonical six-island learning path, level policy and future island GDD backlog**.
- [docs/ventra-language-v1/01-PRODUCT-VISION-AND-PRD.md](docs/ventra-language-v1/01-PRODUCT-VISION-AND-PRD.md) and [docs/ventra-language-v1/03-GAME-DESIGN-DOCUMENT.md](docs/ventra-language-v1/03-GAME-DESIGN-DOCUMENT.md) are historical language-learning pedagogy/design references, not current implementation status.

## Product constraints: do not deviate
- Ventra is a **gamified LANGUAGE LEARNING product**, currently children's English. NOT a generic educational game, STEM, math, engineering or economics platform.
- Any new world/mission must explicitly teach identifiable **English vocabulary, listening, reading, recognition, understanding, directives or simple phrases** for its target grade and Pre-A1/A1/A2 level.
- A child must not be able to master the central mission without using the target language skill. Merely renaming a math game with English words does not qualify.
- Food Market (**Lezzet Pazarı**) teaches **food/drink English words, pronunciation, recognition and simple shopping phrases**. No required calculations, making change, market profit, economic strategy or budget puzzles.
- Animal Meadow = animals, Color Grove = colors, Number Valley = English numbers (not arithmetic), Family Village = family/home/daily language, Discovery Temple = integrated English review.
- Do not propose standalone math, STEM, finance or engineering worlds without explicit new product-owner approval and a dated ADR changing the charter.
- Stars/coins are language-learning motivation only; parent-only paid currency requires verified store payment and authoritative server ledger. Teacher/class administration supports this same language curriculum, not a separate subject platform.
- Preserve existing offline profiles, learner evidence, grade policy, P3 repetition, RLS/parent permissions, and payment-disabled safeguards.

## Before implementing a new game
1. Record the exact English vocabulary/phrases and listening/recognition/application skills, grade/CEFR starting scope.
2. Specify interaction mechanics that genuinely require the language, and evidence captured separately for hint/voice/text.
3. Check replay variation, parental safety, touch accessibility, offline records and backward compatibility.
4. Do not assert release readiness merely from tests/CI; require device and child-user acceptance.
5. If requirements conflict with the charter, stop and obtain the product owner's explicit strategic decision; update the dated decision record before changing scope.

This instruction file does not itself establish a new delivery/deployment authorization.

- **G3 English Temple** is playable: five chambers and 25 English transfer/review missions; it remixes earlier animal, color, number, food and family English concepts. Do not replace the English learning outcomes with generic puzzles, money/math mechanics or unrelated domains. See [G3 GDD](docs/G3_TEMPLE_PREMIUM_GDD_AND_ACCEPTANCE.md).

## Learning Journey v2: preserve forever
- Six large islands: Kelime Bahçesi → Cümle Meydanı → Hikâye Ormanı → Diyalog Limanı → Yazı Atölyesi → Keşif Akademisi. **Only the first is published**.
- Legacy IDs are permanent: `word_garden, story_castle, listening_forest, speaking_harbor, sentence_workshop, language_academy`. The visible name/art/route may change; do not migrate or silently rename progress keys.
- Every Word Garden mission must use BOTH profile grade and English placement; follow `gradeAwareLearningPolicy.ts` and `learningJourney.ts`. Do not equate grade to CEFR. New vocabulary needs an explicit tier, evidence/correct speech, first-discovery gating, age-appropriate content and tests.
- Upcoming five big islands require new actual mechanics and offline learner evidence; NEVER claim they are playable merely because labels have been renamed.

## CM1 / Uyanan Meydan playable (2026-11-02)
- `story_castle` now has **only its first production region**, Uyanan Meydan, containing 6 sequential saved English sentence missions. The other four planned Cümle Meydanı regions are still **locked**; do not report the entire island as finished.
- Canonical curriculum, art and acceptance: [docs/CM1_UYANAN_MEYDAN_GDD_ACCEPTANCE.md](docs/CM1_UYANAN_MEYDAN_GDD_ACCEPTANCE.md).
- Game ID `island_sentence_square_plaza` is permanent, 6 levels, session-idempotent, offline first. Sentence answer evidence distinguishes independent construction from listening and hint assistance; no auto CEFR upgrade.
- Always open published world through `/kids` and its existing profile, never create synthetic child profile. No release claim before real device and language-teacher testing.

### Hareket Büyüsü CM1 mission 4 (2026-11-03)
- Canonical [GDD and acceptance](docs/CM1_HAREKET_BUYUSU_V2.md). Specialized gameplay components are in `apps/web/src/components/learning/sentence/MovementMagic*`; curriculum in `apps/web/src/lib/learning/movementMagicEngine.ts`.
- Preserve old game ID `island_sentence_square_plaza` and level 4. Save the full 12/16/20-question `PlazaDeck` using existing `saveSentencePlazaMission` and never claim official CEFR placement.
- Music state `movement` inherits child opt-in; don't override global mute. Four future sentence regions remain locked. Do not deploy without approval.

### İstekler Meydanı CM1 mission 5 (2026-11-03)
- [Teaching/design/QA acceptance](docs/CM1_ISTEKLER_MEYDANI_PREMIUM_GDD.md). New curriculum `apps/web/src/lib/learning/wishFestivalEngine.ts`, original interactive stage and gameplay in `apps/web/src/components/learning/sentence/WishFestival*`.
- Mission 5 persists using **existing** game ID `island_sentence_square_plaza` and level 5. Do not create new rewards on partial sessions, invent user levels, or publish locked future islands. Respect adult opt-in to music and existing central voice controls. No production deploy.

### Fener Festivali — canonical Uyanan Meydan mission 6 (2026-11-03)
- Curriculum: `apps/web/src/lib/learning/lanternFestivalEngine.ts`. Scene and gameplay: `apps/web/src/components/learning/sentence/LanternFestival*`. [GDD & tests](docs/CM1_FENER_FESTIVALI_PREMIUM_GDD.md).
- Must preserve `island_sentence_square_plaza` level 6, answer evidence, user-approved sound opt-in, sequential unlocking and locked future regions. No simulated progress, no production deployment and no DB migrations without explicit approval.

### Mobile-first Hayvan Çayırı acceptance (2026-11-03)
- Implementation: `apps/web/src/components/learning/activities/AnimalMeadowAdventure.tsx` + `MobileMeadowWorld.tsx` + `animal-meadow.css`; teaching contract [docs/HAYVAN_CAYIRI_MOBILE_FIRST_ACCEPTANCE.md](docs/HAYVAN_CAYIRI_MOBILE_FIRST_ACCEPTANCE.md).
- At <=767px, lightweight accessible HTML animal/habitat selection uses the *same* callback as desktop Phaser; do not create a separate progress/reward system. Preserve the 40 painted WebP animals (`assets/animals/painted`, provenance [docs/ANIMAL_MEADOW_PAINTED_ART_V4.md](docs/ANIMAL_MEADOW_PAINTED_ART_V4.md)), optimized `word_garden_mobile.webp`, audio/TTS fallback, Pre-A1/A1/A2 placement independent of grade.
- Real Android APK / iOS WebView acceptance is a separate gate; no production deploy or live DB migrations without user approval.

## Harf Korusu P1 — 16 November 2026

Harf Korusu is an optional mini-area under word_garden and does not create a seventh main island. New ID island_word_garden_alphabet has independently saved levelId for each of 12 lessons and three placements. Keep existing six world IDs, stored progress, stars and access gates unchanged. The P0 English outcome catalog now includes garden.alphabet for letter names and basic real-word phonics. A1 phonics is partial, A2 phonics is still unimplemented; device TTS is NOT a professional isolated phoneme recording. Do not label tile-based word building as independent writing mastery. Review docs/VENTRA_ALPHABET_GROVE_P1.md before extending.

## P2 Guided Journey — 2026-11-17
Canonical read-only course model: apps/web/src/lib/learning/englishCourseJourney.ts; user interface: apps/web/src/components/learning/journey/EnglishJourneyDashboard.tsx. P0 CURRICULUM_SURFACES stays the one authority for playable game IDs. Never suggest unavailable games, never treat missing/failed progress reads as zero, never infer mastery from stars. Respect old whole-island completions and the existing animals→colors→numbers locks. Keep 'Oyun Yolum' mode selection separate from 'İngilizce Yolculuğum'. See docs/VENTRA_ENGLISH_JOURNEY_P2.md.


## Kids P3 Tema Kasabası — 2026-11-17

Source content: apps/web/src/lib/learning/themeQuestCatalog.ts (8 themes × 3 English bands, 254 lexemes and 120 example phrases). Deterministic age-/English-aware lesson generation: themeQuestEngine.ts; profile-isolated 72 levelIds, existing game repo: themeQuestProgress.ts; 30-day local privacy-safe resume: themeQuestCheckpoint.ts. UI: components/learning/themes/ThemeTownAdventure.tsx. Entry: LearningPathModal/WordGardenDistrictMap and P2 garden.themes. Do NOT invent a seventh main island or overwrite existing six Garden world IDs. P0 now 28 topics/84 outcomes/15 surfaces (82 authored, 1 partial, 1 gap). Word and sentence taps do not prove CEFR mastery or spoken fluency. See docs/VENTRA_THEME_TOWN_P3.md for manual QA gates.

## All-games quality pass — 2026-11-22
Audit, fixes and open risks: [docs/VENTRA_ALL_GAMES_QUALITY_AUDIT_2026-11-22.md](docs/VENTRA_ALL_GAMES_QUALITY_AUDIT_2026-11-22.md). Preserve these invariants:
- `npm test` / `test:ci` run `scripts/run-tests.mjs`, which discovers every `tests/*.test.mjs`; never go back to a hand-written list. Source-layout tests must normalise CRLF.
- Level maps come from `lib/progress/levelProgressMap.ts`; a game with more than 10 level IDs must declare its count there. Activity titles come from `lib/progress/activityTitles.ts` and must match rewards `WORLD_GAMES` labels.
- Sentence builders compare words via `lib/learning/sentenceTokens.ts` (case is typography); typed/spoken answers via `lib/learning/englishAnswerText.ts` (contractions, digits, Turkish-keyboard ı/İ — never fuzzy). A lesson's on-screen example must not be the task answer.
- Audio that says the assessed answer makes that answer assisted, never independent. `SoundService` must never speak while microphone capture is active.
- Deleted profiles never receive progress; Escape inside a garden game must go through the game's `data-game-exit` control.
- Real-browser mobile checks: `npm --workspace=apps/web run qa:mobile` (needs a running app and `playwright-core`). Emulation is not device acceptance.
- Progress writes check the deleted-profile marker, the session id and the previous level inside ONE readwrite transaction (`readThenWrite` in `IndexedDBProgressRepository`); best-star/attempt rules live in `lib/progress/gameCompletionPlan.ts` for both repositories. Deleting a child profile goes through `ParentalGateModal`.
- Garden games move focus with `useQuestionFocus` (new question / mission result) only when focus was lost; modal dialogs use `lib/a11y/useDialogFocus.ts`. The first-play tutorial is replayed from the game's own help (`TutorialReplayButton`); the floating button is only a fallback.
- Local speech model progress comes from byte counts (`lib/speech/modelDownload.ts`, size + SHA-256 checks kept); never label a download as "listening". Harbor's "What is your name?" accepts `My name is <own name>` via the step's `personal:'name'` frame; nothing spoken is stored.
- Screens that replace an overview with a full-screen game (Word Garden) give focus back with `lib/a11y/useReturnFocus.ts`: entry controls carry `data-return-focus` (`view:<district>` or a stable key such as `featured`). Only keyboard users are scrolled; touch/mouse users see no change.
- Island home pages (2026-11-28): the five playable islands' overviews render through `components/learning/island/IslandHome.tsx` (one skeleton: top bar, continue hero with painted guide and English greeting, same four chapter states). Presentation rules live in `lib/learning/islandHomeModel.ts`; pass the island's real load state (`loading/ready/error`) and never show zero progress for a pending/failed read. Harbor speakers are painted WebPs with CSS/WAAPI moods (no Lottie, no lip sync). See [docs/VENTRA_ISLAND_HOMES_V1.md](docs/VENTRA_ISLAND_HOMES_V1.md).
- Kids home V2 (2026-12-06): the child's top bar holds avatar, stars, passport, sound and ONE grown-up button (`KidsAdultMenu`; parent/cloud still through `ParentalGateModal`). The single "Oyna" is the course journey's own `primary` recommendation via `nextStepFrom` (`lib/home/kidsHomeModel.ts`), never a new guess or a locked game. Unplayed islands "sleep" (paler), played ones wake, finished ones get a medal: a look, never a lock, and an unread progress is drawn normal (never sleeping or 0 %). Above 900 px the Phaser panorama keeps the card column free (`archipelagoLeftReservePixels`) and the dock height out of the bottom row; at ≤900 px no Phaser loads and `KidsSkyPath` shows the scrollable sky path. See [docs/VENTRA_KIDS_HOME_V2.md](docs/VENTRA_KIDS_HOME_V2.md). Island HOME pages and the Word Garden hub use the same daylight (`.ih-root[data-island]` palettes, cream hero panel, gold CTA; garden colours only in `word-garden-hub-day.css`, loaded last); since the same day every game is daylight too: all six island palettes are light with accents that pass 4.5:1 on cream, the frame has one gold primary and a cream result, Cümle Meydanı and the festivals use their `*-day.css` layers, the six garden games share `activities/garden-games-day.css` (every rule `body`-prefixed; the legibility floor still loads last). Painted scenes stay as painted (Fener Festivali's night scene is story). Don't reintroduce dark stage backgrounds; see docs/VENTRA_GAME_FRAME_V1.md "Gündüz".
- In-game frame (2026-11-28): all 18 games draw their top bar, step rail, progress, buttons and result card through `components/learning/game/GameFrame.tsx` (`GameTopBar`, `GameStepRail`, `GameResult`, `gf-btn--primary/secondary/tool`). Island colours come from `island/island-palette.css` (shared with IslandHome). Garden games pass `gameExit`; the top bar is the only progress display. Game scenes, characters and answer mechanics stay game-specific. Don't re-add per-game headers or buttons; delete the old CSS that overrides the frame instead of out-specifying it. See [docs/VENTRA_GAME_FRAME_V1.md](docs/VENTRA_GAME_FRAME_V1.md). World finales (2026-12-06): `GameFinale` is the gold "Büyük final" ribbon that crowns its `GameResult` (card turns gold); show it only when the whole world is really done (Sayı Vadisi: last chapter of the last path with the other paths finished). Result art never uses pictures with painted UI (the deleted `sentence-plaza/v5` mission covers carried ✓/✦/padlock badges, the Aile Köyü mastheads carry mock-up buttons); on ≥641px the result's action row is sticky (`.gf-result{overflow:clip}`).
- Daylight art (2026-11-29): Harf Korusu and Tema Kasabası use the frame's `tone="day"`. Their word and scene pictures come only from `lib/learning/learningArt.ts`: painted cut-outs in `public/assets/learning-art/painted/`, with meadow animals reused. Body-part words (2026-12-03) show one painted child with only the asked part in colour inside a gold ring; never a lone close-up (an ear read as "head"). "windy" is a pinwheel with wind strokes and leaves, never a cloud. No flat SVG word icons remain. A word picture must show exactly that word. A word without its own picture never shows an empty frame or "resim" wording: Harf Korusu shows its Turkish meaning card (2026-12-04). Since 2026-12-05 every word is pictured: "sat" is the "sit" child as an old photo labelled "dün" and is never offered together with "sit" (`ALPHABET_PICTURE_TWINS`); "skin" is the forearm under a magnifying glass. Clock words show a painted clock with exact hands (`CLOCK_TIMES`); days, months and relative-time words are a calendar card with Turkish labels that never spell the English answer; a homograph like "timetable" picks its picture by Turkish meaning (`SENSE_VISUALS`). See [docs/VENTRA_DAYLIGHT_ART_V1.md](docs/VENTRA_DAYLIGHT_ART_V1.md).
- Adventure cards (2026-12-09): island chapter cards and the six Word Garden world cards share `components/learning/cards/adventure-card.css`; their pictures come only from `lib/learning/cardArt.ts` (`public/assets/card-art/v1/`: one SDXL "lesson island" clay diorama per game, nothing pasted on, provenance and prompts in [docs/VENTRA_CARD_ART_V1.md](docs/VENTRA_CARD_ART_V1.md)). Each picture shows that game's actual English content (blue cat in the square, cat under the tree, jumping frog, dessert stall for "Can I have…"); no unrelated mascots or animals. Card art never contains text, digits or painted UI (badges, locks, ✓), and an island never borrows another island's picture. Pending/failed reads draw `loading`/`unknown`, never a lock or 0/N.
- The archipelago input lock is shared state: call `setWorldInputLocked` (never emit `SET_WORLD_INPUT_LOCKED` directly). `WorldScene` reads `isWorldInputLocked()` when it starts, because an island can open before the Phaser scene exists (fast entry, `?open=` links); `setInputLocked` re-syncs island hit zones both ways.
