# Oyun çerçevesi V1: her oyunda aynı yerler (2026-11-28)

## Neden

Ada ana sayfaları ortak bir iskelete geçince fark daha da göze battı: oyunların içi hâlâ 18 ayrı üründü. Her oyunun kendi sınıf öneki vardı (`sp-`, `mm-`, `wf-`, `lf-`, `harbor-`, `writing-`, `academy-`, `sj-`, `ss-`, `sd-`, `am-`, `cg-`, `nv5-`, `fm-`, `fv-`, `tp-`, `ag-`, `tt-`). Her oyun da şunları kendi çiziyordu:

- üst bar;
- geri düğmesi: "← Meydana Dön", "←", "← Bölümlere Dön", "← Bölgeler", "‹ Kelime Bahçesi", "← Geri" gibi farklı yazılarla;
- adım sekmeleri;
- ilerleme çubuğu;
- butonlar;
- sonuç kartı.

Akademi'de oyun alanı 760 px'lik dar bir sütundu. Bu yüzden geniş ekranda sol taraf boş kalıyordu. Yazı Atölyesi'nde ise adım şeridi altındaki karttan taşıyordu.

## Ne aynı

`apps/web/src/components/learning/game/GameFrame.tsx` ve `game-frame.css`. Renkler `island/island-palette.css` dosyasından gelir. Bu palet ada ana sayfalarıyla (`.ih-root`) ve oyun çerçevesiyle (`.gf-theme`) ortaktır, böylece bir oyun adasının renginden kopamaz. Çerçeve yalnızca sunum katmanıdır: ilerleme, ses ve cevap kaydı okumaz, yazmaz.

| Parça | Davranış |
|---|---|
| `GameTopBar` | Solda geri düğmesi bulunur. Etiketi, gidilen sayfanın bölüm adıdır: Bölümler, Duraklar, Görevler, Oyunlar, Bölgeler. Telefonda yalnızca ← görünür, `aria-label` kalır. Ortada ada arması, "Ada · Bölüm n" üst başlığı ve bölüm adı yer alır. Sağda seviye, "Görev n/m" ve yıldızlar, en sağda yardım, ses ve albüm düğmeleri (`gf-tool`, 46 px) vardır. Barın alt kenarında tek ilerleme çizgisi (`role="progressbar"`) bulunur. Çentik payı uygulanır. `gameExit`, Kelime Bahçesi'nde Escape tuşunun bastığı `data-game-exit` hedefidir. |
| `GameStepRail` | Aynı adım şeridi: tamamlandı ✓ · şimdi (parlayan numara) · sırada · kilitli 🔒. Şimdiki adım `aria-current="step"` taşır. Tıklanabilir sekmeler `onSelect` ile çalışır, kilitli olanlar kapalıdır. Telefonda şerit yana kayar ve şimdiki adımı ortalar; sayfayı kaydırmaz. Kısa etiketler kullanılır (Dinleme → Dinle). |
| `gf-btn` | Üç buton biçimi vardır. Ana eylem (`--primary`) krem-mint renkte ve 50 px yüksekliktedir. İkincil eylem (`--secondary`) ile araç düğmeleri (`--tool`, Dinle / İpucu) üzerinde durduğu yüzeyin rengini alır; koyu sahnede açık, açık kartta koyu görünür. |
| `GameResult` + `GameStars` | Tek sonuç kartı: üstte bölümün boyalı sahnesi, ardından "Bölüm tamamlandı" etiketi, başlık, sırayla beliren yıldızlar ve mesaj. Oyuna özel özet ve `GameFinale` kartın içinde yer alır. Butonlar her zaman aynı sırada: Sonraki → / ↻ Tekrar / Haritaya dön. |

## Ne farklı

Sahneler, karakterler, cevap mekanikleri ve oyunun kendi kartları (Liman'ın konuşan sahnesi, Atölye'nin yazı masası, Akademi'nin beceri kartı, Meydan'ın cümle kurucusu) oyunun kimliğidir ve korunur. Ortak çerçeve yalnızca bunların etrafındaki yerleri sabitler.

