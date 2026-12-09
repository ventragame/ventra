# Ventra Kids ana sayfa V2 (2026-12-06)

Altı ada konsepti korundu; değişen, sayfanın kuruluşu. Amaç: çocuğun önünde tek bir "sıradaki adım" olsun, ilerleme bir sayı yerine dünyanın kendisinde görünsün.

## Ne değişti

- **Çocuğun üst çubuğu:** avatar (profil değiştir), yıldız, pasaport, ses.
  - Yetişkin araçları tek **"Yetişkin"** düğmesinin menüsünde (`components/learning/home/KidsAdultMenu.tsx`): İngilizce Yolculuğum, Oyun yolu (Bireysel / Aile / Okul), Ebeveyn ve bulut, Ventra ana sayfası.
  - "Ebeveyn ve bulut" eskisi gibi `ParentalGateModal` ile açılır.
- **Sıradaki macera kartı** (`KidsNextStepCard.tsx`):
  - Çocuğun avatarı İngilizce selam verir; saate göre "Good morning / afternoon / evening, <ad>! Let's play!" ve altında Türkçesi.
  - 🔊 ile cihazın İngilizce sesi okur. Yalnızca dokununca konuşur; hiçbir şey kaydedilmez.
  - Tek büyük **Oyna / Devam et / Tekrar oyna** düğmesi vardır. Bu düğme İngilizce Yolculuğu'nun kendi önerisini (`buildJourneyViewModel().primary`) açar; yeni bir öneri mantığı yoktur.
  - Öneri okunamazsa kart dürüstçe "İlerleme okunamadı" der ve "Yeniden dene" sunar.
  - Kilitli bir oyun (ör. hayvanlar bitmeden renkler) asla önerilmez.
- **Adalar uyanıyor** (`lib/home/kidsHomeModel.ts`):
  - Hiç oynanmamış ada soluk renktedir ("uyuyor", Phaser renk matrisi: doygunluk −0,62, parlaklık ×1,1). Oyunu kaydedilince renklenir, bitince altın rozet takar.
  - Uyumak yalnızca görünümdür: her ada açık ve dokunulabilir kalır.
  - İlerleme okunamadıysa ada **normal** çizilir, asla uyuyor ya da %0 gösterilmez.
  - Sıradaki adanın üstünde, ada çerçevesinin içinde kalan altın bir "★ SIRADAKİ" işareti ve sıcak, nefes alan bir hale vardır.
- **Geniş ekran (>900 px):** Phaser takımadası.
  - Kart sol altta durur; kamera adaları kartın sağında kalan alana ortalar (`archipelagoLeftReservePixels`).
  - Sağ altta altı adanın resmi ve gerçek ilerleme halkasıyla bir **ada şeridi** vardır. Şeritten seçilen ada için kart, ada kartına döner; ✕ ile geri gelinir.
  - Şeridin yüksekliği kameranın alt boşluğuna katılır.
- **Telefon ve tablet (≤900 px):** Phaser yüklenmez.
  - Adalar, kıvrımlı noktalı bir yolla bağlı, aşağı kaydırılan bir **gökyüzü yolu** olur (`KidsSkyPath.tsx`). Her ada tek büyük düğmedir.
  - Sıradaki adada çocuğun avatarı durur; yol o adaya kadar altın renkle yanar.
  - Altta sabit bir "Oyna" çubuğu vardır.
- **Giriş kapısı ve yükleme ekranları:** koyu lacivert yerine aynı aydınlık gökyüzü ve boyalı adalar (`onboarding/kids-welcome.css`). Metinler ve akış aynı.
- Eski üst üste binen CSS katmanları (V2/V3/HUD fit, `kids-course-entry.css`) silindi; `kids-world-premium.css` tek tutarlı katman.

## Korunanlar

- Altı ada kimliği, ilerleme anahtarları, yıldız/coin kuralları ve kilitler aynı. Yeni kayıt ya da migration yok.
- Profil başına yükleme sırası korunur: eski bir yükleme yeni çocuğun durumunu ezmez. Yolculuk önerisi de aynı yükleme içinde okunur.
- `setWorldInputLocked` ortak kilidi; gökyüzü yolu, bir oyun ya da pencere açıkken `inert` olur.
- "Hareketi azalt" ayarında adaların süzülmesi, işaret, hale ve sis animasyonları durur.

## Doğrulama

- 761/761 test, TypeScript temiz, production build başarılı.
- Yeni testler: `tests/kids_home_v2.test.mjs`. Mevcut ana sayfa testleri yeni yapıya göre güncellendi.
- Gerçek tarayıcı (Chrome, geçici profil, port 3218) denemeleri:
  - Boyutlar: 1920×1080, 1440×900, 1280×720, 1024×768, 768×1024, 390×844, 844×390.
  - "Oyna" Harf Korusu'nu açar; oyundan dönünce kart geri gelir.
  - Şeritten ada seçme ve ✕ çalışır.
  - Yetişkin menüsünden "Oyun yolu" ve ebeveyn kapısı açılır.
  - Telefonda altı ada durağı görünür.
  - Sayfa hatası yok.
