# Yeni ana sayfa – görsel rehberi

Önizleme: `www.acarraf.com/?yeni-anasayfa=1`

## 1. Görsel kontrolü (Aralık 2026)

| Kontrol | Sonuç |
|---|---|
| Depodaki ana sayfa görselleri (15 dosya, jsDelivr) | Hepsi açılıyor (HTTP 200) |
| Kategori kutularındaki Ticimax ürün resimleri | Dosya adlarının hepsi canlı kategori sayfalarında var |
| Test tarayıcısında kırık görsel | 0 (1440, 390 ve 375 px) |
| Lazy loading | Yalnızca ekranın altındaki görseller `loading="lazy"`; banner öncelikli yükleniyor |
| JavaScript hatası (bizim kodumuz) | Yok |

Görünmeyen görsellerin sebebi kırık bağlantı değil, aşağıdaki **gerçek eksiklerdir**:

| # | Eksik | Durum |
|---|---|---|
| 1 | Tamamlanan projeler fotoğrafları | Bölümde yalnızca Instagram gönderileri var; Instagram yüklenmezse bölüm boş görünür. Gerçek proje fotoğrafı gerekiyor. |
| 2 | Plastik mankenler | Kategoride hiç ürün yok; kutu geçici vitrin görseliyle duruyor, tıklayınca boş sayfa açılıyor. |
| 3 | /projeler kategorisi | İçinde ürün yok; "Projeleri keşfet" bağlantısı boş sayfaya gidiyor. |
| 4 | Sektör görselleri (isteğe bağlı) | Market gondol ve hafif rack kartları çizim (render); gerçek fotoğrafla değiştirilmesi önerilir. |

## 2. Panelden görsel değiştirme (kod gerekmez)

Ticimax panel → **Tasarım → Sayfa Tasarımı → Anasayfa** (menü adları panel sürümüne göre küçük farklılık gösterebilir).

1. Sayfanın **en altına** yeni bir **Slider** bloğu ekleyin (Resim blok veya Çoklu banner da olur).
2. Her resmi yükleyin; resmin **Başlık** alanına aşağıdaki tablodaki yazıyı girin.
3. İsterseniz **Link** alanına gideceği sayfayı yazın (ör. `/celik-raf-sistemleri`).
4. Kaydedin. Bu bloklar eski ve yeni ana sayfada gizlenir, resimler yalnızca yeni tasarımın ilgili bölümünde görünür.

Başlık yazım kuralı: `ANAHTAR: Başlık | Açıklama` (açıklama isteğe bağlı). Büyük/küçük harf ve Türkçe karakter fark etmez.

Bir bölüm için panelde en az bir resim varsa o bölümün tüm varsayılan görselleri panel resimleriyle değişir. Hiç resim yoksa mevcut görseller kalır. Sıra, paneldeki sıradır.

| Bölüm | Görselin konusu | Önerilen ölçü | Oran | Dosya adı (öneri) | Panelde Başlık alanı | Adet |
|---|---|---|---|---|---|---|
| Ana banner | Tamamlanmış gerçek mağaza, yatay, ortası dolu | 1800 × 1200 | 3:2 | `acarraf-banner.jpg` | `BANNER: Mekânınıza değer katan sistemler. \| Mağaza ekipmanları, raf sistemleri…` (başlık sayfanın ana başlığı olur) | 1 |
| 3D tasarım | 3D mağaza çizimi / render | 1800 × 1125 | 16:10 | `acarraf-3d-1.jpg`, `-2`, `-3`… | `3D: Kadın giyim mağazası` | 3–6 |
| Mağaza teşhir sistemleri – büyük kutu (1., 4., 5., 8. resim) | Gerçek mağaza, geniş açı | 1800 × 1600 | yaklaşık 9:8 | `acarraf-magaza-1.jpg`… | `MAĞAZA: Duvar sistemleri \| Boru ve cam raflı duvar üniteleri` | 4 (çift sayı ideal) |
| Mağaza teşhir sistemleri – dikey kutu (2., 3., 6., 7. resim) | Gerçek mağaza, dikey kadraj | 1200 × 1500 | 4:5 | `acarraf-magaza-2.jpg`… | aynı biçim | |
| Sektöre özel çözümler | Her sektörden tek, net fotoğraf (market, depo, hırdavat…) | 1200 × 900 | 4:3 | `acarraf-sektor-market.jpg`… | `SEKTÖR: Market ve Bakkal Raf Sistemleri \| Duvar tipi ve orta gondol…` (Link boşsa kart WhatsApp teklifine gider) | 3 veya 6 |
| Tamamlanan projeler | Kurulumu biten gerçek mağaza projeleri | 1200 × 900 | 4:3 | `acarraf-proje-1.jpg`… | `PROJE: Mağaza adı \| Şehir` | 3, 6 veya 9 |
| Kategori kutusu (isteğe bağlı) | Kategoriyi temsil eden ürün | 800 × 1067 | 3:4 | `acarraf-kategori-askiliklar.jpg` | `KATEGORİ: Askılıklar` (kutu adı birebir) | gerektiği kadar |

Notlar:
- Görseller kutulara kırpılarak oturur (mobilde mağaza resimleri 4:3). Önemli kısmı resmin ortasında tutun.
- JPG, en fazla ~1 MB önerilir; sistem Ticimax üzerinden küçültülmüş (webp) sürümü ister.
- Başka markanın tabelası/logosu görünen fotoğraf kullanmayın.

## 3. Otomatik alınanlar (tekrar yükleme gerekmez)

- **Kategori kutuları:** Her kategorinin ilk ürün resmi Ticimax kategori sayfasından otomatik alınır (12 saatte bir yenilenir; aynı resim iki kutuda tekrar etmez). Kategoride ürün yoksa yedek görsel kalır. Sizin özel seçtiğiniz "Elbise askıları" görseli sabittir; panelden `KATEGORİ:` ile değiştirilebilir.
- **Seçkin ürünler:** `/seckin-urunler` kategorisindeki ürünlerin adı, resmi, fiyatı ve bağlantısı otomatik gelir.