## Ada ada geçiş

| Oyun | Üst bar | Adım şeridi | Sonuç kartı |
|---|---|---|---|
| Diyalog Limanı | Bölüm adı, "Adım n/9", ⭐ n/5 | Bölümün 3 görevi; şimdikinde "2/3 görev" yazar | Kaptan Leo kutlaması, istatistikler, ipucu |
| Yazı Atölyesi | Bölüm adı, "Görev n/m", seviye · tur | Keşfet → Deneyerek Yaz → Kendi Başına | Bölümün boyalı sahnesi, istatistikler, saklanmayan serbest not |
| Keşif Akademisi | Durak adı, "Görev n/5" | Beş beceri, lucide ikonlarıyla | Durağın sahnesi, beceri özeti; kayıt bekleyen tur için de aynı kart |
| Cümle Meydanı 1–3 | "← Görevler", görev adı, ⭐ n/18 | Bak → Kur → Canlandır | Görevin boyalı kapağı, kutlama ışıltısı, cümle özeti |
| Hareket Büyüsü, İstek Festivali, Fener Festivali | "← Görevler", süre çipi | Oyunun dört bölümü, notlarla | `sentence-plaza/v5` kapağı, öğrenme özeti; finalde `GameFinale` |
| Hikâyeyi Keşfet | Listede "← Oyunlar", oyunda "← Hikâyeler", "Sahne x/y" | Yok (aşamalar iç adlar; sayaç barda) | Boyalı bitiş sahnesi |
| Sonra Ne Oldu? | "← Hikâyeler"; sayaç sayfaya göre Sahne / Sıra / Soru | İzle ve dinle → Resimleri sırala → Anladığını göster | Son boyalı kare; hikâye cümleleri kartın altında |
| Hikâye Dedektifi | "← Dosyalar", dosya adı, "Adım x/y" | Yok | Çözülen gizemin sahnesi ve karakterler |
| Hayvan Çayırı | "← Bölgeler"; ? yardım (eğitimi tekrar oynatma), 📖 albüm, ses | Beş aşama, tıklanabilir, kilitler korunur | Çayırın bitiş sahnesi ve kelime tekrarı |
| Renk Korusu, Sayı Vadisi | "← Bölgeler"; yardım, ses | Renk görevleri; Sayı Vadisi'nde sayı yolları + bölümler | Koru ve vadi sahneleri |
| Lezzet Pazarı, Aile Köyü, Keşif Tapınağı | "← Bölgeler"; yardım, ses | `GardenQuestNavigator` iki şerit çizer: boyalı küçük resimli sokak / mahalle / oda şeridi ve görev şeridi | Sokağın / köyün / odanın boyalı sahnesi |
| Harf Korusu, Tema Kasabası | "← Bölgeler", derste "← Dersler" / "← Temalar" | Tema Kasabası: Keşfet → Dene → Kullan | Açık renkli sonuç kartı |

Kelime Bahçesi oyunlarında geri düğmesi `data-game-exit` taşır (Escape tuşu ona basar) ve kayıt sırasında kapalıdır. Üst bar tek ilerleme göstergesidir. Keşif aşamalarında bulunanlar ("Keşif 0/6"), soru aşamalarında sıradaki soru ("Soru 1/4") sayılır.

Geniş ekranda (≥1100 px) Akademi'de sahne solda sabit kalır, görev kartı sağda durur. Telefonda düzen tek sütundur.

## Doğrulama ve açık riskler

