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
    stokOnEki: "VTR",
    arama: "0543 379 60 10",
    aramaLink: "+905433796010",
    instagram: "acar_raf"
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
  // Instagram gönderi/reels bağlantıları: buraya eklenenler ana sayfada "Kurduğumuz mağazalar" bölümünde gösterilir
  var INSTA_GONDERILER = [
    "https://www.instagram.com/p/DYACfatDCCK/",
    "https://www.instagram.com/reel/CxnuBGvsVPw/",
    "https://www.instagram.com/reel/CxserQksr0t/",
    "https://www.instagram.com/reel/DOL2fcgDNdV/",
    "https://www.instagram.com/reel/DFLR-rWMbb_/",
    "https://www.instagram.com/reel/DFU97easqQH/",
    "https://www.instagram.com/reel/DE8LlgpO0ZN/",
    "https://www.instagram.com/reel/DFGcIZou9AO/",
    "https://www.instagram.com/reel/DE2dzCjO0Gp/",
    "https://www.instagram.com/reel/DE24ZEauA76/",
    "https://www.instagram.com/reel/DE5Eq54MYW4/",
    "https://www.instagram.com/reel/DEuqynSIbJY/",
    "https://www.instagram.com/reel/DEqKOWFOAFh/",
    "https://www.instagram.com/reel/C0okCfNsamj/",
    "https://www.instagram.com/reel/C6yghlUoCdy/",
    "https://www.instagram.com/reel/DC4KC6XM83L/",
    "https://www.instagram.com/p/DdWUsSQMVrR/",
    "https://www.instagram.com/p/DdV9uYcjli-/",
    "https://www.instagram.com/p/DbGP9qJjjbo/",
    "https://www.instagram.com/reel/DOT24ywDKvf/",
    "https://www.instagram.com/reel/DHlUXBEsh8R/",
    "https://www.instagram.com/reel/DEzcHDaONns/"
  ];
  function anaSayfaAcikMi() {
    var yol = location.pathname.replace(/\/+$/, "").toLowerCase();
    if (yol !== "" && yol !== "/default.aspx" && yol !== "/index.aspx") return false;
    return onizleme();
  }
  function onizleme() {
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
    if (g.indexOf("a:") === 0) return { src: KAYNAK + "anasayfa-gorseller/" + g.slice(2), yedek: "" };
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
  var IG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
  var TEL_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>';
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
    ".ar-vit h1{font-size:clamp(20px,2.2vw,26px);font-weight:800;margin:0 0 14px;letter-spacing:-.01em;color:var(--k)}",
    ".ar-bento{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}",
    ".ar-bk{grid-column:span 3;position:relative;display:block;border-radius:18px;overflow:hidden;background:var(--z);isolation:isolate;aspect-ratio:2/3}",
    ".ar-bk.ar-genis{grid-column:span 4;aspect-ratio:4/5}",
    ".ar-bk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;transition:transform .35s;z-index:-1}",
    ".ar-bk:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.66),rgba(0,0,0,.14) 50%,rgba(0,0,0,0) 70%);z-index:-1;pointer-events:none}",
    ".ar-bk:hover img{transform:scale(1.04)}",
    ".ar-bk .ar-yazi{position:absolute;left:20px;top:20px;right:20px}",
    ".ar-bk small{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd2ad;margin-bottom:6px}",
    ".ar-bk b{display:block;font-size:20px;line-height:1.15;font-weight:800;color:#fff}",
    ".ar-bk.ar-genis b{font-size:clamp(22px,2.2vw,28px)}",
    ".ar-bk span.ar-acik{display:none}",
    ".ar-bk.ar-genis span.ar-acik{display:block;font-size:14px;color:#f1f1f1;margin-top:6px;line-height:1.4;max-width:90%}",
    ".ar-bk i.ar-git{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-style:normal;font-weight:700;font-size:14px;background:#fff;color:var(--k);padding:8px 13px;border-radius:999px}",
    ".ar-bk i.ar-git svg{width:15px;height:15px}",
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
    /* instagram */
    ".ar-insta{padding:36px 0 6px}",
    ".ar-ig-ser{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:start}",
    ".ar-ig-k{min-width:0}",
    ".ar-ig-kart{display:flex;align-items:center;gap:16px;padding:20px 22px;border-radius:18px;color:#fff!important;background:linear-gradient(90deg,#f58529,#dd2a7b 45%,#8134af 75%,#515bd4)}",
    ".ar-ig-kart .ar-ig-logo{width:52px;height:52px;flex:none;border-radius:14px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center}",
    ".ar-ig-kart .ar-ig-logo svg{width:30px;height:30px}",
    ".ar-ig-kart b{display:block;font-size:18px}",
    ".ar-ig-kart span{font-size:14px;line-height:1.4}",
    ".ar-ig-kart i{margin-left:auto;font-style:normal;font-weight:800;background:#fff;color:#c13584;padding:10px 18px;border-radius:999px;white-space:nowrap}",
    "@media (max-width:860px){.ar-ig-ser{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:82%;overflow-x:auto;scroll-snap-type:x mandatory}.ar-ig-k{scroll-snap-align:start}}",
    "@media (max-width:600px){.ar-ig-kart{display:grid;grid-template-columns:52px 1fr;gap:10px 14px;padding:18px}.ar-ig-kart i{grid-column:2;justify-self:start;margin:0}}",
    /* alt şerit */
    ".ar-alt{padding:34px 0 36px}",
    ".ar-alt .ar-ana-ic>div{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #e7e2dc;border-bottom:1px solid #e7e2dc}",
    ".ar-alt .ar-m{padding:18px 16px;font-size:14px;color:var(--g);line-height:1.4;border-left:1px solid #e7e2dc}",
    ".ar-alt .ar-m:first-child{border-left:0}",
    ".ar-alt .ar-m b{display:block;color:var(--k);font-size:15px;margin-bottom:2px}",
    ".ar-alt .ar-m a{color:var(--t);font-weight:700}",
    /* tablet / telefon */
    "@media (max-width:1024px){.ar-bento{grid-template-columns:repeat(6,1fr)}.ar-bk.ar-genis{grid-column:span 2;aspect-ratio:2/3}.ar-bk{grid-column:span 3;aspect-ratio:4/5}",
    ".ar-kser{grid-template-columns:repeat(4,1fr)}.ar-seritler{grid-auto-columns:calc((100% - 24px)/3)}.ar-alt .ar-ana-ic>div{grid-template-columns:1fr 1fr}.ar-alt .ar-m:nth-child(3){border-left:0}.ar-alt .ar-m:nth-child(n+3){border-top:1px solid #e7e2dc}}",
    "@media (max-width:600px){.ar-vit{padding-top:12px}.ar-bento{grid-template-columns:1fr 1fr;gap:10px}.ar-bk,.ar-bk.ar-genis{grid-column:span 1;aspect-ratio:2/3;border-radius:14px}",
    ".ar-bk.ar-genis span.ar-acik{display:none}.ar-bk .ar-yazi{left:14px;top:14px;right:14px}.ar-bk b,.ar-bk.ar-genis b{font-size:17px}.ar-bk i.ar-git{padding:7px 11px;font-size:13px;margin-top:10px}",
    ".ar-bk.ar-ilk{grid-column:span 2;aspect-ratio:auto;display:grid;grid-template-columns:1.1fr 1fr}.ar-bk.ar-ilk:after{display:none}",
    ".ar-bk.ar-ilk img{position:relative;inset:auto;order:2;z-index:0;aspect-ratio:2/3;height:auto}",
    ".ar-bk.ar-ilk .ar-yazi{position:static;order:1;padding:18px 16px;display:flex;flex-direction:column;justify-content:center}",
    ".ar-bk.ar-ilk small{color:var(--t)}.ar-bk.ar-ilk b{color:var(--k);font-size:24px}.ar-bk.ar-ilk span.ar-acik{display:block;color:var(--g);font-size:14px;margin-top:6px}",
    ".ar-bk.ar-ilk i.ar-git{background:var(--k);color:#fff;align-self:flex-start}",
    ".ar-kser{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:84px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px 6px;gap:12px}",
    ".ar-kk{scroll-snap-align:start;font-size:12.5px}",
    ".ar-seritler{grid-auto-columns:62%;margin:0 -16px;padding:0 16px 8px}.ar-tumu{font-size:14px}.ar-bas p{font-size:14px}}",
    /* ana slider */
    ".ar-gizli{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
    ".ar-sl-b{padding:18px 0 4px}",
    ".ar-sl{position:relative;border-radius:22px;overflow:hidden;background:#1c1f23}",
    ".ar-sl-yol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}",
    ".ar-sl-yol::-webkit-scrollbar{display:none}",
    ".ar-sl-s{flex:0 0 100%;scroll-snap-align:start;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);color:#fff}",
    ".ar-sl-yazi{padding:40px 44px 76px;display:flex;flex-direction:column;justify-content:center;background:#1c1f23;min-height:0}",
    ".ar-sl .ar-sl-yazi small{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#ffb27a;margin-bottom:14px;display:block}",
    ".ar-sl .ar-sl-yazi h2{color:#fff;font-size:clamp(26px,3vw,42px);line-height:1.1;letter-spacing:-.02em;margin:0 0 14px}",
    ".ar-sl .ar-sl-yazi p{margin:0 0 24px;color:#c9ced4;font-size:16px;line-height:1.55;max-width:470px}",
    ".ar-sl-d{display:flex;flex-wrap:wrap;gap:10px}",
    ".ar-sl-d a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 22px;border-radius:10px;font-weight:800;font-size:15px;text-decoration:none!important}",
    ".ar-sl-d a.ar-b1{background:#e2701f;color:#fff!important}.ar-sl-d a.ar-b1:hover{background:#c85d12}",
    ".ar-sl-d a.ar-b2{border:2px solid rgba(255,255,255,.55);color:#fff!important}.ar-sl-d a.ar-b2:hover{border-color:#fff}",
    ".ar-sl-gor{position:relative;aspect-ratio:1500/960;background:#e9e9e9}",
    ".ar-sl-gor img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
    ".ar-sl-kont{position:absolute;left:44px;bottom:26px;display:flex;align-items:center;gap:8px;z-index:2}",
    ".ar-sl-nok{display:flex;gap:8px;margin-right:10px}",
    ".ar-sl-n{width:9px;height:9px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.35);cursor:pointer;transition:width .25s,background .25s}",
    ".ar-sl-n.ar-ak{width:28px;background:#e2701f}",
    ".ar-sl-o{width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);background:transparent;color:#fff;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 0 3px}",
    ".ar-sl-o:hover{background:#fff;color:#1c1f23}",
    "@media (max-width:760px){.ar-sl-b{padding-top:10px}.ar-sl{border-radius:16px}.ar-sl-s{grid-template-columns:minmax(0,1fr)}.ar-sl-gor{order:-1}",
    ".ar-sl-yazi{padding:22px 20px 14px}.ar-sl .ar-sl-yazi h2{font-size:25px}.ar-sl .ar-sl-yazi p{font-size:15px;margin-bottom:18px}",
    ".ar-sl-d a{flex:1 1 auto}.ar-sl-kont{position:static;padding:6px 20px 18px;background:#1c1f23;justify-content:space-between}.ar-sl-nok{margin-right:0}.ar-sl-o{width:38px;height:38px}}",
    /* ekstra kutular */
    ".ar-bk.ar-yan{grid-column:span 6;aspect-ratio:16/8;display:grid;grid-template-columns:1fr 1fr;background:var(--z)}",
    ".ar-bk.ar-yan:after{display:none}",
    ".ar-bk.ar-yan img{position:relative;inset:auto;order:2;z-index:0;width:100%;height:100%}",
    ".ar-bk.ar-yan .ar-yazi{position:static;order:1;padding:22px;display:flex;flex-direction:column;justify-content:center}",
    ".ar-bk.ar-yan small{color:var(--t)}.ar-bk.ar-yan b{color:var(--k);font-size:clamp(22px,2.2vw,30px)}",
    ".ar-bk.ar-yan span.ar-acik{display:block;color:var(--g);font-size:14px;margin-top:6px;line-height:1.4}",
    ".ar-bk.ar-yan i.ar-git{background:var(--k);color:#fff;align-self:flex-start}",
    "@media (max-width:1024px){.ar-bk.ar-yan{grid-column:span 6}}",
    "@media (max-width:600px){.ar-bk:last-child:nth-child(odd){grid-column:span 2;aspect-ratio:4/3}.ar-bk:last-child:nth-child(odd) img{object-position:center 60%}.ar-bk.ar-yan{grid-column:span 2;aspect-ratio:16/9}.ar-bk.ar-yan .ar-yazi{padding:14px}.ar-bk.ar-yan b{font-size:18px}.ar-bk.ar-yan span.ar-acik{display:none}}",
    /* instagram yatay şerit */
    ".ar-ig-ser{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:min(340px,86%);gap:14px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:10px;align-items:start}",
    ".ar-ig-k{scroll-snap-align:start;height:690px;border:1px solid #e3e0dc;border-radius:14px;overflow:hidden;background:#fff}",
    ".ar-ig-k iframe{display:block;width:100%;height:100%;border:0}",
    ".ar-insta{overflow:hidden;position:relative;clear:both}",
    "@media (max-width:600px){.ar-ig-k{height:640px}}"
  ].join("");

  function anaBolumler() {
    // kategori kutuları: [görsel, üst yazı, başlık, açıklama, bağlantı, sınıf]
    var vitrin = [
      ["t:5-katli-celik-raf-sistemi-arsiv-ve-dep-f-f7e9.jpg", "Depo ve arşiv", "Çelik Raf Sistemleri", "", "/celik-raf-sistemleri", ""],
      ["v:vtr011", "Mağaza", "Özel Raf Sistemleri", "", "/ozel-raf-sistemleri", ""],
      ["t:luks-ayarli-askilik-frenli-tekerlekli--e7-2b6.png", "Konfeksiyon", "Tekerlekli Askılıklar", "", "/tekerlekli-esek-askiliklar", ""],
      ["t:konik-baston-duz-krom-konik-dikmeye-ge-bec3b-.jpg", "Aksesuar", "Kanca ve Bastonlar", "", "/metal-raf-aksesuarlari", ""],
      ["v:vtr001", "Teşhir", "Özel Standlar", "", "/ozel-standlar", "ar-genis"],
      ["t:havuz-sepet-tekerlekli-tel-sepet-magaz-9c0c-0.png", "Teşhir ve satış", "Tel Sepetler ve Panolar", "", "/tel-sepetler-ve-panolar", "ar-genis"],
      ["a:elbise-askisi.jpg", "Konfeksiyon", "Elbise Askıları", "", "/elbise-askilari", "ar-genis"]
    ];
    // ana slider
    var slaytlar = [
      { g: "market.jpg", u: "Market ve bakkal", b: "Market ve Bakkal Raf Sistemleri", y: "Duvar tipi ve orta gondol market rafları. Reyonunuzun ölçüsüne göre üretiyoruz.", l: "", d: "Teklif alın" },
      { g: "market-gondol.jpg", u: "Market ve bakkal", b: "Market Gondol Raf Modelleri", y: "Pano, ayarlı raf ve sepet aparatlı gondol modelleri. Renk ve ölçüyü siz belirleyin.", l: "", d: "Teklif alın" },
      { g: "depo.jpg", u: "Depo ve arşiv", b: "Depo ve Arşiv Raf Sistemleri", y: "Cıvatasız çelik raflar; tek ünite veya bitişik sistem, 4 ile 7 kat seçenekleriyle.", l: "/celik-raf-sistemleri", d: "Çelik rafları incele", l2: "", d2: "Teklif alın" },
      { g: "depo-2.jpg", u: "Depo, arşiv ve kiler", b: "Depo ve Kiler Raf Çözümleri", y: "Koli, kasa ve arşiv kutuları için çelik ve ahşap tablalı raflar. Alanınızın ölçüsüne göre üretilir.", l: "/celik-raf-sistemleri", d: "Çelik rafları incele", l2: "", d2: "Teklif alın" },
      { g: "magaza.jpg", u: "Mağaza ve butik", b: "Mağaza Raf Sistemleri", y: "Duvara monte konik dikme, AB1, UB1 ve baston sistemleriyle ayarlanabilir raf ve askı çözümleri.", l: "/metal-raf-aksesuarlari", d: "Sistemleri incele", l2: "/ozel-raf-sistemleri", d2: "Özel raf sistemleri" },
      { g: "magaza-2.jpg", u: "Giyim mağazası", b: "Giyim Mağazası Raf ve Askı Sistemleri", y: "Duvar askıları, cam raflı üniteler, tekerlekli askılıklar ve teşhir masaları.", l: "/tekerlekli-esek-askiliklar", d: "Askılıkları incele", l2: "", d2: "Teklif alın" },
      { g: "magaza-3.jpg", u: "Butik ve konsept mağaza", b: "Butik ve Konsept Mağaza Çözümleri", y: "Boru, ahşap ve metal birleşimli özel raf sistemleri; mağaza konseptinize göre hazırlanır.", l: "/ozel-raf-sistemleri", d: "Özel raf sistemleri", l2: "", d2: "Teklif alın" },
      { g: "hirdavat.jpg", u: "Hırdavat ve atölye", b: "Hırdavat ve Takım Tezgah Panoları", y: "Delikli pano ve kancalı reyon sistemleri. Beyaz ve antrasit renk seçenekleri.", l: "", d: "Teklif alın" },
      { g: "hafif-rack.jpg", u: "Depo ve ağır yük", b: "Hafif Rack Raf Sistemleri", y: "Koli ve kasa istifi için ayarlanabilir raf aralıklı, yüksek taşıma kapasiteli rack sistemleri.", l: "", d: "Teklif alın" },
      { g: "3d-tasarim.jpg", u: "3D çizim ve dekorasyon", b: "3D Tasarım ve Mağaza Dekorasyonu", y: "Mağazanızı kurmadan önce 3 boyutlu çizimle görün. Raf dizilimi, renkler ve yerleşim planı birlikte hazırlanır.", l: "", d: "3D çizim talep edin", l2: "/seckin-urunler", d2: "Projelerimiz" },
      { g: "ozel-uretim.jpg", u: "Projenize özel", b: "Mağazanıza Özel Üretim", y: "Ölçü, renk ve kaplama sizden; tasarım ve üretim bizden. Ürettiğimiz projelerden örnekler.", l: "/seckin-urunler", d: "Projeleri incele", l2: "", d2: "Teklif alın" }
    ];
    var kat = [
      ["t:luks-ayarli-askilik-frenli-tekerlekli--e7-2b6.png", "Tekerlekli Askılıklar", "/tekerlekli-esek-askiliklar", ""],
      ["v:vtr002", "Özel Standlar", "/ozel-standlar", ""],
      ["t:5-katli-celik-raf-sistemi-arsiv-ve-dep-f-f7e9.jpg", "Çelik Raflar", "/celik-raf-sistemleri", ""],
      ["v:vtr018", "Özel Raf Sistemleri", "/ozel-raf-sistemleri", ""],
      ["t:konik-baston-duz-krom-konik-dikmeye-ge-bec3b-.jpg", "Metal Raf Aksesuarları", "/metal-raf-aksesuarlari", ""],
      ["t:3lu-set-pleksi-cok-amacli-organizer-du-66-3f5.png", "Plastik Raf Aksesuarları", "/plastik-raf-aksesuarlari", ""],
      ["t:terzi-mankeni-sungerli-prova-mankeni-s-ff-4b9.jpg", "Terzi Mankenleri", "/terzi-mankenleri", ""],
      ["v:vtr014", "Plastik Mankenler", "/plastik-mankenler", ""]
    ];
    var galeri = [
      ["vtr011", "Oval butik askılık ve aynalı duvar"], ["vtr001", "Tel raflı çift taraflı askılık"],
      ["vtr016", "Lazer kesim dekoratif raf"], ["vtr023", "Askılı ve çekmeceli mağaza dolabı"],
      ["vtr005", "Daire formlu vitrin standı"], ["vtr012", "Aynalı butik raf sistemi"],
      ["vtr025", "Kasa ve karşılama bankosu"], ["vtr017", "Ayakkabı ve çanta teşhir"],
      ["vtr004", "Podyumlu T-bar askılık"], ["vtr024", "Aksesuar ve bijuteri standı"]
    ];
    function bolum(sinif, ic) { var s = document.createElement("section"); s.className = "ar-ana-b " + sinif; s.innerHTML = '<div class="ar-ana-ic">' + ic + "</div>"; return s; }

    function waLink(konu) { return "https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent("Merhaba, " + konu + " için bilgi ve fiyat teklifi almak istiyorum."); }
    function dugme(sinif, ad, link, konu) {
      return link ? '<a class="' + sinif + '" href="' + link + '">' + ad + "</a>" :
        '<a class="' + sinif + '" target="_blank" rel="noopener" href="' + waLink(konu) + '">' + ad + "</a>";
    }
    var sl = bolum("ar-sl-b", '<h1 class="ar-gizli">Raf Sistemleri ve Mağaza Ekipmanları</h1><div class="ar-sl" role="region" aria-roledescription="carousel" aria-label="Raf sistemleri"><div class="ar-sl-yol">' +
      slaytlar.map(function (x, i) {
        return '<div class="ar-sl-s"><div class="ar-sl-yazi"><small>' + x.u + "</small><h2>" + x.b + "</h2><p>" + x.y + '</p><div class="ar-sl-d">' +
          dugme("ar-b1", x.d, x.l, x.b) + (x.d2 ? dugme("ar-b2", x.d2, x.l2, x.b) : "") + '</div></div><div class="ar-sl-gor"><img ' + (i ? 'loading="lazy" ' : "") + 'decoding="async" width="1500" height="960" alt="' + x.b + '" src="' + KAYNAK + "anasayfa-gorseller/" + x.g + '"></div></div>';
      }).join("") + '</div><div class="ar-sl-kont"><div class="ar-sl-nok">' +
      slaytlar.map(function (x, i) { return '<button type="button" class="ar-sl-n' + (i ? "" : " ar-ak") + '" aria-label="' + (i + 1) + '. slayt"></button>'; }).join("") +
      '</div><button type="button" class="ar-sl-o ar-sl-geri" aria-label="Önceki">&#8249;</button><button type="button" class="ar-sl-o ar-sl-ileri" aria-label="Sonraki">&#8250;</button></div></div>');

    var vit = bolum("ar-vit", '<div class="ar-bento">' + vitrin.map(function (x) {
      return '<a class="ar-bk ' + x[5] + '" href="' + x[4] + '">' + resim(x[0], 700, x[2]) +
        '<div class="ar-yazi"><small>' + x[1] + "</small><b>" + x[2] + '</b><span class="ar-acik">' + x[3] + '</span><i class="ar-git">İncele ' + OK + "</i></div></a>";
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

    var instaAdres = "https://www.instagram.com/" + AYAR.instagram + "/";
    var insta = bolum("ar-insta",
      '<div class="ar-bas"><div><h2>Kurduğumuz mağazalar</h2><p>Tamamladığımız projelerin fotoğraf ve videoları Instagram hesabımızda.</p></div>' +
      '<a class="ar-tumu" target="_blank" rel="noopener" href="' + instaAdres + '">@' + AYAR.instagram + " " + OK + "</a></div>" +
      (INSTA_GONDERILER.length ?
        '<div class="ar-ig-ser">' + INSTA_GONDERILER.map(function (u, i) {
          return '<div class="ar-ig-k"><iframe loading="lazy" title="Instagram gönderisi ' + (i + 1) + '" src="' + u + 'embed/" scrolling="no" allowtransparency="true" allowfullscreen="true" frameborder="0"></iframe></div>';
        }).join("") + "</div>" :
        '<a class="ar-ig-kart" target="_blank" rel="noopener" href="' + instaAdres + '"><span class="ar-ig-logo">' + IG_SVG + "</span><span><b>@" + AYAR.instagram + "</b>Mağaza kurulumlarımızı ve yeni projelerimizi izleyin</span><i>Takip et</i></a>"));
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
    return { sl: sl, vit: vit, ks: ks, gal: gal, insta: insta, alt: alt, baslik: baslik };
  }

  function sliderKur(kok) {
    var yol = kok.querySelector(".ar-sl-yol"), n = yol.children.length, nok = kok.querySelectorAll(".ar-sl-n");
    var idx = 0, zaman = null, durdu = false;
    function isaretle(i) { for (var k = 0; k < nok.length; k++) nok[k].classList.toggle("ar-ak", k === i); }
    function git(i) { i = (i + n) % n; yol.scrollTo({ left: i * yol.clientWidth, behavior: "smooth" }); }
    yol.addEventListener("scroll", function () {
      var i = Math.round(yol.scrollLeft / Math.max(1, yol.clientWidth));
      if (i !== idx) { idx = i; isaretle(i); }
    }, { passive: true });
    nok.forEach(function (b, i) { b.addEventListener("click", function () { dur(); git(i); }); });
    kok.querySelector(".ar-sl-geri").addEventListener("click", function () { dur(); git(idx - 1); });
    kok.querySelector(".ar-sl-ileri").addEventListener("click", function () { dur(); git(idx + 1); });
    function baslat() { if (zaman || durdu) return; zaman = setInterval(function () { if (document.visibilityState !== "hidden") git(idx + 1); }, 6500); }
    function dur() { clearInterval(zaman); zaman = null; }
    var azalt = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    kok.addEventListener("mouseenter", dur);
    kok.addEventListener("mouseleave", function () { if (!azalt) baslat(); });
    kok.addEventListener("touchstart", function () { durdu = true; dur(); }, { passive: true });
    kok.addEventListener("focusin", dur);
    window.addEventListener("resize", function () { yol.scrollLeft = idx * yol.clientWidth; });
    if (!azalt) baslat();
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
    kap.insertBefore(B.sl, B.vit);
    sliderKur(B.sl);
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
    // Instagram bölümü tüm ürünlerden önce
    var u11 = document.getElementById("urunblok_11");
    if (u11 && u11.previousSibling) u11.parentNode.insertBefore(B.insta, u11.previousSibling); else kap.insertBefore(B.insta, B.alt.parentNode ? B.alt : null);
    kap.appendChild(B.alt);
    // ürün kaydırıcılarında otomatik kaymayı durdur (müşteri kendi kaydırsın)
    function durdur() {
      try { if (window.jQuery) window.jQuery("#mainHolder_divDesign .owl-carousel").trigger("stop.owl.autoplay"); } catch (e) {}
    }
    durdur(); setTimeout(durdur, 1500); setTimeout(durdur, 4000);
  }
  /* ---------- Tüm sayfalarda: telefon/Instagram yüzen düğmeleri, anlaşılır mobil menü, alt bilgi sosyal bağlantıları ----------
     ANA.acik = false iken yalnızca önizlemede (?yeni-anasayfa=1) çalışır. */
  var EK_CSS = [
    ".ar-yuzen{position:fixed;z-index:99998;display:flex;flex-direction:column;align-items:center;gap:12px}",
    ".ar-yuzen a{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff!important;box-shadow:0 6px 18px rgba(0,0,0,.25);transition:transform .2s;text-decoration:none!important}",
    ".ar-yuzen a:hover{transform:scale(1.08)}",
    ".ar-yuzen a svg{width:26px;height:26px}",
    ".ar-yuzen .ar-y-tel{background:#1f6feb}",
    ".ar-yuzen .ar-y-ig{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285aeb 90%)}",
    /* mobil menü düğmesi: simgenin altına "MENÜ" yazısı */
    "@media (max-width:991px){.mobile-menu-item .newMenuBtnClick a{display:inline-flex!important;flex-direction:column;align-items:center;line-height:1}",
    ".mobile-menu-item .newMenuBtnClick a:after{content:'MENÜ';display:block;font-size:10px;font-weight:800;letter-spacing:.04em;margin-top:3px;color:#1c1f23;font-family:inherit}}",
    /* kendi kategori çekmecemiz */
    ".ar-cek-ort{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483000;opacity:0;pointer-events:none;transition:opacity .2s}",
    ".ar-cek{position:fixed;top:0;left:0;bottom:0;width:min(88vw,380px);background:#fff;z-index:2147483001;transform:translateX(-102%);transition:transform .25s;display:flex;flex-direction:column;font-family:inherit;color:#1c1f23;box-sizing:border-box}",
    ".ar-cek *{box-sizing:border-box}",
    "body.ar-cek-acik .ar-cek{transform:none}body.ar-cek-acik .ar-cek-ort{opacity:1;pointer-events:auto}body.ar-cek-acik{overflow:hidden}",
    ".ar-cek-bas{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #eee}",
    ".ar-cek-bas b{font-size:19px;font-weight:800}",
    ".ar-cek-kapat{width:40px;height:40px;border:0;background:#f3f1ee;border-radius:50%;font-size:22px;line-height:1;cursor:pointer;color:#1c1f23}",
    ".ar-cek-ic{flex:1;overflow-y:auto;padding:6px 0 16px}",
    ".ar-cek-grup{border-bottom:1px solid #f0ede9}",
    ".ar-cek-ana{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:15px 18px;background:none;border:0;font:inherit;font-size:15px;font-weight:800;color:#1c1f23;text-align:left;cursor:pointer;text-decoration:none!important}",
    ".ar-cek-ana em{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%;background:#f3efe9;color:#e2701f;display:inline-flex;align-items:center;justify-content:center}",
    ".ar-cek-ana em:after{content:'';width:9px;height:9px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .2s}",
    ".ar-cek-grup.ar-acik .ar-cek-ana em:after{transform:rotate(-135deg) translateY(-2px)}",
    ".ar-cek-alt{display:none;padding:0 18px 14px}",
    ".ar-cek-grup.ar-acik .ar-cek-alt{display:block}",
    ".ar-cek-alt a{display:block;padding:11px 14px;margin-top:6px;border-radius:10px;background:#f6f3ef;color:#1c1f23!important;font-size:14.5px;font-weight:600;text-decoration:none!important}",
    ".ar-cek-alt a.ar-tumu-k{background:none;border:1.5px solid #e2701f;color:#e2701f!important;font-weight:800}",
    ".ar-cek-alts{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:14px 18px;border-top:1px solid #eee}",
    ".ar-cek-alts a{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:12px;color:#fff!important;font-size:12px;font-weight:800;text-decoration:none!important}",
    ".ar-cek-alts a svg{width:22px;height:22px}"
  ].join("");
  var WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
  var ekKuruldu = false;
  function ekler() {
    if (ekKuruldu || !onizleme() || !document.body) return;
    ekKuruldu = true;
    var s = document.createElement("style");
    s.textContent = EK_CSS;
    document.head.appendChild(s);
    var ig = "https://www.instagram.com/" + AYAR.instagram + "/";

    // 1) yüzen düğmeler: WhatsApp düğmesinin hemen üstüne
    var y = document.createElement("div");
    y.className = "ar-yuzen";
    y.innerHTML = '<a class="ar-y-ig" target="_blank" rel="noopener" href="' + ig + '" aria-label="Instagram">' + IG_SVG + "</a>" +
      '<a class="ar-y-tel" href="tel:' + AYAR.aramaLink + '" aria-label="Telefonla arayın: ' + AYAR.arama + '">' + TEL_SVG + "</a>";
    document.body.appendChild(y);
    function yerlestir() {
      var w = document.querySelector(".acr-wa-ikon") || document.querySelector(".acr-wa");
      var r = w && w.getBoundingClientRect();
      if (r && r.width) {
        y.style.right = Math.max(4, Math.round(window.innerWidth - r.right + (r.width - 52) / 2)) + "px";
        y.style.bottom = Math.round(window.innerHeight - r.top + 12) + "px";
      } else { y.style.right = "16px"; y.style.bottom = "100px"; }
    }
    yerlestir(); setTimeout(yerlestir, 800); setTimeout(yerlestir, 2500);
    window.addEventListener("resize", yerlestir);

    // 2) alt bilgideki sosyal medya bağlantıları (Ticimax örnek adreslerine gidiyordu)
    document.querySelectorAll(".socialMedia a, a.icon-box").forEach(function (a) {
      var h = (a.getAttribute("href") || "").toLowerCase();
      if (h.indexOf("ticimax.com") < 0) return;
      if ((a.getAttribute("title") || "").toLowerCase() === "instagram") { a.href = ig; a.target = "_blank"; a.rel = "noopener"; }
      else { var li = a.closest("li") || a; li.style.display = "none"; }
    });

    // 3) mobil menü: alt kategoriler tek dokunuşla açılan, açıkça yazılı bir çekmece
    var ul = document.querySelector(".newHeaderNavUl");
    if (!ul) return;
    var gruplar = [];
    ul.querySelectorAll(":scope > li.nav-item").forEach(function (li) {
      var a = li.querySelector(":scope > a");
      if (!a) return;
      var alt = [];
      li.querySelectorAll(":scope > .dropDown-wrap > li > a").forEach(function (b) { alt.push([b.textContent.replace(/\s+/g, " ").trim(), b.getAttribute("href")]); });
      gruplar.push([a.textContent.replace(/\s+/g, " ").trim(), a.getAttribute("href"), alt]);
    });
    if (!gruplar.length) return;
    function bas(m) { return m.toLocaleUpperCase("tr-TR"); }
    var ort = document.createElement("div"); ort.className = "ar-cek-ort";
    var cek = document.createElement("nav"); cek.className = "ar-cek"; cek.setAttribute("aria-label", "Kategoriler");
    var wa = "https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent("Merhaba, acarraf.com üzerinden yazıyorum.");
    cek.innerHTML = '<div class="ar-cek-bas"><b>Kategoriler</b><button type="button" class="ar-cek-kapat" aria-label="Kapat">×</button></div>' +
      '<div class="ar-cek-ic">' + gruplar.map(function (g) {
        if (!g[2].length) return '<div class="ar-cek-grup"><a class="ar-cek-ana" href="' + g[1] + '">' + bas(g[0]) + "</a></div>";
        return '<div class="ar-cek-grup"><button type="button" class="ar-cek-ana">' + bas(g[0]) + "<em></em></button>" +
          '<div class="ar-cek-alt">' + g[2].map(function (x) { return '<a href="' + x[1] + '">' + x[0] + "</a>"; }).join("") +
          '<a class="ar-tumu-k" href="' + g[1] + '">Tüm ' + g[0].toLocaleLowerCase("tr-TR") + " ürünleri</a></div></div>";
      }).join("") + "</div>" +
      '<div class="ar-cek-alts"><a style="background:#1f6feb" href="tel:' + AYAR.aramaLink + '">' + TEL_SVG + "Ara</a>" +
      '<a style="background:#25d366" target="_blank" rel="noopener" href="' + wa + '">' + WA_SVG + "WhatsApp</a>" +
      '<a style="background:#d6249f" target="_blank" rel="noopener" href="' + ig + '">' + IG_SVG + "Instagram</a></div>";
    document.body.appendChild(ort); document.body.appendChild(cek);
    function kapat() { document.body.classList.remove("ar-cek-acik"); }
    ort.addEventListener("click", kapat);
    cek.querySelector(".ar-cek-kapat").addEventListener("click", kapat);
    cek.addEventListener("click", function (e) {
      var b = e.target.closest("button.ar-cek-ana");
      if (b) b.parentNode.classList.toggle("ar-acik");
    });
    // telefondaki üç çizgi düğmesi Ticimax menüsü yerine bu çekmeceyi açar
    document.addEventListener("click", function (e) {
      if (window.innerWidth > 991) return;
      var d = e.target.closest && e.target.closest(".mobile-menu-item .newMenuBtnClick, .mobile-menu-item .newMenuBtnClick a");
      if (!d) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      document.body.classList.add("ar-cek-acik");
    }, true);
  }
  function calis() { try { urunSayfasi(); kartlar(); } catch (e) {} try { anaSayfa(); } catch (e) {} try { ekler(); } catch (e) {} }
  var zaman;
  function baslat() {
    calis();
    // Ticimax ürün listelerini ve sliderları sonradan doldurur: değişiklikleri izleyip tekrar bak
    new MutationObserver(function () { clearTimeout(zaman); zaman = setTimeout(calis, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat); else baslat();
})();
