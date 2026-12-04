# Harf Korusu ve Tema Kasabası: gündüz çerçevesi ve boyalı görseller (2026-11-29)

## Ne değişti

- **Açık üst bar:** iki sayfa da gündüz renklerinde. Ortak oyun çerçevesi bunun için `tone="day"` alır (`GameTopBar`, `GameStepRail`, `GameResult`). Palet `island-palette.css` içindeki `[data-tone="day"]` kuralında tanımlıdır: krem-mint zemin, koyu yazı. Tema Kasabası amber vurgusunu korur.
- **Boyalı sahneler:** sekiz tema sahnesi ve Harf Korusu'nun kahraman sahnesi artık boyalı görsellerdir. Kahraman sahnesindeki A·B·C harf kartları CSS ile sahnenin üstünde süzülür. Sahnelerin kullanıldığı yerler: ana sayfa mozaiği, sokak kartları, ders başlığı, sonuç kartı ve hafif bulanık konu ipucu zemini.
- **Boyalı kelime görselleri:** her görselde yalnızca o kelimenin nesnesi var ve arka planı kesilip saydam yapıldı. Görsel, ışıklı yumuşak bir kartın üstünde hafifçe süzülür; azaltılmış hareket ayarında süzülme kapanır. Kart, görselin dosya türünden (`[src$=".webp"]`) kendini seçer.
  - Harf kelimelerinin 26'sı da yeni sisteme geçti. 17'si yeni üretildi; 8 hayvan Hayvan Çayırı'nın, elma (apple) Hikâye Ormanı'nın mevcut boyalı görselini kullanır.
  - Okul, ulaşım, giysi, duygu, hava ve vücut kelimelerinin hepsi boyalı. Düz SVG kelime ikonu kalmadı (2026-12-03, aşağıya bakın).

## Vücut kelimeleri ve windy (2026-12-03)

İlk turda bunlar düz SVG ikon olarak kalmıştı. Yakın plan boyalı vücut parçaları ya belirsizdi ("ear" görseli "head" gibi okunuyordu) ya ürkütücüydü (dört parmaklı el). Windy için dört üretim turunun hiçbiri rüzgârı göstermedi: bulut, soyut girdap, dik duran ağaç ya da bayrak çıktı.

- **Vücut kelimeleri (head, eye, ear, nose, mouth, hand, arm, leg, foot):** dokuz görselin hepsi aynı boyalı çocuktan (`b_kid_full` / 101: çıplak ayaklı, kolları açık, beş parmaklı) kırpılır. Sorulan parça tam renkli kalır ve altın bir halkayla çevrilir; çocuğun geri kalanı soluk kalır.
  - Parça hep bağlamıyla görünür: yüz parçalarında bütün yüz, el ve kolda üst gövde, bacak ve ayakta şortun altı görünür.
  - "head" bütün başı halkaya alır.
  - Betik: `finalize_body.py`, koordinatlar `body_picks.json` içinde.
- **windy:** iki seçilmiş üretim birleştirilir: rengârenk fırıldak (`w_windy5` / 33) ve ayrı yapraklar (`w_windy5` / 11). Üzerine sonu kıvrılan parlak mavi rüzgâr çizgileri çizilir. Görselin bir bulut olmaması bilinçlidir, yoksa "cloudy" ile karışır. Betik: `compose_windy.py`.

## Resim eksikleri (2026-12-04)

Harf Korusu'nun 40 okuma kelimesinden 34'ünün resmi yoktu. Görevde boş, kesik çizgili bir çerçeve (· · ·) çıkıyordu ama yönerge yine de "resimde gördüğün kelime" diyordu. Tema Kasabası'nda 254 kelimeden 218'inin resmi yoktu; bunlar zaten çeviri görevine düşüyordu.

- **Harf Korusu:** 27 okuma kelimesi boyandı (pin, pan, tap, sit, nap, tin, map, mat, dig, cap, can, kid, kit, pot, bed, red, hen, run, fan, bug, vet, win, jet, log, box, six; top artık "topaç" anlamıyla resimli).
  - "kid" vücut kelimelerindeki çocuğun kendisi.
  - "six" altı boyalı elmadan oluşan bir kompozisyon; model sayamadığı için kodla dizildi.
  - "apple" için ışıklı karta uygun, temiz kesilmiş yeni bir elma üretildi; Hikâye Ormanı kendi elmasını korur.