- **Tarayıcı kontrolü:** Chrome ve Playwright ile, ayrı bir git worktree üzerinde, 1440×900 ve 390×844 boyutlarında yapıldı. Kırık görsel, yatay taşma ve 44 px'ten küçük düğme yok.
  - Açılan oyun ekranları: Liman, Atölye, Akademi, Cümle Meydanı 1. görev, Hikâyeyi Keşfet listesi, Sonra Ne Oldu? ve bahçenin sekiz oyunu.
  - Hareket Büyüsü, İstek Festivali ve Fener Festivali yeni profilde kilitli olduğu için tarayıcıda görülmedi.
  - Sonuç kartı test kopyasındaki geçici bir önizleme sayfasında görüldü (bu sayfa ana depoya girmedi). Oynanarak açılan tek sonuç ekranı Sonra Ne Oldu?'nunki.
  - Gerçek bir turun sonuna kadar oynanmadı.
- **Cihaz ve kullanıcı:** gerçek Android/iOS cihazda ve gerçek çocuk kullanıcıyla deneme yapılmadı.
- **Eski CSS:** değiştirilen başlıklara, butonlara ve sonuç kartlarına ait oyun CSS'i silindi. Birden çok sürüm dosyası (v2…v9) olan oyunlarda gözden kaçan kurallar kalmış olabilir. Ortak görünümü bozan bir kural görülürse silinmeli, üzerine yazılmamalı.
- **Kullanılmayan görsel:** Aile Köyü'nün tahta tabelası (`village-wooden-brand.webp`) artık hiçbir yerde kullanılmıyor; üst bar onun yerini aldı. Dosya silinmedi. Aynı durum, içinde boyanmış düğmeler bulunan manzara bandı (`village-landscape-masthead.webp`) için de geçerli: 2026-12-06'dan beri sonuç kartında da kullanılmıyor.
- **Renk uyumu:** Harf Korusu ve Tema Kasabası gündüz renkli sayfalar, ama üst barları bahçenin koyu yeşilinde kalıyor. Bilerek böyle bırakıldı; adanın kimliği bardan okunuyor.

## Gündüz (2026-12-06)

Bütün oyunlar ana sayfanın ve ada sayfalarının aydınlık diline geçti. Hikâye Ormanı, Harf Korusu ve Tema Kasabası zaten gündüzdeydi; şimdi Kelime Bahçesi'nin altı oyunu, Cümle Meydanı'nın altı görevi, Diyalog Limanı, Yazı Atölyesi ve Keşif Akademisi de gündüzde.

- **Palet:** `island-palette.css` içindeki altı ada paleti de gündüz: adanın açık tonu, krem kartlar, koyu mürekkep. `--ih-accent` krem üzerinde yazı olarak okunacak kadar koyu (WCAG 4,5:1, test denetler):
  - Meydan: #6f52d9
  - Liman: #0a7799
  - Atölye: #b35a0c
  - Akademi: #4257d0
  - Bahçe ve Orman: #1b7d63
- **Çerçeve:** `game-frame.css` artık tek bir gündüz ailesi:
  - krem cam üst bar ve adım şeridi;
  - altın, 3B gölgeli birincil düğme;
  - krem sonuç kartı;
  - adanın koyu vurgu renginde odak halkası.
  - Hikâye Ormanı'na ve `tone="day"`'e özel eski kurallar silindi, çünkü gündüz artık varsayılan. `GameFinale` her oyunda açık tonda.
- **Oyun sahneleri:**
  - Liman, Atölye ve Akademi kendi dosyalarında, kurallar yerinde değiştirildi.
  - Cümle Meydanı (yedi katman) ve üç festival oyunu, en son yüklenen renk katmanları kullanıyor: `sentence-plaza-day.css`, `movement-magic-day.css`, `wish-festival-day.css`, `lantern-festival-day.css`.
  - Kelime Bahçesi'nin altı oyunu tek bir `activities/garden-games-day.css` kullanıyor. Kuralları `body` önekli, çünkü Next dinamik oyun paketlerinin CSS sırasını garanti etmiyor. Okunabilirlik tabanı (`garden-child-legibility.css`) yine en son yüklenir.
  - Boyalı sahneler olduğu gibi kaldı. Fener Festivali'nin gece sahnesi hikâyenin parçası olduğu için gece kaldı; yalnızca çevresindeki sayfa ve paneller gündüz.