- **Yapılmayanlar:** gerçek Android/iOS cihaz, ekran okuyucu ve gerçek çocukla deneme. Tasarım kararları (uyuyan ada, sıradaki işareti) çocuklarla sınanmadı.

## Kilitli bölgeleri olan ada (2026-12-06)

Cümle Meydanı'nda yalnızca Uyanan Meydan yayında; dört bölge daha kilitli. Bu yüzden altı görevin hepsi bitse bile ada "bitti" sayılmaz:
- **Model:** ilerleme okumasına `upcoming:true` eklendi. `islandLook` böyle bir adayı `complete` değil `awake` sayar.
- **Haritada:** madalya çıkmaz.
- **Gökyüzü yolunda:** "✓ Açık bölge bitti · yenisi yakında" yazar.
- **Ada çubuğunda:** "✓ Bölge bitti" yazar.
- **Ada kartında:** "Uyanan Meydan · n / 6 görev tamamlandı" yazar.

Fener Festivali'nin finali de "Uyanan Meydan tamamlandı!" der, yeni bölgelerin yakında açılacağını söyler.

## Çocuğun pencereleri gündüzde (2026-12-06)

Ana sayfanın üst çubuğundan açılan pencereler de ana sayfanın gündüz dilinde (krem kartlar, koyu mürekkep, tek altın düğme):
- **Kaşif Merkezi** (profil ve avatar): üç sekmesi de (Avatarım, Kaşiflerim, Seviyem) ve başlangıç kelime yoklaması.
- **Maceracı Pasaportu:** pasaport, günlük görevler ve koleksiyon dükkânı.
- **Ses Ayarları.**
- **Ebeveyn doğrulaması:** soru, yanlış cevap, kilit sayacı ve PIN kutuları. Çocuk "Yetişkin" düğmesine dokununca bunu görür. Onaylama düğmesi altın; silme gibi tehlikeli adımlarda kırmızı kalır.
- **Kontrol:** masaüstünde ve telefonda (390×844) görüldü.
- **Ebeveyn paneli (2026-12-07):** kapının arkasındaki yetişkin ekranları da aynı gündüzde. Aile Paneli sayfası (`app/progress/page.tsx`: gökyüzü→nane→krem zemin, krem cam üst çubuk, altın "Oyuna Dön"), karne (`components/family/FamilyDashboard.tsx`: beyaz çerçeveli krem kahraman kart, renkli ikon halkalı dört sayı kartı, yeşil gün kareleri, simgeli "Sıradaki adım" şeridi ve altın "Oyuna Git", krem bölüm kartları, açık zeminde yeşil/altın/mavi çubuklar) ve Yedekleme ve hesap penceresi (`AdultAccountModal`, `GateHistory`: krem pencere, beyaz giriş kutuları, yeşil odak). Ana eylemler (kodu gönder, doğrula, şimdi eşitle, PIN belirle/kaydet, evet yedekle) altın; silme ve PIN kaldırma kırmızı zeminde beyaz yazı olarak kalır. Tanıtım sitesi pencereleri aşağıda.
- **Tanıtım sitesi pencereleri (2026-12-09):** ana sayfanın Giriş, Sıkça Sorulanlar ve Ventra Life pencereleri sitenin kendi açık mavi kimliğinde kalır (ana düğme `#1E6BFF`, Kids gök mavisi, Life mor); Kids'in gündüz paleti burada kullanılmaz. Üçü de `components/homepage/SiteDialog.tsx` çerçevesini paylaşır: gerçek diyalog (`role="dialog"`, başlık bağlantısı), Escape ve dışarı tıklayınca kapanır, odak `useDialogFocus` ile içeri girer, içeride kalır ve açan düğmeye döner, sayfa kaydırması kilitlenir, 44 px kapatma düğmesi, koyu perde yerine buzlu açık mavi perde. Giriş penceresi üç kapıyı gösterir: Ventra Kids (boyalı ada resmi), Aile Paneli, Okul Paneli. SSS düzeyleri şartnameye göre Pre-A1/A1/A2 der; ses/yazı saklanmaması ve okulla kullanım soruları eklendi.
- **Okul portalı (2026-12-09):** `/school` da aynı gündüzde: gökyüzü→nane→krem zemin, krem cam üst çubuk, altın "Ventra Kids". Ortak görünüm `components/school/schoolUi.tsx` içinde: `card` krem kart, `field` beyaz giriş kutusu ve yeşil odak, `primary` altın (Okul Alanını Oluştur, Sınıf Ekle, Davet Oluştur, Mesajı Kopyala, katılımı onayla…), `secondary` beyaz, `dangerButton` kırmızı zeminde beyaz. Öğretmen/Veli seçimi ve Sınıflar/Öğretmenler sekmeleri seçiliyken koyu yeşil; okul başlığı beyaz çerçeveli krem kart, okul rengi soldaki şeritte ve simgede kalır; öğrenci baş harfleri renkli rozet; beceri ve görev çubukları açık zeminde mavi→yeşil. Sınıfa yansıtılan QR davet kartı (`InviteShowcase`) projeksiyon için düz beyaz sayfa olarak kalır.