- **Bilerek resimsiz kalanlar:** sat (geçmiş zaman), tip (ipucu), fun (eğlence), hot, wet, lip ("mouth" resmiyle aynı olurdu), zip ("fermuar çekmek" eylemi; hiçbir üretim göstermedi).
  - Bu kelimelerde boş çerçeve yerine "Türkçe anlamı" kartı görünür.
  - Yönerge resimden söz etmez: "Sese ve anlamına uygun İngilizce kelimeyi seç." / "Duyduğun kelimeyi harflerden oluştur."
  - `validateAlphabetCatalog` ve `tests/alphabet_grove.test.mjs`, resmi olmayan bir kelimenin görevinde "resim" geçmesini hata sayar.
- **Tema Kasabası Pre-A1:** somut kelimelerin hepsi boyandı.
  - Kişiler ve nesneler: teacher, knee (spotlu çocuk), socks, skirt, jacket, trousers, boots, stormy, boat, taxi, truck, scooter.
  - Hobiler: drawing, reading, dancing, singing, swimming, cycling, painting, playing football, listening to music; running = run.
  - Duygular: excited, surprised, scared, hungry.
  - Bir kelime resim kazanınca motor onu kendiliğinden çeviri görevinden resim görevine geçirir.
- **Pre-A1'de bilerek resimsiz kalanlar:**
  - hot, cold, warm, foggy: sıfatlar, resimleri başka kelimeye benziyordu.
  - subway: "train" ile karışır.
  - tired: esneme ağlama gibi görünüyordu.
  - calm, thirsty: her üretimde çocuk mutlu mutlu meyve suyu içiyordu.
  - Takvim teması: günler ve günün bölümleri resmedilemez; saatler analog saat göreviyle çalışır.
- **A1 ve A2 kademeleri (2026-12-05):** somut kelimeler boyandı. Resimsiz kelime sayısı 191'den 132'ye indi; kalanlar soyut, zaman bildiren ya da resmi yanıltıcı olacak kelimeler.
  - Vücut (A1): shoulder, elbow, wrist, fingers, stomach, neck, ankle, toes ve teeth. Hepsi aynı spotlu çocuk; teeth büyük gülüşlü portreden (`b_kid_face` / 404).
  - Giysi: scarf, gloves, sweater, raincoat, shorts, jeans, sandals, trainers, uniform (okul üniformalı çocuk), waterproof jacket, striped shirt, patterned scarf, formal clothes, winter boots, sportswear.
  - Hava: temperature (termometre), rainbow, lightning.
  - Yerler ve ulaşım (diorama): playground, classroom, library, airport, station, roundabout. Ayrıca bus stop, ticket, traffic lights, driver ve seat belt.
  - Hobiler: playing chess, skateboarding, hiking, baking, gardening, photography, playing the guitar, doing puzzles, making crafts, playing basketball, exploring nature, building models, practising an instrument.
  - Diğer: brain, muscle, balance, stretching, proud (madalyalı), bored, relaxed (hamakta).
  - **Bilerek resimsiz kalanlar ve nedenleri:**
    - coding, collecting stamps, editing videos ve designing games: aynı kademede hepsi "bilgisayar başında çocuk" olurdu.
    - confused, shy: üretimlerde duygu okunmuyordu.
    - drought: çatlak toprak çıkmadı.
    - snowfall: yağan kar yerine kar tepesi ya da ağaç çıktı.
    - heavy rain: kesimde damlalar kayboldu, Pre-A1'deki "rainy" ile aynı görünüyordu.
    - pedestrian crossing: yaya geçidi görünmedi.
    - back: önden çizilen çocukta sırt görünmez.
    - Soyut kelimeler: forecast, deadline, journey…
  - `tests/daylight_art.test.mjs` bu iki listeyi sabitler.
  - Seçimler `tier_picks.json` ve `body_picks.json`, iş tanımları `make_tier_jobs.py` ve `tier2_jobs.json` içinde. library ile swimming `WHITE_KEY` kesimiyle çıkarıldı; matte modeli kitaplıkları ve suyu siliyordu.
- **Düzeltmeler:**
  - Taksinin çatı tabelasında anlamsız harfler vardı ("AYCI"); tabela düz renge boyandı.
  - Yüzme görselinde suyu korumak için `WHITE_KEY` kesimi kullanıldı.
- **Betikler** (`C:	mpentra-imagegen`): `make_gap_jobs.py` ve `gap*_jobs.json` iş tanımları, `gap_picks.json` seçimler, `finalize_gap.py` kesim, `compose_six.py` altı elma kompozisyonu.

