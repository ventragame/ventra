# Macera kartı resimleri V1 (2026-12-09)

Ada ana sayfalarındaki bölüm kartları ve Kelime Bahçesi'nin "Altı büyülü dünya" kartları artık her oyun için ayrı bir **anahtar resim** gösteriyor. Her resim, konusuna uygun boyalı bir sahnenin önünde oyunun kendi karakterlerini gösteren küçük bir afiş. Kod: `apps/web/src/lib/learning/cardArt.ts` (`cardArt(ada, kimlik)`); dosyalar: `apps/web/public/assets/card-art/v1/`.

## Neden değişti

Eski kart resimleri aşağıdaki sorunlar yüzünden kaldırıldı ve silindi:

| Eski | Sorun |
|---|---|
| `sentence-plaza/v5/mission-1..6.webp` | Resmin içine arayüz çizilmişti: sol üstte simge rozeti, sağ üstte ✓ ve kilit. Kartın kendi rozetleriyle çakışıyordu. |
| `word-garden/modular-v4/{animals…sanctuary}.webp` | 720×360 boyutundaydı ve retina ekranda bulanıktı. "Keşif Tapınağı" yazısı ve "123" resmin içine gömülüydü. Kenarlarda beyaz hale vardı. |
| `writing-workshop/chapter-1..5.webp` | Karaktersiz masa görüntüleriydi. |
| Akademi kartları | Altı duraktan beşi başka adaların resimlerini kullanıyordu: Liman'ın festival, fener ve iskele sahneleri ile Orman'ın ağaç evi. Ada resmi de iki kez kullanılmıştı. |
| Liman kartları | Oyun içi sahne arka planlarıydı: 960×540 boyutunda ve 16–40 KB, fener sahnesi bomboştu. |
| Hikâye Ormanı kartları | Üç kartın üçünde de aynı tavşan vardı. |

Liman sahneleri, akademi durak resimleri ve Hikâye Ormanı sahneleri oyunların içinde kullanılmaya devam ediyor; yalnızca kartlardan çıkarıldılar.

## Nasıl üretildi

- **Sahne:** yerel GPU'da `stabilityai/stable-diffusion-xl-base-1.0` (fp16) ve `madebyollin/sdxl-vae-fp16-fix` ile üretildi. IP-Adapter kullanılmadı. Ayarlar: 1344×768, 30 adım, CFG 6.5, DPM-Solver++, her sahne için 3 tohum (11, 22, 33). Seçilen tohum aşağıdaki tabloda. Olumsuz istem metni, harfleri, sayıları, logoyu, arayüzü, insanları ve hayvanları dışarıda tutar; karakterler resme sonradan eklenir. İş dosyası: `C:\tmp\ventra-imagegen\make_card_jobs.py`.
- **Karakterler:** oyunun kendi boyalı figürleri kullanıldı (`animals/painted`, `story-forest/premium/characters`, `characters/painted`). Yeni karakter üretilmedi.
- **Birleştirme:** `C:\tmp\ventra-imagegen\compose_cards.py` aşağıdakileri yapar:
  - Sahneyi kartın 16:10 penceresine kırpar ve hafifçe yumuşatır.
  - Karakteri yerleştirir; ayak altına yumuşak bir temas gölgesi ekler. Uçan karakterlere yalnızca uzakta soluk bir gölge düşer.
  - Karakterin rengini %7 oranında sahnenin ışığına yaklaştırır.
  - Sonda tek bir ortak renk ayarı ve yumuşak bir vinyet uygular.
  - Yerleşim `card_layout.json` dosyasında.
- **Çıktı:** her kart için iki dosya:
  - `<ada>-<kimlik>.webp`: 1200×750, kalite 84.
  - `<ada>-<kimlik>_m.webp`: 560×560, karakterlerin çevresinden kare kırpım. Telefonda kartın sol tarafında görünür.
- **Lisans:** SDXL base 1.0 CreativeML Open RAIL++-M lisanslıdır ve ticari kullanıma izin verir. BRIA gibi ticari olmayan modeller kullanılmadı.

## Kartlar