- **Ortak parçalar:** ilk oyun rehberi (`FirstPlayGuide`), "öğreticiyi tekrar oynat" düğmesi ve oyun yardım paneli de krem.
- **Nasıl denetlendi:** geçici bir tarayıcı profiline sahte ilerleme yazıldı (yalnızca test tarayıcısında) ve her oyunun her bölümü masaüstünde ve telefonda açıldı. Bir tarama aracı şunları listeledi:
  - koyu zeminli büyük alanlar (sözde öğeler dahil);
  - koyu zemin üstündeki açık yazılar;
  - kontrastı 3'ün altındaki yazılar.
  - Her bölümde birkaç düğmeye tıklanarak geri bildirim ve sonraki adım durumları da tarandı. Sonuçta kalan tek "koyu" alanlar boyalı sahnelerin kendisi (Liman suyu, Tapınak manzarası).
- **Görülmeyen:** gerçek cihazda ve gerçek çocukla deneme yapılmadı.

## Sonuç kartı (2026-12-06)

Her oyunun bölüm sonu aynı `GameResult` kartını kullanır. Kart artık kutlamalı ve premium:
- **Üst şerit ve resim alanı:** kartın üstünde altın–ada–yeşil bir şerit var. Resim alanının arkasında adanın tonunda, çok yavaş dönen ışık huzmeleri (`gf-result-rays`) dönüyor.
- **Konfeti:** kart açılırken bir kez düşüyor (`gf-result-confetti`). Yalnızca süs; ekran okuyucudan gizli, "hareketi azalt" ayarında hiç görünmez, huzmeler de durur.
- **Yıldızlar:** altın bir "madalya tepsisinde" duruyor.
  - **Hata düzeltmesi:** kazanılmamış yıldızlar eskiden krem karta karışıyordu. 3 üzerinden 1 yıldız, ortadan kaymış tek bir yıldız gibi görünüyordu. Artık boş yıldızlar altın kenarlı.
- **Düğmeler:** birincil düğme altın; ikincil düğmeler beyaz çip.
- **Hayvan Çayırı:** "en iyi sonuç" ve istatistik satırları krem üzerinde okunur renge geçti.
- **Nasıl denetlendi:** geçici test profilleriyle şu oyunlar gerçekten oynanıp bölüm sonuna kadar götürüldü:
  - Liman, Atölye, Akademi (bütün adanın finali dahil), Meydan;
  - Hikâye Ormanı'nın Keşif ve Dedektif oyunları;
  - Tema Kasabası;
  - Hayvan Çayırı, Renk Korusu.
  - Sonuç ekranları masaüstünde ve telefonda (Liman) görüntülendi.
  - Lezzet Pazarı, Aile Köyü, Keşif Tapınağı, Sayı Vadisi ve "Sonra Ne Oldu?" ilk turda otomatik oynatıcıyla bitirilemedi. Sonradan ayrıca oynandılar (aşağıda).

### Kalan beş oyun (2026-12-06)