Tema görevlerinde ekranda aynı anda tek bir resim gösterilir; çocuk İngilizce kelimeyi seçer. Bütün vücut kelimeleri aynı çocuğu gösterdiği için cevabı yalnızca halkadaki parça belirler.

Kural aynıdır: bir kelimenin resmi yalnızca o kelimeyi gösterir (`learningArt.ts`, birebir eşleşme). "top" yalnızca Türkçesi "topaç" olduğunda resimlenir.

## Üretim ve kaynak bilgisi

- **Modeller ve araçlar:**
  - Yerel SDXL base 1.0 (CreativeML Open RAIL++-M) ve sdxl-vae-fp16-fix (MIT).
  - h94 IP-Adapter SDXL (Apache-2.0), yalnızca stil blokları.
  - Kesim için rembg BiRefNet-lite (MIT).
  - Kurulum `C:\tmp\ventra-imagegen` klasöründe; iş tanımı `make_word_jobs.py`, `word_redo*.json`.
- **Stil referansları:**
  - Nesneler için Hikâye Ormanı'nın boyalı elması (sıcak renkler) ve kristali (soğuk renkler).
  - Karakterler için `refs/style_sheet.png`.
  - Sahneler için `kids-islands/word_garden.webp` (stil ağırlığı 0,45).
- **Negatif istem:** yazı, harf, rakam, birden çok nesne ve gerekmeyen yerde yüz.
  - İlk denemede "cute" kelimesi nesnelere yüz ekledi; yumurtalar civcive dönüştü, bu yüzden negatif isteme alındı.
  - Ayrıca sarı küre "top"a benziyordu, otobüsün üzerinde "SCHOOL BUS" yazıyordu ve mont manken üstündeydi; bunlar yeniden üretildi.
- **Çıktı biçimi:** kelimeler en uzun kenarı 512 px olan saydam WebP (kalite 86). Sahneler 16:9 kırpılıp 960×540, Harf Korusu sahnesi 1280×720 (kalite 82).
- **Dosya yeri:** `public/assets/learning-art/painted/` ve `painted/themes/`.

| Dosya | İş / tohum |
|---|---|
| ball, egg, hat, jam, sun, water, goat, pencil, book, bag, chair, ruler, eraser, rainy, train, bike, plane, shirt, shoes, dress | `w_<kelime>` / 202 |
| kite, nest, pen, umbrella, van, moon, notebook, board, cloudy, car | `w_<kelime>` / 303 |
| top, queen | 101 |
| happy, sad | 404 (aynı çocuk karakteri) |
| yellow (sarı boya kutusu) / insect (uğur böceği) / desk / bus / coat | yeniden üretim, 505 / 606 / 707 / 404 / 404 |
| angry / snowy | `w_angry2` / 44, `w_snowy2` / 11 |
| head, eye, ear, nose, mouth, hand, arm, leg, foot | `b_kid_full` / 101 + spot ışığı (`finalize_body.py`) |
| windy | `w_windy5` / 33 fırıldak + 11 yapraklar + çizilmiş rüzgâr (`compose_windy.py`) |
| themes: school, body, weather | `s_<tema>` / 202 |
| themes: clothes | 101 |
| themes: calendar, hobbies, feelings | 303 |
| themes: transport, grove | 404 |

## Doğrulama ve açık riskler

- `tests/daylight_art.test.mjs`:
  - kayıttaki her yolun diskte gerçek bir WebP olduğunu;
  - her kelimenin kendi boyalı görseli olduğunu (yalnız gerçek eş anlamlılar aynı resmi paylaşır: sunny = sun, running = run; windy bulut değildir) ve eski ikon klasörünün silindiğini;
  - Tema Kasabası Pre-A1 kelimelerinin, açık listede bilerek bırakılanlar dışında resimli olduğunu;
  - harf eşlemelerini (y → yellow, x → fox);
  - gündüz çerçevesinin kullanıldığını denetler.
- Görseller yapay zekâ ile üretildi. Elle seçildi ama bir dil öğretmeninin gözünden geçmedi. Örneğin "angry" için kızgın bir çocuk seçildi; "happy/sad" ise başka bir çocuk karakteri. Vücut kelimelerindeki çocuk da üçünden farklı.
- Gerçek Android/iOS cihazda ve gerçek çocukla deneme yapılmadı.
