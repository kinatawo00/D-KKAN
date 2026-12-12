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

  /* ---------- Yeni ana sayfa ----------
     Eski slider ve bannerlar gizlenir; yerine ihtiyaca göre yönlendiren, hesaplayıcıyı öne çıkaran bölümler gelir.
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
  var IKON = {
    depo: '<path d="M4 4v16M20 4v16M4 8h16M4 13h16M4 18h16"/><path d="M7 6h3v2H7zM12 10.5h4V13h-4zM7 15.5h5V18H7z"/>',
    rack: '<path d="M3 21V5M21 21V5M3 9h18M3 15h18"/><path d="M5 6h5v3H5zM12 6h7v3h-7zM5 12h8v3H5zM15 12h4v3h-4zM6 18h6v3H6z"/>',
    market: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M4 13h16M4 17h16M9 20v-3"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/>',
    magaza: '<path d="M4 6h16M7 6v14M17 6v14"/><path d="M9.5 6l-1 3.5h2zM13.5 6l-1 4h2z"/><path d="M5 20h4M15 20h4"/>',
    kanca: '<path d="M12 3v9a3 3 0 11-3 3"/><path d="M8 3h8"/>',
    stand: '<path d="M12 3v15M6 21h12M8 7h8M8 12h8"/>',
    manken: '<path d="M12 3a2 2 0 110 4 2 2 0 010-4zM8 9h8l-1 7H9z"/><path d="M12 16v5M9 21h6"/>',
    raf: '<path d="M4 3v18M20 3v18M4 7h16M4 12h16M4 17h16"/>',
    teker: '<path d="M5 4h14M8 4v12M16 4v12M5 16h14"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    olcu: '<path d="M3 17l14-14 4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    kup: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    belge: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
    wa: '<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.2-4.2A8.5 8.5 0 1120.5 12z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a4 4 0 01-2.4-2.4l1-1-1-2z"/>',
    tel: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2"/>',
    ok: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function ikon(ad) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IKON[ad] + "</svg>"; }
  var ANA_CSS = [
    "body.ar-ana #sliderblok_0,body.ar-ana [id^=sliderblok_],body.ar-ana [id^=resimblok_],body.ar-ana [id^=multiblok_],body.ar-ana [id^=boshtml_],body.ar-ana #urunblok_10,body.ar-ana [id^=urunblok_] .JKatAdi{display:none!important}",
    ".ar-ana-b{--t:#e2701f;--tk:#c85d12;--k:#1f2328;--g:#5b6168;--c:#e6e1db;--z:#faf7f3;font-family:inherit;color:var(--k);box-sizing:border-box}",
    ".ar-ana-b *{box-sizing:border-box}",
    ".ar-ana-b a{text-decoration:none;color:inherit}",
    ".ar-ana-ic{max-width:1280px;margin:0 auto;padding:0 16px}",
    ".ar-ana-b h2{font-size:clamp(22px,2.6vw,30px);line-height:1.2;margin:0 0 6px;font-weight:800;letter-spacing:-.01em}",
    ".ar-ana-b .ar-alt{color:var(--g);font-size:15px;margin:0 0 20px;line-height:1.5}",
    ".ar-bas{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}",
    ".ar-bas .ar-alt{margin:0}",
    ".ar-tumu{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--t)!important;font-size:15px;white-space:nowrap}",
    ".ar-tumu svg,.ar-btn svg,.ar-ihtiyac svg.ar-y{width:18px;height:18px}",
    ".ar-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:12px 22px;border-radius:10px;font-weight:800;font-size:16px;border:2px solid transparent;transition:transform .15s,background .15s}",
    ".ar-btn:hover{transform:translateY(-1px)}",
    ".ar-btn.ar-ana-tur{background:var(--t);color:#fff!important}.ar-btn.ar-ana-tur:hover{background:var(--tk)}",
    ".ar-btn.ar-cizgi{border-color:var(--k);color:var(--k)!important;background:#fff}",
    ".ar-btn.ar-yesil{background:#1faa53;color:#fff!important}",
    /* kahraman alan */
    ".ar-kah{background:linear-gradient(180deg,var(--z),#fff);padding:36px 0 28px;border-bottom:1px solid var(--c)}",
    ".ar-kah .ar-ana-ic{display:grid;grid-template-columns:1.05fr 1fr;gap:40px;align-items:center}",
    ".ar-kah .ar-ust{display:inline-block;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--t);margin-bottom:12px}",
    ".ar-kah h1{font-size:clamp(30px,4.2vw,50px);line-height:1.08;margin:0 0 16px;font-weight:900;letter-spacing:-.02em}",
    ".ar-kah h1 em{font-style:normal;color:var(--t)}",
    ".ar-kah p.ar-giris{font-size:17px;line-height:1.55;color:var(--g);margin:0 0 22px;max-width:540px}",
    ".ar-kah .ar-dugmeler{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px}",
    ".ar-guven{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0;padding:0;list-style:none;font-size:14px;font-weight:600;color:var(--k)}",
    ".ar-guven li:before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--t);margin-right:8px;vertical-align:1px}",
    ".ar-secici{background:#fff;border:1px solid var(--c);border-radius:18px;padding:22px;box-shadow:0 18px 40px -24px rgba(31,35,40,.35)}",
    ".ar-secici b.ar-sb{display:block;font-size:18px;font-weight:800;margin-bottom:4px}",
    ".ar-secici span.ar-ss{display:block;font-size:14px;color:var(--g);margin-bottom:16px}",
    ".ar-ihtiyaclar{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".ar-ihtiyac{position:relative;display:flex;flex-direction:column;gap:6px;padding:16px;border:1.5px solid var(--c);border-radius:14px;background:#fff;transition:border-color .15s,box-shadow .15s,transform .15s;min-height:132px}",
    ".ar-ihtiyac:hover{border-color:var(--t);box-shadow:0 10px 24px -16px rgba(226,112,31,.7);transform:translateY(-2px)}",
    ".ar-ihtiyac .ar-i{width:42px;height:42px;border-radius:10px;background:#fff1e6;color:var(--t);display:flex;align-items:center;justify-content:center}",
    ".ar-ihtiyac .ar-i svg{width:26px;height:26px}",
    ".ar-ihtiyac b{font-size:16px;font-weight:800;line-height:1.2}",
    ".ar-ihtiyac small{font-size:13px;color:var(--g);line-height:1.35}",
    ".ar-ihtiyac svg.ar-y{position:absolute;top:16px;right:14px;color:var(--t);opacity:.0;transition:opacity .15s}",
    ".ar-ihtiyac:hover svg.ar-y{opacity:1}",
    ".ar-secici .ar-not{display:block;margin-top:14px;font-size:13px;color:var(--g)}",
    ".ar-secici .ar-not a{color:var(--t);font-weight:700}",
    /* kategoriler */
    ".ar-kat{padding:34px 0 10px}",
    ".ar-katlar{display:grid;grid-template-columns:repeat(8,1fr);gap:10px}",
    ".ar-katk{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:16px 8px;border-radius:14px;background:var(--z);border:1px solid transparent;font-weight:700;font-size:14px;line-height:1.25;transition:border-color .15s,background .15s}",
    ".ar-katk:hover{border-color:var(--t);background:#fff}",
    ".ar-katk span.ar-i{width:52px;height:52px;border-radius:50%;background:#fff;color:var(--k);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.06)}",
    ".ar-katk span.ar-i svg{width:28px;height:28px}",
    /* ürün blok başlıkları */
    ".ar-blokbas{padding:30px 0 4px}",
    /* nasıl çalışır */
    ".ar-adim{background:var(--k);color:#fff;padding:44px 0;margin:30px 0 10px}",
    ".ar-adim h2{color:#fff}.ar-adim .ar-alt{color:#c4c9cf}",
    ".ar-adimlar{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:8px 0 26px;counter-reset:a}",
    ".ar-adimk{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:20px;position:relative}",
    ".ar-adimk:before{counter-increment:a;content:counter(a);position:absolute;top:16px;right:18px;font-size:40px;font-weight:900;color:rgba(255,255,255,.12);line-height:1}",
    ".ar-adimk .ar-i{width:46px;height:46px;border-radius:12px;background:var(--t);display:flex;align-items:center;justify-content:center;margin-bottom:12px}",
    ".ar-adimk .ar-i svg{width:26px;height:26px}",
    ".ar-adimk b{display:block;font-size:17px;margin-bottom:4px}",
    ".ar-adimk p{margin:0;color:#c4c9cf;font-size:14px;line-height:1.5}",
    /* özel üretim galerisi */
    ".ar-gal{padding:40px 0 10px}",
    ".ar-seritler{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 48px)/5);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;scrollbar-width:thin}",
    ".ar-gk{scroll-snap-align:start;position:relative;border-radius:14px;overflow:hidden;background:var(--z);aspect-ratio:2/3;display:block}",
    ".ar-gk img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}",
    ".ar-gk:hover img{transform:scale(1.04)}",
    ".ar-gk span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;font-weight:700;font-size:14px;line-height:1.3}",
    ".ar-gal .ar-dugmeler{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}",
    /* son çağrı */
    ".ar-son{padding:34px 0 40px}",
    ".ar-son .ar-kutu{display:grid;grid-template-columns:1.4fr 1fr;gap:24px;align-items:center;background:#fff1e6;border:1px solid #f3cfb1;border-radius:20px;padding:28px}",
    ".ar-son .ar-kutu p{margin:0;color:var(--g);font-size:15px;line-height:1.5}",
    ".ar-son .ar-dugmeler{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}",
    ".ar-ozellik{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:16px}",
    ".ar-ozellik div{background:var(--z);border-radius:14px;padding:16px;font-size:14px;color:var(--g);line-height:1.4}",
    ".ar-ozellik b{display:block;color:var(--k);font-size:15px;margin-bottom:2px}",
    /* tablet / telefon */
    "@media (max-width:1100px){.ar-katlar{grid-template-columns:repeat(4,1fr)}.ar-seritler{grid-auto-columns:calc((100% - 24px)/3)}}",
    "@media (max-width:860px){.ar-kah .ar-ana-ic{grid-template-columns:1fr;gap:24px}.ar-adimlar{grid-template-columns:1fr}.ar-son .ar-kutu{grid-template-columns:1fr}.ar-son .ar-dugmeler{justify-content:flex-start}.ar-ozellik{grid-template-columns:1fr 1fr}}",
    "@media (max-width:560px){.ar-kah{padding:22px 0 20px}.ar-kah p.ar-giris{font-size:16px}.ar-kah .ar-dugmeler .ar-btn{flex:1 1 100%}",
    ".ar-secici{padding:16px;border-radius:16px}.ar-ihtiyac{padding:12px;min-height:118px}.ar-ihtiyac b{font-size:15px}",
    ".ar-katlar{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:104px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px 6px}",
    ".ar-katk{scroll-snap-align:start;font-size:13px;padding:12px 6px}",
    ".ar-seritler{grid-auto-columns:62%;margin:0 -16px;padding:0 16px 10px}.ar-son .ar-kutu{padding:20px}.ar-son .ar-dugmeler .ar-btn{flex:1 1 100%}}"
  ].join("");

  function anaBolumler() {
    var wa = "https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent("Merhaba, raf sistemleri için teklif almak istiyorum.");
    var ihtiyac = [
      ["depo", "Depo ve arşiv", "Cıvatasız çelik raf, ölçüye göre", "/raf-hesaplama#celik-raf"],
      ["rack", "Ağır yük deposu", "Hafif rack, paletsiz istif", "/raf-hesaplama#hafif-rack"],
      ["market", "Market ve bakkal", "Duvar ve orta gondol raf", "/raf-hesaplama#market-rafi"],
      ["magaza", "Mağaza ve butik", "Askılık, stand ve duvar sistemi", "/raf-hesaplama#magaza-sistemleri"]
    ];
    var kat = [
      ["raf", "Çelik Raf Sistemleri", "/celik-raf-sistemleri"],
      ["depo", "Özel Raf Sistemleri", "/ozel-raf-sistemleri"],
      ["teker", "Tekerlekli Askılıklar", "/tekerlekli-esek-askiliklar"],
      ["stand", "Özel Standlar", "/ozel-standlar"],
      ["kanca", "Metal Raf Aksesuarları", "/metal-raf-aksesuarlari"],
      ["kanca", "Plastik Raf Aksesuarları", "/plastik-raf-aksesuarlari"],
      ["manken", "Terzi Mankenleri", "/terzi-mankenleri"],
      ["manken", "Plastik Mankenler", "/plastik-mankenler"]
    ];
    var galeri = [
      ["vtr011", "Oval butik askılık ve aynalı duvar"], ["vtr001", "Tel raflı çift taraflı askılık"],
      ["vtr016", "Lazer kesim dekoratif raf"], ["vtr023", "Askılı ve çekmeceli mağaza dolabı"],
      ["vtr005", "Daire formlu vitrin standı"], ["vtr012", "Aynalı butik raf sistemi"],
      ["vtr025", "Kasa ve karşılama bankosu"], ["vtr017", "Ayakkabı ve çanta teşhir"],
      ["vtr004", "Podyumlu T-bar askılık"], ["vtr024", "Aksesuar ve bijuteri standı"]
    ];
    function bolum(sinif, ic) { var s = document.createElement("section"); s.className = "ar-ana-b " + sinif; s.innerHTML = '<div class="ar-ana-ic">' + ic + "</div>"; return s; }

    var kah = bolum("ar-kah",
      '<div><span class="ar-ust">Üreticiden raf sistemleri</span>' +
      "<h1>Ölçünüzü girin, rafınızı <em>dakikalar içinde</em> planlayın</h1>" +
      '<p class="ar-giris">Depo, arşiv, market ve mağazanız için ölçüye göre raf hesaplayın. 3D olarak görün, fiyatı anında öğrenin, PDF teklifinizi indirin.</p>' +
      '<div class="ar-dugmeler"><a class="ar-btn ar-ana-tur" href="/raf-hesaplama">Ücretsiz raf hesapla ' + ikon("ok") + "</a>" +
      '<a class="ar-btn ar-cizgi" target="_blank" rel="noopener" href="' + wa + '">' + ikon("wa") + " WhatsApp ile sor</a></div>" +
      '<ul class="ar-guven"><li>Üreticiden doğrudan</li><li>Ölçüye özel üretim</li><li>Türkiye geneli gönderim</li></ul></div>' +
      '<div class="ar-secici"><b class="ar-sb">Rafı nerede kullanacaksınız?</b><span class="ar-ss">Seçin, size uygun hesaplayıcı açılsın.</span><div class="ar-ihtiyaclar">' +
      ihtiyac.map(function (x) { return '<a class="ar-ihtiyac" href="' + x[3] + '"><span class="ar-i">' + ikon(x[0]) + "</span><b>" + x[1] + "</b><small>" + x[2] + '</small><svg class="ar-y" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IKON.ok + "</svg></a>"; }).join("") +
      '</div><span class="ar-not">Hazır ürün mü arıyorsunuz? <a href="#ar-kategoriler">Kategorilere göz atın</a></span></div>');

    var katB = bolum("ar-kat",
      '<div class="ar-bas" id="ar-kategoriler"><div><h2>Kategoriler</h2><p class="ar-alt">Aradığınız ürüne tek dokunuşla ulaşın.</p></div></div><div class="ar-katlar">' +
      kat.map(function (x) { return '<a class="ar-katk" href="' + x[2] + '"><span class="ar-i">' + ikon(x[0]) + "</span>" + x[1] + "</a>"; }).join("") + "</div>");

    var adim = bolum("ar-adim",
      "<h2>Rafınız üç adımda hazır</h2><p class=\"ar-alt\">Keşif beklemeden, telefon trafiği olmadan: kendi ölçünüzle planlayın.</p>" +
      '<div class="ar-adimlar">' +
      '<div class="ar-adimk"><span class="ar-i">' + ikon("olcu") + "</span><b>Alanı ölçün</b><p>Duvar uzunluğu, tavan yüksekliği; varsa kapı, kolon ve girintileri girin.</p></div>" +
      '<div class="ar-adimk"><span class="ar-i">' + ikon("kup") + "</span><b>3D görün, fiyatı öğrenin</b><p>Raf sayısı, kat aralığı ve yerleşim otomatik hesaplanır; sonucu 3D inceleyin.</p></div>" +
      '<div class="ar-adimk"><span class="ar-i">' + ikon("belge") + "</span><b>Teklifi alın, sipariş verin</b><p>PDF teklifinizi indirin ya da WhatsApp ile gönderin; üretip adresinize ulaştıralım.</p></div>" +
      '</div><a class="ar-btn ar-ana-tur" href="/raf-hesaplama">Hemen hesaplamaya başla ' + ikon("ok") + "</a>");

    var gal = bolum("ar-gal",
      '<div class="ar-bas"><div><h2>Mağazanıza özel üretiyoruz</h2><p class="ar-alt">Ölçü, renk ve kaplama sizden; tasarım ve üretim bizden. Ürettiğimiz projelerden bazıları:</p></div>' +
      '<a class="ar-tumu" href="/seckin-urunler">Tüm projeler ' + ikon("ok") + "</a></div>" +
      '<div class="ar-seritler">' + galeri.map(function (x) {
        return '<a class="ar-gk" href="/seckin-urunler"><img loading="lazy" decoding="async" width="440" height="660" alt="' + x[1] + '" src="' + KAYNAK + "vitrin-gorseller/kucuk/" + x[0] + '-1.jpg"><span>' + x[1] + "</span></a>";
      }).join("") + "</div>" +
      '<div class="ar-dugmeler"><a class="ar-btn ar-yesil" target="_blank" rel="noopener" href="https://wa.me/' + AYAR.whatsapp + "?text=" + encodeURIComponent("Merhaba, mağazam için özel üretim raf / stand projesi hakkında bilgi almak istiyorum.") + '">' + ikon("wa") + " Projenizi anlatın, teklif hazırlayalım</a></div>");

    var son = bolum("ar-son",
      '<div class="ar-kutu"><div><h2>Toptan ve proje siparişlerinde yanınızdayız</h2><p>Depo, zincir mağaza ya da yeni açılış... İhtiyacınızı yazın, ölçünüze uygun çözümü ve fiyatı hızlıca iletelim.</p></div>' +
      '<div class="ar-dugmeler"><a class="ar-btn ar-yesil" target="_blank" rel="noopener" href="' + wa + '">' + ikon("wa") + " WhatsApp</a>" +
      '<a class="ar-btn ar-cizgi" href="tel:' + AYAR.telefonLink + '">' + ikon("tel") + " " + AYAR.telefon + "</a></div></div>" +
      '<div class="ar-ozellik"><div><b>Üreticiden doğrudan</b>Aracısız, üretici fiyatı</div><div><b>Ölçüye özel</b>Alanınıza göre üretim</div>' +
      '<div><b>Güvenli ödeme</b>Kredi kartı ve havale</div><div><b>Hızlı destek</b>WhatsApp ve telefonla</div></div>');

    function baslik(baslikMetni, alt, link) {
      return bolum("ar-blokbas", '<div class="ar-bas" style="margin:0"><div><h2>' + baslikMetni + '</h2><p class="ar-alt">' + alt + "</p></div>" +
        (link ? '<a class="ar-tumu" href="' + link + '">Tümünü gör ' + ikon("ok") + "</a>" : "") + "</div>");
    }
    return { kah: kah, kat: katB, adim: adim, gal: gal, son: son, baslik: baslik };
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
    function once(yeni, hedefId) {
      var h = hedefId && document.getElementById(hedefId);
      if (h && h.parentNode) h.parentNode.insertBefore(yeni, h); else kap.appendChild(yeni);
    }
    kap.insertBefore(B.kat, kap.firstChild);
    kap.insertBefore(B.kah, B.kat);
    var bloklar = [
      ["urunblok_2", "Çok satanlar", "Müşterilerimizin en çok tercih ettiği ürünler.", ""],
      ["urunblok_3", "Kancalar ve askı aparatları", "Tel pano, kanallı pano ve delikli pano için kancalar.", "/metal-raf-aksesuarlari"],
      ["urunblok_4", "Bastonlar", "Konik dikme, 10x30 profil ve duvar tipi bastonlar.", "/metal-raf-aksesuarlari"],
      ["urunblok_11", "Tüm ürünler", "Raf, askılık, manken ve aksesuarlar.", ""]
    ];
    bloklar.forEach(function (b) { if (document.getElementById(b[0])) once(B.baslik(b[1], b[2], b[3]), b[0]); });
    // hesaplayıcı tanıtımı çok satanlardan sonra, özel üretim galerisi tüm ürünlerden önce
    var u3 = document.getElementById("urunblok_3");
    if (u3) u3.parentNode.insertBefore(B.adim, u3.previousSibling); else kap.appendChild(B.adim);
    var u11 = document.getElementById("urunblok_11");
    if (u11) u11.parentNode.insertBefore(B.gal, u11.previousSibling); else kap.appendChild(B.gal);
    kap.appendChild(B.son);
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