Bu beş oyun da bölüm sonuna kadar oynandı. Bahçe oyunları masaüstünde ve telefonda, "Sonra Ne Oldu?" masaüstünde. Görülen sorunlar düzeltildi:
- **Okunmayan satırlar:** Aile Köyü ve Sayı Vadisi'nde "n doğru · n yanlış deneme" satırı ile "Bu görevin kelimeleri" başlığı eski koyu güvertenin açık renklerinde kalmıştı. Krem kartta neredeyse görünmüyorlardı. Artık koyu yeşil.
- **Sahne şeridi:** Lezzet Pazarı, Aile Köyü ve Keşif Tapınağı'nda oyunun boyalı sahne şeridi kartın üstünde kalıyor, kartı ekranın altına itiyordu; düğmeler görünmüyordu. Kart açıkken şerit gizleniyor (`:has(+ … .gf-result)`, `garden-games-day.css`). Kartın kendi resmi aynı yeri zaten gösteriyor; tek kahraman kart.
- **Aile Köyü resmi:** kart, içinde boyanmış düğmeler ve sayaçlar bulunan bir referans maket bandını (`village-landscape-masthead.webp`) kırpıp gösteriyordu; tilki logonun üstüne biniyordu. Artık tilki tek başına, daha büyük, kartın ışık huzmeleri üstünde. Maket bantları sonuç kartında kullanılmaz.
- **Sayı Vadisi resmi:** kupa madalyası resmin sol üst köşesine sıkışmış ve kesilmişti; resim ince bir şeritti. Şimdi vadi resmi bandı dolduruyor ve kupa portalın tam ortasında.
- **Sayı Vadisi hata notları:** "Soru oluşturulamadı" ve kayıt hatası notları da gündüz renginde (koyu kırmızı kutu / açık sarı yazı kalktı).
- **Görülmeyen:** bahçe oyunlarının en son görevlerindeki `GameFinale` (bütün dünyanın bitişi) bu turda açılmadı; aşağıdaki turda açıldı. Gerçek cihaz ve çocukla deneme yapılmadı.

### Dünya finalleri (2026-12-06)

Bir oyunun son bölümü bitince sonuç kartında çıkan `GameFinale` artık küçük bir not değil, kartın "büyük final" anı:
- **Kurdele:** altın bir kurdele. İçinde çizilmiş bir madalya var (emoji değil; her cihazda aynı görünür), üstünde "Büyük final", altında dünyanın adı ve kısa açıklama. Kurdele kart gövdesinin en üstüne çıkar ve resmin alt kenarına biner (`order:-1`, eksi üst boşluk). Kurdeleden bir kez parıltı geçer.
- **Altın kart:** finali olan kartın çerçevesi altına döner. Işık huzmeleri altın renkte, konfeti üç kez yağar. Resim biraz kısalır (en çok 250px), böylece düğmeler ekranda kalır.
- **Hareketi azalt:** kurdele animasyonu, madalyanın sallanması, parıltı ve konfeti kapanır.
- **Sayı Vadisi'ne final eklendi:** önceden hiç yoktu. Final yalnızca son sayı yolunun (Binlikler Zirvesi) son bölümü bittiğinde çıkar; diğer iki yolun da bitmiş olması gerekir. Böylece bütün vadi gerçekten bitmeden "tamamlandı" denmez.
- **Uzun kartlarda düğmeler:** 641px ve üstü ekranlarda kartın sonu ekranın altında kalırsa düğme satırı ekranın alt kenarında krem bir bant üstünde durur, kaydırınca yerine oturur. Bunun için kart `overflow:clip` kullanır. Desteklemeyen eski tarayıcılar `hidden`'da kalır ve eski düzeni görür. Harf Korusu ve Tema Kasabası'nda kelime listesi düğmelerin altına indi (bahçe oyunlarında olduğu gibi).
- **Temiz resimler:** Cümle Meydanı'nın sonuç kartları `sentence-plaza/v5` görev kapaklarını gösteriyordu. Bu kapaklarda boyanmış rozetler var (✓, ✦ ve bitmiş bir görevin finalinde bile asma kilit). Artık `scenes-v6` sahneleri kullanılıyor (çocuklar fenerleri izliyor, pazar, hareket parkı…). Sahnelerin ince boyalı çerçevesi hafif bir yakınlaştırmayla gizlendi. Ada sayfasının görev kartları bu kapakları 16:9 kırptığı için rozetler orada görünmüyor; dokunulmadı.
- **Okunmayan satırlar:** Hayvan Çayırı ve Renk Korusu'nun "Bu görevin kelimeleri" başlığı koyu oldu. Renk Korusu'nda gri soru paneli kreme döndü; lacivert üstünde koyu yazılı "Hatırlama" çipi açık bir çipe döndü. Hayvan Çayırı'nın lacivert "Pekiştirme" çipi de aynı açık çipe döndü.
- **Kurdele resmi örtmesin:** Aile Köyü'nün tilkisi, Hayvan Çayırı'nın "Başardın!" kartı ve Renk Korusu'nun koru kartı, finalde kurdelenin üstünde kalacak kadar yukarı alındı.
- **Nasıl denetlendi:** ilerleme yalnızca son bölüm kalacak şekilde test profiline yazıldı, son bölüm gerçekten oynandı, final ekranı açıldı ve görüntülendi. 15 finalin hepsi masaüstünde (1440×900) görüldü; Lezzet Pazarı, Diyalog Limanı ve Fener Festivali telefonda da (390×844). Sayı Vadisi için test profili A2 / 5. sınıf yapıldı ve önceki yolların keşif geçmişi yazıldı. Gerçek cihaz ve çocukla deneme yapılmadı.