| Dosya | Kart | Sahne işi · tohum | Karakterler |
|---|---|---|---|
| `garden-animals` | Hayvan Çayırı | `wg_animals` · 33 | sheep, cow, duck |
| `garden-colors` | Renk Korusu | `wg_colors` · 11 | parrot, butterfly_colourful |
| `garden-numbers` | Sayı Vadisi | `wg_numbers` · 33 | duck, duck, duck, frog |
| `garden-food` | Lezzet Pazarı | `wg_food` · 22 | squirrel, fox |
| `garden-family` | Aile Köyü | `wg_family` · 22 | bear, bear_cub, cat_white_bow |
| `garden-sanctuary` | Keşif Tapınağı | `wg_sanctuary` · 33 | rabbit_reading, owl |
| `sentence-1` | Renklerin Uyanışı | `cm1_colors` · 22 | dog_puppy, butterfly, cat_orange |
| `sentence-2` | Yeni Dostlar | `cm2_friends` · 22 | rabbit_adventurer, monkey, panda |
| `sentence-3` | Gizli Yerler | `cm3_places` · 33 | cat_orange, blue_bird_flying, hedgehog_happy |
| `sentence-4` | Hareket Büyüsü | `cm4_movement` · 33 | bee, kangaroo, fox_running |
| `sentence-5` | İstekler Meydanı | `cm5_wishes` · 22 | penguin, koala |
| `sentence-6` | Fener Festivali | `cm6_lanterns` · 22 | dog_puppy, rabbit_adventurer, cat_white_bow |
| `forest-1` | Hikâyeyi Keşfet | `sf1_discover` · 22 | rabbit_adventurer, deer_antlers |
| `forest-2` | Sonra Ne Oldu? | `sf2_sequence` · 22 | hedgehog_happy, fox_running |
| `forest-3` | Hikâye Dedektifi | `sf3_detective` · 22 | fox_orange, blue_bird_flying |
| `harbor-1` | Merhaba, Kaptan! | `hb1_dock` · 33 | harbor-leo, parrot |
| `harbor-2` | Konuşan İskele | `hb2_market` · 33 | harbor-luna, fox, turtle |
| `harbor-3` | Kayıp Yolcu | `hb3_map` · 22 | parrot, turtle |
| `harbor-4` | Fenerdeki Sır | `hb4_lighthouse` · 33 | harbor-leo, fox, parrot |
| `harbor-5` | Liman Festivali | `hb5_festival` · 33 | harbor-luna, harbor-leo, parrot |
| `writing-1` | Harf Postanesi | `wr1_post` · 22 | writing-postcat, bird |
| `writing-2` | Dostluk Defteri | `wr2_notebook` · 11 | cat_white_bow, bear_cub |
| `writing-3` | Renkli Kartpostallar | `wr3_postcards` · 22 | butterfly, writing-postcat |
| `writing-4` | Liman Mektupları | `wr4_letters` · 33 | writing-postcat, harbor-luna |
| `writing-5` | Küçük Hikâye Kitabı | `wr5_storybook` · 22 | squirrel_acorn |
| `academy-1` | Atlas Kapısı | `ac1_atlas` · 33 | fox_orange, owl |
| `academy-2` | Bulut Postanesi | `ac2_cloudpost` · 22 | writing-postcat, blue_bird_flying |
| `academy-3` | Kayıp Fener | `ac3_lighthouse` · 33 | penguin, dolphin |
| `academy-4` | Yolcular İstasyonu | `ac4_station` · 22 | panda, giraffe |
| `academy-5` | Zaman Kütüphanesi | `ac5_library` · 22 | hedgehog_happy, owl |
| `academy-6` | Büyük Keşif | `ac6_stars` · 11 | rabbit_adventurer, owl |

Konuyla bağ: Gizli Yerler'de kedi bankın üstünde, kuş ağaçta, kirpi ağacın dibinde (on/in/under). Hareket Büyüsü'nde kanguru zıplıyor, tilki koşuyor, arı uçuyor (can jump/run/fly). Sayı Vadisi'nde bir kurbağa ve üç ördek var, sayma çağrışımı veriyor; resimde rakam yok.

## Kurallar

- Kart resmi yazı, sayı, logo ya da çizilmiş arayüz (rozet, kilit, ✓) içermez. Kartın durumunu kartın kendisi çizer.
- Her kartta oyunun kendi karakterleri, konusuna uygun bir sahnede durur. Bir ada başka bir adanın resmini ödünç almaz.
- Karakterler ortada ya da sağ-ortada durur. Sol üstte "SIRADAKİ" bayrağı, sağ üstte yıldızlar, sol altta madalyon bulunur; bu köşeler sakin kalır.
- Yeni oyun kartı eklendiğinde `CARD_ART_IDS` listesine eklenir. `island_homes` testi her resmin var olduğunu, WebP olduğunu, boyut sınırını aştığını ve başka bir kartın kopyası olmadığını denetler.
