# Macera kartı resimleri V1 (2026-12-09)

Ada ana sayfalarındaki bölüm kartları ve Kelime Bahçesi'nin "Altı büyülü dünya" kartları her oyun için ayrı bir **anahtar resim** gösterir. Her resim, **o oyunun öğrettiği İngilizceyi** gösteren tek parça bir "ders adası" dioramasıdır: oyuncak gibi kil görünümlü küçük bir ada, adanın kendi renk tonunda yumuşak bir fon üzerinde. Kod: `apps/web/src/lib/learning/cardArt.ts` (`cardArt(ada, kimlik)`); dosyalar: `apps/web/public/assets/card-art/v1/`.

## Neden ikinci kez değişti

İlk sürümde (aynı gün, `29e5faa`) her sahnenin önüne oyunların boyalı hayvanları yapıştırılmıştı. Ürün sahibi haklı olarak reddetti: hayvanlar konuyla ilgisiz kartlara da düşmüştü (Liman'da papağan, Yazı Atölyesi'nde kedi, Akademi'de panda ve zürafa). Bu sürümde:

- Hiçbir resim sonradan birleştirilmedi. Her şey tek bir üretimde, birlikte çizildi.
- Her resim oyunun asıl İngilizce içeriğini gösterir (tabloda "Resimde ne var"). Hayvan yalnızca dersin konusu hayvansa görünür: Hayvan Çayırı, mavi kedi cümlesi, kedinin yeri, zıplayan kurbağa.
- Bütün adalar aynı üslupta: tek ışık, tek malzeme, adaya göre fon rengi (Bahçe nane yeşili, Meydan lavanta, Orman adaçayı, Liman turkuaz, Yazı şeftali, Akademi çivit mavisi).

## Nasıl üretildi

- **Model:** yerel GPU'da `stabilityai/stable-diffusion-xl-base-1.0` (fp16) ve `madebyollin/sdxl-vae-fp16-fix`. IP-Adapter ve LoRA kullanılmadı. 1344×832, 30 adım, CFG 6.5, DPM-Solver++. Her kart için üç tohum (11, 22, 33) üretildi; zayıf kartlar yeni istemle yeniden denendi (`r-`; `r2-` işleri dört tohumla: 11, 22, 33, 44; `r3-` işleri altı tohumla: 11–66). Resimler ilgililik, okunabilirlik ve resimde yazı olmaması ölçütleriyle tek tek elle seçildi.
- **Ortak istem sonu:** `, tiny floating island diorama, 3d clay render, cute toy style, soft studio light, centered, <ada rengi> gradient background`
- **Olumsuz istem:** `text, letters, words, numbers, digits, watermark, logo, signature, frame, border, ui, photo, realistic, people, human, child, dark, scary, deformed, extra limbs, blurry, lowres, cropped`.
  - İlk denemede (`p_`, tohum 7/8) "numbers, digits" yoktu.
  - `r2-` ve `r3-` işlerine ek olarak "sign, signboard, label, banner, emblem" eklendi, çünkü tatlı dükkânı tabelasına anlamsız yazı çizilmişti.
- **Elle denetim:** seçilen her resim tam boyutta incelendi. Tabelada yazı çıkan iki aday elendi: `r-sentence-5` tohum 22 ve `academy-4` tohum 11.
- **Çıktı:**
  - `<ada>-<kimlik>.webp`: 1200×750 orta kırpım, kalite 91.
  - `<ada>-<kimlik>_m.webp`: 560×560, kalite 89, telefonda kartın solunda görünür. Normalde ortadan kare kırpılır. Geniş kompozisyonlarda (`writing-3`, `forest-2`) resmin tamamı sığdırılır ve fon rengi üstte ve altta uzatılır.
  - İş dosyaları `C:\tmp\ventra-imagegen\make_isle_*.py`, `isle_*.json`, `isle_pick.json` ve `export_isles.py` dosyalarında; istemlerin tamamı aşağıdaki tabloda.
- **Lisans:** SDXL base 1.0 CreativeML Open RAIL++-M lisanslıdır ve ticari kullanıma izin verir.

## Kartlar

| Dosya | Kart | Resimde ne var (İngilizce bağ) | İş · tohum | İstem (ortak son hariç) |
|---|---|---|---|---|
| `garden-animals` | Hayvan Çayırı | kuzular, ördek yavruları, ahır: *lamb, duck, barn* | `garden-animals` · 33 | a fluffy white lamb, a spotted cow and a yellow duckling together on a grassy meadow with a little red barn |
| `garden-colors` | Renk Korusu | gökkuşağı ve her renkten çiçek: renk adları | `garden-colors` · 22 | a big rainbow arching over a hill of red, orange, yellow, green, blue and purple flowers, open paint pots |
| `garden-numbers` | Sayı Vadisi | köprüde sıra sıra ördek yavruları: sayma; resimde rakam yok | `r-garden-numbers` · 22 | five yellow rubber ducklings lined up in a row on a wooden bridge over a stream in a green valley, three red apples in a basket |
| `garden-food` | Lezzet Pazarı | meyve, sebze ve ekmek dolu tezgâh: yiyecek adları | `garden-food` · 22 | a tiny market stall with a striped awning full of fruits, vegetables, bread, cheese and a milk bottle |
| `garden-family` | Aile Köyü | evinin önünde ayı ailesi: *mother, father, baby, home* | `r-garden-family` · 11 | a family of teddy bears, papa bear, mama bear and a little baby bear holding hands in front of a cozy cottage |
| `garden-sanctuary` | Keşif Tapınağı | tapınakta elma ve kuzular: önceki dünyaların tekrarı | `r-garden-sanctuary` · 22 | an ancient stone temple with a glowing golden doorway, an open treasure chest with a toy lamb, a red apple and rainbow paint pots |
| `sentence-1` | Renklerin Uyanışı | kırmızı elma ve sarı çiçekler: *The flower is yellow.* | `p_cm1_colors` · 8 | a big yellow flower, a red apple, a blue ball and a green leaf on a grassy island with paint splashes |
| `sentence-2` | Yeni Dostlar | meydandaki çeşmenin yanında mavi kedi: *There is a blue cat in the square.* | `r-sentence-2` · 33 | a cute bright blue cat sitting proudly beside a little stone fountain in a tiny cobbled town square |
| `sentence-3` | Gizli Yerler | ağacın altında, çeşmenin yanında kedi: *under the tree / next to the fountain* | `r-sentence-3` · 11 | a ginger cat sitting under a big round tree, beside it a little cottage and a stone fountain, a tiny cobbled town square |
| `sentence-4` | Hareket Büyüsü | havada zıplayan kurbağa: *A frog can jump.* | `sentence-4` · 22 | a green frog leaping high over a pond with lily pads, a little bluebird flying in the sky, a fish jumping from the water |
| `sentence-5` | İstekler Meydanı | dondurma ve kek tezgâhı: *Can I have … please?* | `r2-sentence-5` · 33 | a cute pastel dessert cart with a striped umbrella in a tiny town square, ice cream cones, cupcakes, lemonade and a golden bell |
| `sentence-6` | Fener Festivali | fenerlerle süslü meydan (hikâye gereği akşam) | `sentence-6` · 22 | glowing colorful paper lanterns strung over a tiny town square at twilight, lantern lit market stalls |
| `forest-1` | Hikâyeyi Keşfet | sayfalarından orman ve ev yükselen açık kitap | `forest-1` · 11 | a big open pop-up storybook with trees and a little cottage rising from its pages, a vintage gramophone horn beside it |
| `forest-2` | Sonra Ne Oldu? | küçükten büyüğe üç ayçiçeği: sıralama | `forest-2` · 11 | three clay flower pots in a row on a forest path: a seed, a small green sprout, a blooming sunflower |
| `forest-3` | Hikâye Dedektifi | ormanı büyüten dev büyüteç, çevresinde küçük hayvanlar: ipucu arama (2026-12-10; önceki sürümde büyüteç yoktu) | `r3-forest-3a` · 66 | a giant detective magnifying glass with a round glass lens and a wooden handle on a small forest island, a trail of paw prints on the path |
| `harbor-1` | Merhaba, Kaptan! | iskele, yelkenli ve fener: kaptanla tanışma | `harbor-1` · 22 | a little red and white sailboat at a wooden dock, a captain hat hanging on a post, a ship steering wheel, a small lighthouse |
| `harbor-2` | Konuşan İskele | iskelede elma, balık ve su tezgâhı: istek cümleleri | `harbor-2` · 33 | a seaside market stall on a wooden pier with fresh fish, red apples and water bottles, a little sailboat |
| `harbor-3` | Kayıp Yolcu | tabelalar ve dolambaçlı yol: yön tarifi | `p_hb3_dirs` · 8 | a wooden signpost with arrows pointing left and right, a winding path, a treasure map, a little boat |
| `harbor-4` | Fenerdeki Sır | kayalık adada fener: soru ve seçim | `harbor-4` · 22 | a red and white striped lighthouse on a rocky island with a glowing light, an open treasure chest at its door |
| `harbor-5` | Liman Festivali | balonlar, bayraklar, süslü tekneler: davet ve kutlama | `harbor-5` · 22 | a festive harbor pier with colorful bunting flags, balloons, a boat decorated with garlands and a big cake |
| `writing-1` | Harf Postanesi | kırmızı posta kutusu ve mektup | `p_wr1_post` · 8 | a red mailbox, a stack of envelopes, a letter with a wax seal, a quill pen |
| `writing-2` | Dostluk Defteri | kalpli açık defter ve kalemler | `writing-2` · 22 | an open blank notebook with a pencil, a heart sticker, colorful crayons and a pressed flower |
| `writing-3` | Renkli Kartpostallar | mavi kuş, yeşil ağaç, kırmızı elma: *blue bird, green tree, red apple* | `writing-3` · 11 | three picture postcards standing up showing a blue bird, a red apple and a green tree, colored pencils |
| `writing-4` | Liman Mektupları | şişedeki mesaj ve iple bağlı paket | `writing-4` · 11 | a paper boat and a message in a glass bottle on a sandy shore, envelopes tied with string, a seagull |
| `writing-5` | Küçük Hikâye Kitabı | kitaptan yükselen şato ve gökkuşağı | `writing-5` · 33 | a small handmade storybook open with a pop-up castle and a rainbow, a pencil and a paint brush |
| `academy-1` | Atlas Kapısı | taş kemerde küre ve pusula | `academy-1` · 11 | a giant globe inside a stone archway gate, a golden compass and a rolled treasure map |
| `academy-2` | Bulut Postanesi | bulutun üstünde kırmızı postane, uçan kâğıtlar | `r-academy-2` · 22 | a little red post office building on a fluffy white cloud, white envelopes with tiny wings flying around it, a mail bag |
| `academy-3` | Kayıp Fener | alacakaranlıkta fener ve yelkenli | `academy-3` · 22 | a tall lighthouse on a rock at dusk shining its beam across the calm sea to guide a small lost sailboat |
| `academy-4` | Yolcular İstasyonu | tren istasyonu, tren ve sıcak hava balonu | `academy-4` · 33 | a tiny toy train station with a red steam train, a platform with suitcases and a hot air balloon |
| `academy-5` | Zaman Kütüphanesi | raflar arasında açık kitap | `academy-5` · 22 | a cozy round library tower with tall bookshelves, a big hourglass and a floating open book with a glowing page |
| `academy-6` | Büyük Keşif | yıldızlar ve ay altında altın kubbe | `academy-6` · 22 | a small domed observatory with a brass telescope pointing at golden stars and a crescent moon |

## Kurallar

- Kart resmi yazı, rakam, logo ya da çizilmiş arayüz (rozet, kilit, ✓) içermez. Kartın durumunu kartın kendisi çizer.
- Resim oyunun öğrettiği İngilizceyi gösterir. Konuyla ilgisi olmayan maskot ya da hayvan eklenmez. Bir ada başka bir adanın resmini ödünç almaz.
- Konu ortada durur. Sol üstteki "SIRADAKİ" bayrağı, sağ üstteki yıldızlar ve sol alttaki madalyon için köşeler sakin kalır.
- Yeni oyun kartı eklendiğinde `CARD_ART_IDS` listesine eklenir. `island_homes` testi her resmin var olduğunu, WebP olduğunu, boyut sınırları içinde kaldığını ve başka bir kartın kopyası olmadığını denetler.