### Doğruluk ve tek altın düğme (2026-12-06)

- **Final yazıları yalnızca bitenden söz eder:**
  - Fener Festivali: "Uyanan Meydan tamamlandı!" (Cümle Meydanı'nın dört bölgesi hâlâ kilitli).
  - Hikâyeyi Keşfet: "Bütün hikâye dünyalarını gezdin!" (orman üç oyundan biri, ormanın tamamı değil).
- **Son bölümde altın düğme:** "Sonraki Bölüm" kalkınca Diyalog Limanı ve Yazı Atölyesi'nin son kartında iki beyaz düğme kalıyordu. Artık altın "Bölüm Haritasına Dön" var.
- **Hayvan Çayırı açılışı incelendi:** oyun, bitmemiş ilk bölümden açılıyor; hata yok. Testlerde görülen "Keşfet"e dönüş, otomatik oynatıcının rail'e dokunmasıydı.

### Yan ekranlar: yükleniyor, hata, albüm, yardım, bildirim (2026-12-06)

- **Tam ekran durumlar:** `StateScreen.tsx` (`state-screen.css`) kullanılır. Gökyüzü arka planı, tek krem kart, hafifçe sallanan simge ve tek altın düğme. Yükleniyor ekranı `role=status`, hata ekranı `role=alert`.
  - Kelime Bahçesi'nin altı oyununun "ilerleme okunamadı" ekranları, "Oyunun ilerlemesi yükleniyor…", Harf Korusu ve Tema Kasabası'nın açılış ekranları ve "İngilizce Yolculuğum açılıyor…" bunu kullanır. Önceden lacivert ve koyu yeşil tam ekranlardı.
- **Küçük pencereler:** ana sayfadaki küçük pencereler (profil, ebeveyn kapısı, pasaport, ses ayarları…) tam ekran bir yükleme göstermez. Altta sessiz bir krem "yükleniyor" çipi çıkar, ana sayfa yanıp sönmez.
- **Oyun içi notlar:** Hayvan Çayırı ve Renk Korusu'nun hata, uyarı ve "hazırlanıyor" kutuları açık renkli. Lezzet Pazarı, Aile Köyü ve Keşif Tapınağı'nın hata notları da diğerleri gibi ortalı bir kart oldu; altı çizili link yerine altın düğme var. Bu üç oyunun "hazırlanıyor" yazısı açık renkteydi ve krem üstünde okunmuyordu; düzeldi.
- **Ada sayfaları:** hata şeridindeki "Tekrar dene" düğmesi bordo değil, altın.
- **Hayvan Çayırı albümü:** lacivert değil, krem. Keşfedilen hayvanlar açık yeşil kartlarda, keşfedilmeyenler gri silüet.
- **Bildirim (toast):** sonsuz zıplayan koyu kutu yerine bir kez beliren krem çip.
- **Nasıl denetlendi:** test profilinde ilerleme okuması tarayıcı içinde zorla başarısız yapıldı ya da 6 saniye geciktirildi. Altı bahçe oyununun hata ve yükleme durumları, Kelime Bahçesi'nden oyuna giriş hatası ve beş ada sayfasının hata durumu masaüstünde görüldü. Albüm masaüstünde ve telefonda, dört oyunun yardım paneli masaüstünde görüldü.
- **Görülmeyen:** bildirim çipi (yalnızca bir bölge bitince çıkıyor), "Ventra bölümü yükleniyor" çipi (çok kısa). Bölge oyunlarının (Liman, Atölye, Akademi, Meydan, Hikâye) oyun içi hata durumları bu turda ayrıca açılmadı.
- **Kullanılmayan eski bileşenler:** `ApplyActivity`, `MatchActivity`, `MiniQuestActivity`, `ListenActivity`, `ExploreActivity` ve `ExplorerCanvas` hâlâ koyu sınıflar içeriyor, ama hiçbir yerden içe aktarılmıyor; çocuk bunları görmez. Dokunulmadı.

### Ekran boyutları: tablet ve yatay telefon (2026-12-06)

- **Tablet:** dikey (768×1024) ve yatay (1024×768) tablette ana sayfa, Kelime Bahçesi, bir oyun, bir ada sayfası ve pasaport kontrol edildi. Taşma yok, yatay kaydırma yok, düzen doğru.
- **Yatay telefon (844×390):** ekran yüksekliği yaklaşık 390px.
  - **Çerçeve:** üst bar sabit kalmıyor, sayfayla birlikte kayıp gidiyor ve küçülüyor. Adım şeritleri ince çiplere dönüşüyor; alt yazılar gizli. Dokunma hedefleri en az 40px.
  - **Eski yatay kurallar:** oyunların yatay telefon kuralları yalnızca 680–767px genişliğe kadar geçerliydi. Bugünün telefonları yatayda 844–932px geniş olduğu için hiç devreye girmiyorlardı. Sınır 950px'e çıkarıldı (11 kural).
  - **Sahneler:** Lezzet Pazarı, Aile Köyü ve Keşif Tapınağı'nın boyalı sahne şeridi katlanıyor. Doğru/yanlış bildirimi ekranın üstünde bir çip olarak kalıyor. Liman sahnesi 200px, Akademi sahnesi 150px, Meydan sahnesi 190px'e iniyor. Soru resmi Lezzet Pazarı ve Aile Köyü'nde 96px, Renk Korusu'nda 104px.
  - **Ölçüm:** ilk cevabın sayfadaki yeri her oyunda ölçüldü (önce → sonra):
    - Hayvan Çayırı: 451 → 433
    - Renk Korusu: 576 → 466
    - Aile Köyü: 625 → 441
    - Lezzet Pazarı: 416 → 376 (ilk ölçüm, çerçeve küçültüldükten sonra alınabildi)
    - Liman: 669 → 464
    - Keşif Tapınağı: ilk cevap artık ilk ekranda.
    - Hikâyeyi Keşfet, Hikâye Dedektifi ve Harf Korusu zaten sığıyordu.
  - **Hâlâ kalan:** çoğu oyunda cevaplar yatay telefonda hâlâ ilk ekranın biraz altında. Çocuk bir kez kaydırıyor; sonraki sorular aynı yerde çıkıyor. Tam çözüm her oyun için ayrı bir yatay düzen (solda sahne, sağda cevaplar); ayrı bir tasarım işi olarak bırakıldı.
  - **Otomatik kaydırma kullanılmadı:** sayfayı kendiliğinden kaydırmak bilerek yapılmadı. Çerçeve kuralı "rail yalnızca yana kayar, sayfayı asla kaydırmaz".

### Yatay telefon düzeni (2026-12-06)

Telefon yan çevrildiğinde (yatay ve en çok 500px yükseklik) her oyun iki sütuna ayrılır: çocuğun baktığı ya da dinlediği şey (sahne, soru, resim) solda, cevap verdiği şey sağda. Kurallar tek dosyada: `game/landscape-phone.css` (GameFrame içe aktarır). Hepsi bu medya sorgusunun içinde; dikey telefon, tablet ve masaüstü değişmez (test denetler).
- **Kelime Bahçesi:**
  - Hayvan Çayırı ve Renk Korusu: görev ve soru solda, cevaplarıyla birlikte sahne sağda.
  - Sayı Vadisi: başlık, hedef kristal ve enerji solda; kristaller, cevaplar ve portal sağda.
  - Lezzet Pazarı ve Aile Köyü: soru ve resim solda, cevaplar sağda.
  - İki adım şeridi (sokak ve görev, yol ve bölüm) tek satırı paylaşır.
- **Diyalog Limanı:** Kaptan Leo'nun sahnesi solda, konuşma ve cevaplar sağda.
- **Yazı Atölyesi:** görev ve çalışma masası solda, harfler, kelimeler ve yazı alanı sağda.
- **Keşif Akademisi:** durağın sahnesi solda, görev sağda. Cevaplar yan yana dizilir.
- **Cümle Meydanı:** üstteki büyük başlık gizli (bar görevi zaten gösteriyor). Boyalı sahne solda, rehber ve "Başla" sağda.
- **Festivaller (Hareket Büyüsü, İstek Festivali, Fener Festivali):**
  - Giriş ve durum blokları gizli; bar ve adım şeridi aynı bilgiyi gösteriyor.
  - Dünya solda, görev paneli sağda. Panel ekran yüksekliğinde kendi içinde kayar.
  - Karşılama panelinde "Başla" düğmesi panelin altına sabitlenir. Oyun sırasında sabitlenmez, cevapların üstüne binmez.
- **Tema Kasabası:** resim solda, kelime ve dinleme sağda.
- **Sonra Ne Oldu?:** resim solda, anlatım ve "Sonraki sahne" sağda.
- **Sonuç ve final kartı:** resim ve altın kurdele dünyası solda; başlık, yıldızlar ve düğmeler sağda. 16:7 resimler sütundan taşmaz.
- **Oyun ızgarası sonuç kartını yakalamaz:** Liman ve Akademi'de oyun ızgarası yalnızca oyun sahnesi varken (`:has(>.hp-scene)`, `:has(>.academy-scene)`) uygulanır. Sonuç kartı aynı kapsayıcıda olduğu için önce dar sütuna düşüyordu; bu yüzden düzeltildi.
- **Ana sayfa:** selamlaşma tek satıra iner (Türkçe satır gizli), gökyüzü yolu görünür kalır.
- **Ölçüm (844×390, ilk cevabın sayfadaki yeri):**
  - İlk cevap ilk ekranda: Hayvan Çayırı, Renk Korusu, Sayı Vadisi (Pre-A1 ve A2), Lezzet Pazarı, Aile Köyü, Keşif Tapınağı, Harf Korusu, Diyalog Limanı, Keşif Akademisi, Cümle Meydanı, Hikâyeyi Keşfet, Sonra Ne Oldu?, Hikâye Dedektifi, Fener Festivali.
  - Yazı Atölyesi'nde ölçüm aracı farklı bir öğeyi seçiyor; ekran görüntüsünde harfler görünüyor.
  - Hareket Büyüsü'nde ilk cevabın son 3px'i kenarda kalıyor; panel kayıyor.
  - Masaüstü (1440×900) kontrolünde düzen eskisi gibi.
- **Doğrulama:** Fener Festivali yatay telefonda finale kadar oynandı. Lezzet Pazarı, Diyalog Limanı ve Keşif Akademisi finalleri yatayda görüldü. Gerçek telefonda deneme yapılmadı.
