/* Acar Raf site geneli eklentiler (tüm sayfalarda çalışır; birlestir.py ile site-geneli.js olarak yayınlanır).
   Vitrin ürünleri (stok kodu VTR ile başlayan ya da fiyatı 0 olan ürünler) satışa kapalıdır:
   fiyat, adet ve sepete ekle düğmeleri gizlenir; yerine "Teklif alın" kutusu (WhatsApp + telefon) gösterilir. */
(function () {
  if (window.AcarRafSiteGeneli) return;
  window.AcarRafSiteGeneli = 1;
  // görsellerin adresi için bu dosyanın yüklendiği jsDelivr sürümü
  var KAYNAK = ((document.currentScript && document.currentScript.src) || "").replace(/site-geneli\.js.*$/, "") ||
    "https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/";
  var AYAR = {
    whatsapp: "905376605348",
    telefon: "0537 660 53 48",
    telefonLink: "+905376605348",
    stokOnEki: "VTR"
  };

  var css = [
    // ürün sayfası: fiyat, adet ve satın alma alanları
    "body.ar-vitrin .urunDetayFiyatContainer,body.ar-vitrin #pnlFiyatlar,body.ar-vitrin #divFiyatAlanlari,body.ar-vitrin #divIndirimliFiyat,",
    "body.ar-vitrin #divIndirimsizFiyat,body.ar-vitrin #divKDVDahilFiyat,body.ar-vitrin #divHavaleFiyati,body.ar-vitrin #divTekCekimFiyati,",
    "body.ar-vitrin #divAdetCombo,body.ar-vitrin #divSatinAl,body.ar-vitrin #divKombinSatinAl,body.ar-vitrin #divTelefonSiparis,",
    "body.ar-vitrin .aFiyatAlarmEkleBtn,body.ar-vitrin #FiyatHaberVer,body.ar-vitrin .odemeSecenekItem,body.ar-vitrin #divTurkLirasiFiyat{display:none!important}",
    // ürün listeleri / slider: fiyat ve sepete ekle
    ".ar-vitrin-kart .productPrice,.ar-vitrin-kart .discountPrice,.ar-vitrin-kart .regularPrice,.ar-vitrin-kart .mycartIcon,",
    ".ar-vitrin-kart .btnAddToCart,.ar-vitrin-kart .urunListeSpanSepeteEkle,.ar-vitrin-kart .urunListeAdet{display:none!important}",
    ".ar-teklif-etiket{display:inline-block;margin:6px 0 2px;padding:5px 10px;border-radius:6px;background:#fff5ee;color:#e2701f;font-weight:700;font-size:13px;text-decoration:none;border:1px solid #e2701f}",
    ".ar-teklif{margin:14px 0;padding:16px;border:1px solid #f0c9a8;border-radius:12px;background:#fff8f2;font-family:inherit;color:#1b1b1b;text-align:left}",
    ".ar-teklif b.ar-b{display:block;font-size:17px;margin-bottom:4px}",
    ".ar-teklif p{margin:0 0 12px;font-size:14px;line-height:1.45;color:#444}",
    ".ar-teklif .ar-d{display:flex;flex-wrap:wrap;gap:8px}",
    ".ar-teklif a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none}",
    ".ar-teklif a.ar-wa{background:#25d366;color:#fff}",
    ".ar-teklif a.ar-tel{background:#2f3338;color:#fff}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function urunSayfasiVitrin() {
    var html = document.documentElement.innerHTML;
    if (html.indexOf('"stokKodu":"' + AYAR.stokOnEki) >= 0) return true;
    // fiyatı sıfır olan ürünler de satışa kapalı sayılır (yanlışlıkla 0 TL sipariş alınmasın)
    return /"productPrice":0(?:\.0+)?[,}]/.test(html) && /"product":\{"id":\d+/.test(html);
  }
  function urunAdi() {
    var h = document.querySelector("h1");
    return h ? h.textContent.replace(/\s+/g, " ").trim() : document.title;
  }
  function teklifKutusu() {
    var ad = urunAdi();
    var mesaj = "Merhaba, web sitenizdeki \"" + ad + "\" ürünü için teklif almak istiyorum.\n" + location.href;
    var d = document.createElement("div");
    d.className = "ar-teklif";
    d.innerHTML = '<b class="ar-b">Projenize özel üretim</b>' +
      "<p>Bu ürün mağazanıza özel ölçü, renk ve kaplama seçenekleriyle üretilir. Benzerini sizin için tasarlayıp üretelim; ihtiyacınızı yazın, teklifimizi hazırlayalım.</p>" +
      '<div class="ar-d"><a class="ar-wa" target="_blank" rel="noopener" href="https://wa.me/' + AYAR.whatsapp + "?text=" + encodeURIComponent(mesaj) + '">WhatsApp ile teklif alın</a>' +
      '<a class="ar-tel" href="tel:' + AYAR.telefonLink + '">Ara: ' + AYAR.telefon + "</a></div>";
    return d;
  }
  function urunSayfasi() {
    if (document.querySelector(".ar-teklif") || !urunSayfasiVitrin()) return;
    document.body.classList.add("ar-vitrin");
    var yer = document.querySelector(".PriceList") || document.querySelector("#divSatinAl") || document.querySelector("h1");
    if (!yer) return;
    var kutu = teklifKutusu();
    if (yer.classList && yer.classList.contains("PriceList")) yer.appendChild(kutu);
    else yer.parentNode.insertBefore(kutu, yer.nextSibling);
  }

  // ürün kartları: fiyatı 0 olan (vitrin) kartlarda fiyat ve sepet yerine "Teklif alın"
  // fiyat yazısındaki sayı 0 mı? ("₺0,00 KDV Dahil", "0,00 TL", "₺0,00 (KDV Dahil)" ...)
  function sifirFiyat(t) {
    var s = (t || "").replace(/[^0-9.,]/g, "");
    if (!s) return false;
    return parseFloat(s.replace(/\./g, "").replace(",", ".")) === 0;
  }
  function kartlar() {
    document.querySelectorAll(".productItem:not(.ar-bakildi)").forEach(function (k) {
      var f = k.querySelector(".discountPriceSpan") || k.querySelector(".discountPrice") || k.querySelector(".productPrice");
      if (!f || !f.textContent.trim()) return;           // fiyat henüz yüklenmedi; sonra tekrar bakılır
      k.classList.add("ar-bakildi");
      if (!sifirFiyat(f.textContent)) return;
      k.classList.add("ar-vitrin-kart");
      var link = k.querySelector("a[href]");
      var e = document.createElement(link ? "a" : "span");
      e.className = "ar-teklif-etiket";
      e.textContent = "Özel üretim · Teklif alın";
      if (link) e.href = link.getAttribute("href");
      (f.parentNode || k).insertBefore(e, f);
    });
  }

  /* ---------- Yeni ana sayfa (ürün odaklı vitrin) ----------
     Eski slider ve bannerlar gizlenir; yerine fotoğraflı kategori vitrini, kategori şeridi ve özel üretim galerisi gelir.
     Ticimax ürün blokları (çok satanlar, kancalar, bastonlar, tüm ürünler) korunur, başlık eklenir.
     ANA.acik = false iken yalnızca önizleme açılır: www.acarraf.com/?yeni-anasayfa=1 (kapatmak: ?yeni-anasayfa=0) */
  var ANA = { acik: false };
  function anaSayfaAcikMi() {
    var yol = location.pathname.replace(/\/+$/, "").toLowerCase();
    if (yol !== "" && yol !== "/default.aspx" && yol !== "/index.aspx") return false;
    var m = /[?&]yeni-anasayfa=([01])/.exec(location.search);
    try {
      if (m) { if (m[1] === "1") sessionStorage.setItem("arYeniAna", "1"); else sessionStorage.removeItem("arYeniAna"); }
      if (sessionStorage.getItem("arYeniAna") === "1") return true;
    } catch (e) { if (m && m[1] === "1") return true; }
    if (m && m[1] === "0") return false;
    return ANA.acik;
  }
  // görseller: "t:" ile başlayanlar Ticimax ürün resmi, "v:" ile başlayanlar depodaki vitrin görseli
  function gorsel(g, gen) {
    if (g.indexOf("v:") === 0) return { src: KAYNAK + "vitrin-gorseller/" + (gen > 500 ? "" : "kucuk/") + g.slice(2) + "-1.jpg", yedek: "" };
    var d = g.slice(2);
    return {
      src: "https://static.ticimax.cloud/cdn-cgi/image/width=" + gen + ",quality=85,format=webp/71975/Uploads/UrunResimleri/buyuk/" + d,
      yedek: "https://static.ticimax.cloud/71975/Uploads/UrunResimleri/thumb/" + d
    };
  }
  function resim(g, gen, alt) {
    var r = gorsel(g, gen);
    return '<img loading="lazy" decoding="async" alt="' + alt + '" src="' + r.src + '"' +
      (r.yedek ? " onerror=\"this.onerror=null;this.src='" + r.yedek + "'\"" : "") + ">";
  }
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ANA_CSS = [
    "body.ar-ana [id^=sliderblok_],body.ar-ana [id^=resimblok_],body.ar-ana [id^=multiblok_],body.ar-ana [id^=boshtml_],body.ar-ana #urunblok_10,body.ar-ana [id^=urunblok_] .JKatAdi{display:none!important}",
    ".ar-ana-b{--t:#e2701f;--k:#1c1f23;--g:#62676d;--z:#f5f1ec;font-family:inherit;color:var(--k);box-sizing:border-box}",
    ".ar-ana-b *{box-sizing:border-box}.ar-ana-b a{text-decoration:none;color:inherit}",
    ".ar-ana-ic{max-width:1280px;margin:0 auto;padding:0 16px}",
    ".ar-ana-b h2{font-size:clamp(21px,2.4vw,28px);line-height:1.2;margin:0;font-weight:800;letter-spacing:-.01em}",
    ".ar-bas{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px}",
    ".ar-bas p{margin:4px 0 0;color:var(--g);font-size:15px}",
    ".ar-tumu{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--k)!important;font-size:15px;white-space:nowrap;border-bottom:2px solid var(--t);padding-bottom:2px}",
    ".ar-tumu svg{width:16px;height:16px}",
    /* vitrin (bento) */
    ".ar-vit{padding:20px 0 8px}",
    /* tüm ürün fotoğrafları dikey (2:3): kutular da bu orana göre; fotoğraf kutuyu tamamen doldurur */
    ".ar-bento{display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1fr;gap:12px;align-items:stretch}",
    ".ar-bk{position:relative;display:block;border-radius:18px;overflow:hidden;background:var(--z);isolation:isolate;aspect-ratio:2/3}",
    ".ar-bk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;transition:transform .35s;z-index:-1}",
    ".ar-bk:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.62),rgba(0,0,0,.12) 50%,rgba(0,0,0,0) 70%);z-index:-1;pointer-events:none}",
    ".ar-bk:hover img{transform:scale(1.04)}",
    ".ar-bk .ar-yazi{position:absolute;left:18px;top:18px;right:18px}",
    ".ar-bk small{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd2ad;margin-bottom:6px}",
    ".ar-bk b{display:block;font-size:20px;line-height:1.15;font-weight:800;color:#fff}",
    ".ar-bk span.ar-acik{display:none}",
    ".ar-bk i.ar-git{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-style:normal;font-weight:700;font-size:14px;background:#fff;color:var(--k);padding:8px 13px;border-radius:999px}",
    ".ar-bk i.ar-git svg{width:15px;height:15px}",
    /* büyük kutu: solda yazı, sağda dikey fotoğraf */
    ".ar-bk.ar-buyuk{aspect-ratio:auto;display:grid;grid-template-columns:1fr 1fr}",
    ".ar-bk.ar-buyuk:after{display:none}",
    ".ar-bk.ar-buyuk img{position:relative;inset:auto;order:2;z-index:0;height:100%;min-height:100%}",
    ".ar-bk.ar-buyuk .ar-yazi{position:static;order:1;padding:28px 24px;display:flex;flex-direction:column;justify-content:center}",
    ".ar-bk.ar-buyuk small{color:var(--t)}",
    ".ar-bk.ar-buyuk b{color:var(--k);font-size:clamp(26px,2.6vw,36px);letter-spacing:-.02em}",
    ".ar-bk.ar-buyuk span.ar-acik{display:block;font-size:15px;color:var(--g);margin-top:8px;line-height:1.45}",
    ".ar-bk.ar-buyuk i.ar-git{background:var(--k);color:#fff;align-self:flex-start;margin-top:18px;padding:10px 16px}",
    /* kategori şeridi */
    ".ar-ks{padding:26px 0 6px}",
    ".ar-kser{display:grid;grid-template-columns:repeat(8,1fr);gap:14px}",
    ".ar-kk{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;font-weight:700;font-size:14px;line-height:1.25}",
    ".ar-kk span.ar-y{width:100%;aspect-ratio:1;border-radius:50%;background:var(--z);overflow:hidden;display:flex;align-items:center;justify-content:center;border:2px solid transparent;transition:border-color .2s}",
    ".ar-kk:hover span.ar-y{border-color:var(--t)}",
    ".ar-kk img{width:100%;height:100%;object-fit:cover}",
    /* ürün blok başlıkları */
    ".ar-blokbas{padding:30px 0 0}",
    /* özel üretim galerisi */
    ".ar-gal{padding:36px 0 6px}",
    ".ar-gal .ar-ana-ic{position:relative}",
    ".ar-seritler{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 48px)/5);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;scrollbar-width:thin}",
    ".ar-gk{scroll-snap-align:start;position:relative;border-radius:16px;overflow:hidden;background:var(--z);aspect-ratio:2/3;display:block}",
    ".ar-gk img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}",
    ".ar-gk:hover img{transform:scale(1.04)}",
    ".ar-gk span{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff;font-weight:700;font-size:14px;line-height:1.3}",
    ".ar-gk span em{display:block;font-style:normal;font-weight:600;font-size:12px;color:#ffd2ad;margin-top:3px}",
    /* alt şerit */
    ".ar-alt{padding:34px 0 36px}",
    ".ar-alt .ar-ana-ic>div{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #e7e2dc;border-bottom:1px solid #e7e2dc}",
    ".ar-alt .ar-m{padding:18px 16px;font-size:14px;color:var(--g);line-height:1.4;border-left:1px solid #e7e2dc}",
    ".ar-alt .ar-m:first-child{border-left:0}",
    ".ar-alt .ar-m b{display:block;color:var(--k);font-size:15px;margin-bottom:2px}",
    ".ar-alt .ar-m a{color:var(--t);font-weight:700}",
    /* tablet / telefon */
    "@media (max-width:1024px){.ar-bento{grid-template-columns:repeat(4,1fr)}.ar-bk.ar-buyuk{grid-column:span 4;grid-template-columns:1fr minmax(0,.62fr)}.ar-bk.ar-buyuk img{aspect-ratio:2/3}",
    ".ar-kser{grid-template-columns:repeat(4,1fr)}.ar-seritler{grid-auto-columns:calc((100% - 24px)/3)}.ar-alt .ar-ana-ic>div{grid-template-columns:1fr 1fr}.ar-alt .ar-m:nth-child(3){border-left:0}.ar-alt .ar-m:nth-child(n+3){border-top:1px solid #e7e2dc}}",
    "@media (max-width:600px){.ar-vit{padding-top:12px}.ar-bento{grid-template-columns:1fr 1fr;gap:10px}.ar-bk{border-radius:14px}",
    ".ar-bk.ar-buyuk{grid-column:span 2;grid-template-columns:1.1fr 1fr}.ar-bk.ar-buyuk .ar-yazi{padding:18px 16px}.ar-bk.ar-buyuk b{font-size:24px}.ar-bk.ar-buyuk span.ar-acik{font-size:14px}",
    ".ar-bk .ar-yazi{left:14px;top:14px;right:14px}.ar-bk b{font-size:17px}.ar-bk i.ar-git{padding:7px 11px;font-size:13px;margin-top:10px}",
    ".ar-kser{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:84px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px 6px;gap:12px}",
    ".ar-kk{scroll-snap-align:start;font-size:12.5px}",
    ".ar-seritler{grid-auto-columns:62%;margin:0 -16px;padding:0 16px 8px}.ar-tumu{font-size:14px}.ar-bas p{font-size:14px}}"
  ].join("");

  function anaBolumler() {
    var vitrin = [
      ["t:5-katli-celik-raf-sistemi-arsiv-ve-dep-f-f7e9.jpg", "Depo ve arşiv", "Çelik Raf Sistemleri", "Cıvatasız, kolay kurulum; tek ünite ya da bitişik sistem.", "/celik-raf-sistemleri", "ar-buyuk"],
      ["v:vtr011", "Mağaza", "Özel Raf Sistemleri", "Butik ve mağazalar için duvar sistemleri.", "/ozel-raf-sistemleri", "ar-foto"],
      ["t:luks-ayarli-askilik-frenli-tekerlekli--e7-2b6.png", "Konfeksiyon", "Tekerlekli Askılıklar", "Ayarlı, katlanır, çift katlı modeller.", "/tekerlekli-esek-askiliklar", ""],
      ["t:konik-baston-duz-krom-konik-dikmeye-ge-bec3b-.jpg", "Aksesuar", "Kanca ve Bastonlar", "Tel pano, kanallı pano ve profil uyumlu.", "/metal-raf-aksesuarlari", ""],
      ["v:vtr001", "Teşhir", "Özel Standlar", "Mağaza orta standı ve sergileme üniteleri.", "/ozel-standlar", "ar-foto"]
    ];
    var kat = [
      ["t:5-katli-celik-raf-sistemi-arsiv-ve-dep-f-f7e9.jpg", "Çelik Raflar", "/celik-raf-sistemleri", ""],
      ["v:vtr018", "Özel Raf Sistemleri", "/ozel-raf-sistemleri", "ar-foto"],
      ["t:v-ayarli-askilik-ayarlanabilir-stand-e-5610-4.jpg", "Tekerlekli Askılıklar", "/tekerlekli-esek-askiliklar", ""],
      ["v:vtr002", "Özel Standlar", "/ozel-standlar", "ar-foto"],
      ["t:siyah-tel-pano-kancasi-25-adet-raf-ask--9c6e-.jpg", "Metal Raf Aksesuarları", "/metal-raf-aksesuarlari", ""],
      ["t:3lu-set-pleksi-cok-amacli-organizer-du-66-3f5.png", "Plastik Raf Aksesuarları", "/plastik-raf-aksesuarlari", ""],
      ["t:terzi-mankeni-sungerli-prova-mankeni-s-ff-4b9.jpg", "Terzi Mankenleri", "/terzi-mankenleri", ""],
      ["v:vtr014", "Plastik Mankenler", "/plastik-mankenler", "ar-foto"]
    ];
    var galeri = [
      ["vtr011", "Oval butik askılık ve aynalı duvar"], ["vtr001", "Tel raflı çift taraflı askılık"],
      ["vtr016", "Lazer kesim dekoratif raf"], ["vtr023", "Askılı ve çekmeceli mağaza dolabı"],
      ["vtr005", "Daire formlu vitrin standı"], ["vtr012", "Aynalı butik raf sistemi"],
      ["vtr025", "Kasa ve karşılama bankosu"], ["vtr017", "Ayakkabı ve çanta teşhir"],
      ["vtr004", "Podyumlu T-bar askılık"], ["vtr024", "Aksesuar ve bijuteri standı"]
    ];
    function bolum(sinif, ic) { var s = document.createElement("section"); s.className = "ar-ana-b " + sinif; s.innerHTML = '<div class="ar-ana-ic">' + ic + "</div>"; return s; }

    var vit = bolum("ar-vit", '<div class="ar-bento">' + vitrin.map(function (x, i) {
      return '<a class="ar-bk ' + x[5] + '" href="' + x[4] + '">' + resim(x[0], 600, x[2]) +
        '<div class="ar-yazi"><small>' + x[1] + "</small><b>" + x[2] + '</b><span class="ar-acik">' + x[3] + '</span><i class="ar-git">' + (i === 0 ? "Ürünleri incele " : "İncele ") + OK + "</i></div></a>";
    }).join("") + "</div>");

    var ks = bolum("ar-ks", '<div class="ar-kser">' + kat.map(function (x) {
      return '<a class="ar-kk ' + x[3] + '" href="' + x[2] + '"><span class="ar-y">' + resim(x[0], 300, x[1]) + "</span>" + x[1] + "</a>";
    }).join("") + "</div>");

    var gal = bolum("ar-gal",
      '<div class="ar-bas"><div><h2>Mağazanıza özel üretim</h2><p>Ölçü, renk ve kaplama sizden; üretim bizden.</p></div>' +
      '<a class="ar-tumu" href="/seckin-urunler">Tümünü gör ' + OK + "</a></div>" +
      '<div class="ar-seritler">' + galeri.map(function (x) {
        return '<a class="ar-gk" href="/seckin-urunler">' + resim("v:" + x[0], 440, x[1]) + "<span>" + x[1] + "<em>Teklif alın</em></span></a>";
      }).join("") + "</div>");

    var wa = "https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.");
    var alt = bolum("ar-alt", "<div>" +
      '<div class="ar-m"><b>Üreticiden doğrudan</b>Aracısız, üretici fiyatı</div>' +
      '<div class="ar-m"><b>Türkiye geneli gönderim</b>Güvenli paketleme</div>' +
      '<div class="ar-m"><b>Toptan ve proje siparişi</b>Size özel fiyat teklifi</div>' +
      '<div class="ar-m"><b>Bize ulaşın</b><a target="_blank" rel="noopener" href="' + wa + '">WhatsApp</a> · <a href="tel:' + AYAR.telefonLink + '">' + AYAR.telefon + "</a></div>" +
      "</div>");

    function baslik(metin, aciklama, link) {
      return bolum("ar-blokbas", '<div class="ar-bas" style="margin:0"><div><h2>' + metin + "</h2>" + (aciklama ? "<p>" + aciklama + "</p>" : "") + "</div>" +
        (link ? '<a class="ar-tumu" href="' + link + '">Tümünü gör ' + OK + "</a>" : "") + "</div>");
    }
    return { vit: vit, ks: ks, gal: gal, alt: alt, baslik: baslik };
  }

  var anaKuruldu = false;
  function anaSayfa() {
    if (anaKuruldu || !anaSayfaAcikMi()) return;
    var kap = document.getElementById("mainHolder_divDesign");
    if (!kap) return;
    anaKuruldu = true;
    var s = document.createElement("style");
    s.textContent = ANA_CSS;
    document.head.appendChild(s);
    document.body.classList.add("ar-ana");
    var B = anaBolumler();
    kap.insertBefore(B.ks, kap.firstChild);
    kap.insertBefore(B.vit, B.ks);
    var bloklar = [
      ["urunblok_2", "Çok satanlar", "En çok tercih edilen ürünlerimiz", ""],
      ["urunblok_3", "Kancalar", "Tel pano, kanallı pano ve duvar kancaları", "/metal-raf-aksesuarlari"],
      ["urunblok_4", "Bastonlar", "Konik dikme, profil ve duvar tipi bastonlar", "/metal-raf-aksesuarlari"],
      ["urunblok_11", "Tüm ürünler", "", ""]
    ];
    bloklar.forEach(function (b) {
      var h = document.getElementById(b[0]);
      if (h) h.parentNode.insertBefore(B.baslik(b[1], b[2], b[3]), h);
    });
    // özel üretim galerisi çok satanlardan sonra
    var u3 = document.getElementById("urunblok_3");
    if (u3) u3.parentNode.insertBefore(B.gal, u3.previousSibling); else kap.appendChild(B.gal);
    kap.appendChild(B.alt);
    // ürün kaydırıcılarında otomatik kaymayı durdur (müşteri kendi kaydırsın)
    function durdur() {
      try { if (window.jQuery) window.jQuery("#mainHolder_divDesign .owl-carousel").trigger("stop.owl.autoplay"); } catch (e) {}
    }
    durdur(); setTimeout(durdur, 1500); setTimeout(durdur, 4000);
  }
  function calis() { try { urunSayfasi(); kartlar(); } catch (e) {} try { anaSayfa(); } catch (e) {} }
  var zaman;
  function baslat() {
    calis();
    // Ticimax ürün listelerini ve sliderları sonradan doldurur: değişiklikleri izleyip tekrar bak
    new MutationObserver(function () { clearTimeout(zaman); zaman = setTimeout(calis, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat); else baslat();
})();
