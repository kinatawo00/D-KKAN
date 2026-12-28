/* Acar Raf site geneli eklentiler (tüm sayfalarda çalışır; birlestir.py ile site-geneli.js olarak yayınlanır).
   Vitrin ürünleri (stok kodu VTR ile başlayan ya da fiyatı 0 olan ürünler) satışa kapalıdır:
   fiyat, adet ve sepete ekle düğmeleri gizlenir; yerine "Teklif alın" kutusu (WhatsApp + telefon) gösterilir. */
(function () {
  if (window.AcarRafSiteGeneli) return;
  window.AcarRafSiteGeneli = 1;
  // görsellerin adresi için bu dosyanın yüklendiği jsDelivr sürümü
  var BU_ADRES = (document.currentScript && document.currentScript.src) || "";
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
    // ---- sağdan açılan sepet paneli (#globalLiteCart): sade, tek toplam, sabit alt kısım
    "#globalLiteCart{background:rgba(0,0,0,.45)!important}",
    "html body #globalLiteCart.ticimaxModal .modal-content{position:fixed!important;width:min(420px,100vw)!important;max-width:100vw!important;left:auto!important;right:0!important;top:0!important;bottom:0!important;height:100%!important;margin:0!important;padding:0!important;border-radius:0!important}",
    "#globalLiteCart .modal-content>.modal-close{display:none!important}",
    "#globalLiteCart .modal-content-html,#globalLiteCart #divCartMiniContent{height:100%}",
    "#globalLiteCart .miniCartRigth{display:flex!important;flex-direction:column;height:100%;width:100%!important;max-width:none!important;background:#fff;font-family:inherit}",
    "#globalLiteCart .miniCartRigthHeader{flex:none;display:flex;align-items:center;justify-content:space-between;padding:14px 16px!important;border-bottom:1px solid #eee}",
    "#globalLiteCart .spnCartTxt{font-size:18px!important;font-weight:800!important;color:#252A27}",
    "#globalLiteCart .header-close-btn{width:40px;height:40px;border-radius:50%;background:#f2efe9;display:flex!important;align-items:center;justify-content:center;cursor:pointer}",
    "#globalLiteCart .miniCartRigthScroll{flex:1;min-height:0;overflow-y:auto;height:auto!important;max-height:none!important;padding:0 16px 12px!important}",
    // tekrar eden üst toplamlar ve düğmeler, KDV hariç ara toplam, giriş düğmesi, marka ve ADET yazısı gizlenir
    "#globalLiteCart .miniCartSubTotalVatTop,#globalLiteCart .miniCartTotalAmountTop,#globalLiteCart .miniCartTotalAmountTop+.miniCartSatir2,",
    "#globalLiteCart .subTotalVatIncluded,#globalLiteCart .signInButton,#globalLiteCart .minimarka,#globalLiteCart .adettanim3 label,#globalLiteCart .miniCartHr{display:none!important}",
    "#globalLiteCart .hediyeCekiBtnContent{margin:10px 0 0!important;padding:0!important;border:0!important;background:none!important}",
    "#globalLiteCart .hediyeCekiBtnContent a{padding:10px 12px!important;border:1px dashed #d6d0c3;border-radius:10px;font-size:13.5px}",
    // ürün satırı: solda resim, sağda ad, adet ve KDV dahil fiyat
    "#globalLiteCart .miniCartItem{display:flex!important;flex-direction:row;gap:12px;align-items:flex-start;padding:14px 0!important;border-bottom:1px solid #f0ede9;margin:0!important;position:relative}",
    "#globalLiteCart .miniCartItem.ar-sp-yeni{background:#f3faf4;margin:0 -16px!important;padding:14px 16px!important}",
    "#globalLiteCart .miniCartRight{flex:none;width:84px!important;max-width:84px!important;margin:0!important;padding:0!important;float:none!important}",
    "#globalLiteCart .miniCartRight img{width:84px!important;height:84px!important;object-fit:contain;border-radius:10px;background:#f6f4f0}",
    "#globalLiteCart .miniCartLeft{flex:1;min-width:0;width:auto!important;margin:0!important;padding:0!important;float:none!important;display:flex;flex-direction:column;gap:8px}",
    "#globalLiteCart .miniurunAdi a{font-size:14.5px!important;line-height:1.35;color:#252A27!important;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;padding-right:28px}",
    "#globalLiteCart .miniCartDetay{display:flex!important;align-items:center;justify-content:space-between;gap:10px;margin:0!important}",
    "#globalLiteCart .adettanim3{display:flex!important;align-items:center;border:1px solid #d6d0c3;border-radius:999px;overflow:hidden;height:36px}",
    "#globalLiteCart .adettanim3 a{position:static!important;flex:none;margin:0!important;padding:0!important;width:36px!important;height:36px!important;display:flex!important;align-items:center;justify-content:center;border:0!important;color:#252A27!important}",
    "#globalLiteCart .adettanim3 input{flex:none;width:40px!important;min-width:40px;height:34px!important;line-height:34px;border:0!important;text-align:center;font-weight:700;font-size:15px!important;padding:0!important;-moz-appearance:textfield;background:none!important;color:#252A27!important;-webkit-text-fill-color:#252A27;opacity:1!important;text-indent:0!important}",
    "#globalLiteCart .adettanim3 input::-webkit-inner-spin-button,#globalLiteCart .adettanim3 input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}",
    "#globalLiteCart .miniCartItemprice{margin:0!important;width:100%!important;text-align:right!important;float:none!important}",
    "#globalLiteCart .miniCartItemprice .DiscountPrice{font-size:16px!important;font-weight:800!important;color:#252A27!important}",
    "#globalLiteCart .miniCartItemprice .DiscountPrice:after{content:'KDV dahil';display:block;font-size:11px;font-weight:400;color:#888}",
    // sil: sağ üstte çöp kutusu
    "#globalLiteCart .miniCartButtonSil{position:absolute;top:10px;right:0}#globalLiteCart .ar-sp-yeni .miniCartButtonSil{right:16px}",
    "#globalLiteCart .miniCartButtonSil a{display:flex!important;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;font-size:0!important;color:#6b665e!important;cursor:pointer}",
    "body.ar-sp-sildi .ticimaxDialogContent{display:none!important}",
    "#globalLiteCart .miniCartButtonSil a:hover{background:#fdecea;color:#c0392b!important}",
    "#globalLiteCart .miniCartButtonSil a>*{display:none!important}",
    "#globalLiteCart .miniCartButtonSil a:before{content:'';width:18px;height:18px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6%27/%3E%3C/svg%3E\") center/contain no-repeat}",
    // "sepete eklendi" bildirimi
    ".ar-sp-ok{display:flex;align-items:center;gap:10px;margin:12px 0 0;padding:11px 14px;border-radius:10px;background:#e8f6ec;color:#1e7b3a;font-weight:700;font-size:14.5px}",
    ".ar-sp-ok:before{content:'✓';display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#1e9e4a;color:#fff;font-size:13px}",
    // sabit alt kısım: toplam + düğmeler
    "#globalLiteCart .ar-sp-alt{flex:none;padding:12px 16px calc(14px + env(safe-area-inset-bottom));border-top:1px solid #eee;background:#fff;box-shadow:0 -8px 20px -14px rgba(0,0,0,.25)}",
    "#globalLiteCart .ar-sp-alt .miniCartSatir1{display:flex!important;justify-content:space-between;align-items:baseline;padding:0 0 10px!important;border:0!important;margin:0!important}",
    "#globalLiteCart .ar-sp-alt .miniCartCol1{font-size:14px;color:#5d625e}#globalLiteCart .ar-sp-alt .miniCartCol2{font-size:22px;font-weight:900;color:#252A27}",
    "#globalLiteCart .ar-sp-alt .miniCartSatir2{display:flex!important;flex-direction:column;gap:8px;padding:0!important;margin:0!important;border:0!important}",
    "#globalLiteCart .ar-sp-alt .miniCartSatir2 a{display:flex!important;align-items:center;justify-content:center;height:50px;margin:0!important;border-radius:12px!important;font-size:16px!important;font-weight:800!important;text-decoration:none!important;width:100%!important}",
    "#globalLiteCart .ar-sp-alt .miniCartSatir2 a.signInButton{display:none!important}",
    "#globalLiteCart .ar-sp-alt .fastOrderUrlButton{background:#e2701f!important;border:0!important;color:#fff!important}",
    "#globalLiteCart .ar-sp-alt .basketUrlButton{background:#fff!important;border:1.5px solid #252A27!important;color:#252A27!important}",
    "#globalLiteCart .ar-sp-alt .miniCartSatir2 a span{color:inherit!important}",
    "#globalLiteCart .ar-sp-devam{display:block;width:100%;margin:6px 0 0;padding:10px;border:0;background:none;color:#5d625e;font:inherit;font-size:14.5px;font-weight:700;text-decoration:underline;cursor:pointer}",
    // silinen ürün: geri al bildirimi
    ".ar-sp-geri{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483600;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 24px);padding:12px 12px 12px 16px;border-radius:12px;background:#252A27;color:#fff;font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.3)}",
    ".ar-sp-geri span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".ar-sp-geri button{flex:none;border:0;border-radius:8px;padding:8px 14px;background:#e2701f;color:#fff;font:inherit;font-weight:800;cursor:pointer}",
    "@media (min-width:761px){.ar-sp-geri{left:auto;right:440px;transform:none}}",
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
    ".ar-teklif a.ar-tel{background:#2f3338;color:#fff}",
    // ürün açıklamalarına yapıştırılmış el yazısı yazı tipleri (Comic Sans vb.) sitenin yazı tipiyle gösterilir
    "[style*=\"Comic Sans\" i],[style*=\"Comic Sans\" i] *,[style*=\"cursive\" i],[style*=\"cursive\" i] *,font[face*=\"Comic\" i],font[face*=\"Comic\" i] *{font-family:inherit!important}",
    // "Kendi Rafını Kendin Hesapla" düğmesi (panel kodundaki satır içi stilin üzerine)
    "#rh-buton{margin:0 auto!important;max-width:628px;padding:0}",   // iç kutu zaten boşluklu: ilk görünümle aynı ölçü
    // düğme: kategori açıklamasındaki (satır içi stilli) bağlantı veya #rh-buton; JS gelmeden de yeni görünümde
    "a.ar-rh,#divCenterBlock a[href=\"/raf-hesaplama\"][style],#rh-buton>a{display:flex!important;align-items:center;gap:16px;width:100%;max-width:620px;margin:8px auto!important;box-sizing:border-box;text-align:left;padding:16px 18px!important;border-radius:16px!important;",
    "background:linear-gradient(135deg,#2c322f 0%,#1d211f 100%)!important;color:#fff!important;font-size:17px!important;font-weight:800!important;text-decoration:none!important;",
    "box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),0 10px 28px -12px rgba(29,33,31,.55);border:0!important;transition:transform .2s ease,box-shadow .2s ease}",
    "a.ar-rh:hover,a.ar-rh:focus-visible{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(29,33,31,.6)}",
    "a.ar-rh:focus-visible{outline:3px solid #e2701f;outline-offset:3px}",
    "#divCenterBlock a[href=\"/raf-hesaplama\"][style]+div,a.ar-rh+div,#rh-buton>a+div{display:none!important}",   // yalnızca eski düğmenin alt yazısı gizlenir
    ".ar-rh-ik{flex:none;width:52px;height:52px;border-radius:14px;background:#e2701f;display:grid;place-items:center;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}",
    ".ar-rh-ik svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
    ".ar-rh-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;line-height:1.25}",
    ".ar-rh-t b{font-size:18px;font-weight:800;letter-spacing:-.01em;color:#fff}",
    ".ar-rh-t small{font-size:13.5px;font-weight:400;color:rgba(255,255,255,.72)}",
    ".ar-rh-ok{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.25);display:grid;place-items:center;transition:background .2s,transform .2s}",
    ".ar-rh-ok svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",
    "a.ar-rh:hover .ar-rh-ok{background:#e2701f;border-color:#e2701f;transform:translateX(3px)}",
    "@media (max-width:480px){a.ar-rh{gap:12px;padding:14px!important}.ar-rh-ik{width:44px;height:44px;border-radius:12px}.ar-rh-t b{font-size:16px}.ar-rh-t small{font-size:12.5px}.ar-rh-ok{width:34px;height:34px}}",
    "@media (prefers-reduced-motion:reduce){a.ar-rh,.ar-rh-ok{transition:none}}",
    // hesaplayıcı yüklenirken iskelet
    ".ar-rh-isk{padding:8px 0 24px;font-family:inherit}.ar-rh-isk h2{margin:0 0 6px;font-size:26px;font-weight:800;color:#1b1b1b}.ar-rh-isk p{margin:0 0 18px;color:#666}",
    ".ar-rh-isk>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}",
    ".ar-rh-isk i{display:block;height:180px;border-radius:14px;border:2px solid #eee;background:linear-gradient(90deg,#f3f3f3 25%,#fafafa 50%,#f3f3f3 75%);background-size:200% 100%;animation:ar-rh-p 1.2s linear infinite}",
    "@keyframes ar-rh-p{to{background-position:-200% 0}}"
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
     ANA.acik = true: yeni ana sayfa herkese açık. Eski görünüm için www.acarraf.com/?yeni-anasayfa=0 (geri: ?yeni-anasayfa=1) */
  var ANA = { acik: true };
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
  // ---------- Ticimax panelinden görsel ----------
  // Sayfa Tasarım'daki Slider / Resim / Çoklu banner bloklarında resmin "Başlık" alanı
  // "ANAHTAR: Başlık | Açıklama" biçimindeyse o resim yeni ana sayfanın ilgili bölümünde kullanılır.
  // Anahtarlar: BANNER, 3D, MAĞAZA, SEKTÖR, PROJE, KATEGORİ
  function sade(t) {
    return (t || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().replace(/ğ/g, "g").replace(/ü/g, "u")
      .replace(/ş/g, "s").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c").replace(/\s+/g, " ").trim();
  }
  function kac(t) { return String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var PANEL_ANAHTAR = { "banner": "banner", "ana banner": "banner", "3d": "d3", "3d tasarim": "d3", "magaza": "magaza", "sektor": "sektor", "proje": "proje", "projeler": "proje", "kategori": "kategori" };
  function panelMetni(im) {
    var a = im.closest("a"), sar = im.closest(".bannerWrapper"), bt = sar && sar.querySelector(".bannerTitle");
    return [im.getAttribute("alt"), a && a.getAttribute("title"), bt && bt.getAttribute("data-content")];
  }
  function panelAnahtar(t) {
    var m = /^\s*([^:|]{1,20}?)\s*(?::\s*([\s\S]*))?$/.exec(t || "");
    var k = m && PANEL_ANAHTAR[sade(m[1])];
    return k ? { k: k, geri: m[2] || "" } : null;
  }
  function panelBloklari(kap) {
    var sonuc = { P: {}, bloklar: [] }, gorulen = {};
    if (!kap) return sonuc;
    [].forEach.call(kap.querySelectorAll("[id^=sliderblok_] img,[id^=resimblok_] img,[id^=multiblok_] img"), function (im) {
      var metinler = panelMetni(im), bulunan = null;
      for (var i = 0; i < metinler.length && !bulunan; i++) bulunan = panelAnahtar(metinler[i]);
      if (!bulunan) return;
      var blok = im.closest("[id^=sliderblok_],[id^=resimblok_],[id^=multiblok_]");
      if (sonuc.bloklar.indexOf(blok) < 0) sonuc.bloklar.push(blok);
      if (im.closest(".cloned")) return;
      var src = "";
      ["data-src", "data-original", "src"].forEach(function (n) {
        var v = im.getAttribute(n);
        if (!src && v && v.indexOf("data:") !== 0 && !/blank\.(png|gif)/i.test(v)) src = v;
      });
      if (!src || gorulen[bulunan.k + src]) return; gorulen[bulunan.k + src] = 1;
      var a = im.closest("a"), sar = im.closest(".bannerWrapper"), bd = sar && sar.querySelector(".bannerDesc");
      var bb = sar && sar.querySelector(".bannerButtonWrapper a[href]");
      var par = bulunan.geri.split("|");
      var link = (a && a.getAttribute("href")) || (bb && bb.getAttribute("href")) || "";
      if (link === "#" || /^javascript:/i.test(link)) link = "";
      (sonuc.P[bulunan.k] = sonuc.P[bulunan.k] || []).push({
        src: src, baslik: (par[0] || "").trim(), link: link,
        aciklama: (par.slice(1).join("|") || "").trim() || (bd && bd.getAttribute("data-content") || "").trim()
      });
    });
    return sonuc;
  }
  // panel bloklarını ana sayfada (eski ve yeni tasarımda) gizle; resimler yalnızca yeni tasarımda kullanılır
  function panelBloklariniGizle() {
    var yol = location.pathname.replace(/\/+$/, "").toLowerCase();
    if (yol !== "" && yol !== "/default.aspx" && yol !== "/index.aspx") return;
    panelBloklari(document.getElementById("mainHolder_divDesign")).bloklar.forEach(function (b) {
      if (b.style.display !== "none") b.style.display = "none";
    });
  }
  // Ticimax'a yüklenen resmi küçültülmüş (webp) adresle iste; olmazsa orijinali göster
  function panelResim(p, gen, alt, ek) {
    var u = p.src, k = u;
    if (/^https:\/\/static\.ticimax\.cloud\/\d+\//.test(u) && u.indexOf("/cdn-cgi/") < 0)
      k = u.replace("https://static.ticimax.cloud/", "https://static.ticimax.cloud/cdn-cgi/image/width=" + gen + ",quality=85,format=webp/");
    return "<img " + (ek || "") + 'decoding="async" alt="' + kac(alt) + '" src="' + kac(k) + '"' +
      (k !== u ? " onerror=\"this.onerror=null;this.src='" + kac(u).replace(/'/g, "%27") + "'\"" : "") + ">";
  }

  var ANA_CSS = [
    "body.ar-ana [id^=sliderblok_],body.ar-ana [id^=resimblok_],body.ar-ana [id^=multiblok_],body.ar-ana [id^=boshtml_],body.ar-ana #urunblok_3,body.ar-ana #urunblok_4,body.ar-ana #urunblok_10,body.ar-ana #urunblok_11,body.ar-ana [id^=urunblok_] .JKatAdi,body.ar-ana .ar-gizli{display:none!important}",
    "body.ar-ana,body.ar-ana #mainHolder_divDesign{background:#F7F5EF}",
    "body.ar-ana #mainHolder_divDesign .landing-block{background:transparent!important}",
    ".ar-ana-b{--bg:#F7F5EF;--kr:#EAE5DB;--an:#252A27;--gr:#5d625e;--ci:#d6d0c3;--bo:72px;font-family:Lato,'Helvetica Neue',Arial,sans-serif;color:var(--an);box-sizing:border-box;margin:var(--bo) 0 0;padding:0}",
    ".ar-ana-b *{box-sizing:border-box}.ar-ana-b a{text-decoration:none;color:inherit}",
    ".ar-ana-b img{display:block;max-width:100%;height:auto}",
    ".ar-ana-ic{max-width:1280px;margin:0 auto;padding:0 16px}",
    ".ar-ana-b h1,.ar-ana-b h2,.ar-ana-b h3{font-family:inherit;color:var(--an);margin:0}",
    ".ar-ana-b h2{font-size:clamp(24px,2.5vw,32px);line-height:1.15;font-weight:900;letter-spacing:-.01em}",
    ".ar-ana-b a:focus-visible,.ar-ana-b button:focus-visible,.ar-ana-b [tabindex]:focus-visible{outline:2px solid var(--an);outline-offset:3px}",
    ".ar-bas{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:24px}",
    ".ar-bas p{margin:6px 0 0;color:var(--gr);font-size:16px;line-height:1.45}",
    ".ar-bas-s{display:flex;gap:20px;flex-wrap:wrap;align-items:center}",
    ".ar-tumu{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-weight:700;font-size:15px;color:var(--an)!important;white-space:nowrap;border-bottom:1px solid var(--an)}",
    ".ar-tumu svg{width:16px;height:16px}",
    ".ar-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 24px;background:var(--an);color:#fff!important;font-weight:700;font-size:15px;border:1px solid var(--an);border-radius:2px;cursor:pointer;font-family:inherit;transition:background .2s,color .2s}",
    ".ar-btn:hover{background:#3a413d}",
    ".ar-btn.ar-ince{background:transparent;color:var(--an)!important}.ar-btn.ar-ince:hover{background:var(--an);color:#fff!important}",
    /* hızlı gezinme */
    ".ar-ana-b.ar-hizli{margin:0;background:var(--kr)}",
    ".ar-hizli nav{max-width:1280px;margin:0 auto;padding:0 10px;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}.ar-hizli nav::-webkit-scrollbar{display:none}",
    ".ar-hizli a{flex:none;display:inline-flex;align-items:center;min-height:48px;padding:0 14px;font-weight:700;font-size:15px;white-space:nowrap;border-bottom:2px solid transparent}",
    ".ar-hizli a:hover{border-bottom-color:var(--an)}",
    /* ana banner: metin solda, görsel sağa yaslı ve dikeyde boşluklu */
    ".ar-ana-b.ar-hero{margin-top:24px}",
    ".ar-hero-k{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);background:var(--kr)}",
    ".ar-hero-t{padding:clamp(24px,4.2vw,60px);display:flex;flex-direction:column;justify-content:center}",
    ".ar-hero h1{font-size:clamp(30px,3.7vw,50px);line-height:1.08;font-weight:900;letter-spacing:-.02em;margin-bottom:14px}",
    ".ar-hero p{margin:0 0 26px;font-size:clamp(15px,1.4vw,18px);line-height:1.5;color:var(--gr);max-width:34ch}",
    ".ar-hero-b{display:flex;gap:12px;flex-wrap:wrap}",
    ".ar-hero-g{padding:clamp(20px,3.4vw,48px) 0}.ar-hero-g img{width:100%;height:100%;min-height:260px;aspect-ratio:3/2;object-fit:cover}",
    /* kategoriler */
    ".ar-kat-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px 14px}",
    ".ar-kt{display:block}",
    ".ar-kt .ar-kr{display:block;aspect-ratio:3/4;background:var(--kr);overflow:hidden}",
    ".ar-kt img{width:100%;height:100%;object-fit:cover;object-position:center 40%;transition:transform .35s}.ar-kt:hover img{transform:scale(1.03)}",
    ".ar-kt b{display:block;margin-top:10px;font-size:15px;font-weight:700;line-height:1.25}",
    ".ar-kat-d{display:none;margin:20px auto 0}",
    /* seçkin ürünler (kendi kaydırıcımız, sepet Ticimax düğmesiyle çalışır) */
    ".ar-ur-yol{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 64px)/5);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;align-items:stretch}.ar-ur-yol::-webkit-scrollbar{display:none}",
    ".ar-uk{scroll-snap-align:start;display:flex;flex-direction:column;min-width:0}",
    ".ar-uk-r{display:block;aspect-ratio:2/3;background:var(--kr);overflow:hidden}",
    ".ar-uk-r img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}",
    ".ar-uk-ad{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:12px;min-height:2.7em;font-size:15px;line-height:1.35;font-weight:700;color:var(--an)!important}",
    ".ar-uk-fy{margin-top:8px;font-size:19px;font-weight:900;line-height:1.2;color:var(--an)}.ar-uk-fy small{font-size:12px;font-weight:400;color:var(--gr);margin-left:4px}",
    ".ar-uk-st{display:block;min-height:18px;margin-top:2px;font-size:12px;font-weight:700;color:#9b3d1f}",
    ".ar-uk .ar-btn{margin-top:auto;width:100%}",
    ".ar-uk-fy,.ar-uk .ar-btn{flex:none}",
    ".ar-ur-k{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:22px}",
    ".ar-ur-cz{width:120px;height:2px;background:var(--ci);position:relative;overflow:hidden}.ar-ur-cz i{position:absolute;left:0;top:0;height:100%;width:30%;background:var(--an);transition:left .15s}",
    /* 3D tasarım (yüzde 65 görsel / 35 açıklama) */
    ".ar-3d-k{display:grid;grid-template-columns:minmax(0,65fr) minmax(0,35fr);gap:clamp(24px,3.6vw,56px);align-items:center}",
    ".ar-sl-yol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.ar-sl-yol::-webkit-scrollbar{display:none}",
    ".ar-sl-yol>*{flex:0 0 100%;min-width:0;scroll-snap-align:start}",
    ".ar-3d-s img{width:100%;aspect-ratio:8/5;object-fit:cover}",
    ".ar-3d-t small{display:block;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--gr);margin-bottom:12px}",
    ".ar-3d-t h2{margin-bottom:12px}.ar-3d-t p{margin:0 0 22px;color:var(--gr);font-size:17px;line-height:1.5}",
    ".ar-kon{display:flex;align-items:center;gap:12px;margin-top:22px}",
    ".ar-sayac{font-weight:700;font-size:16px;min-width:64px;letter-spacing:.02em}",
    ".ar-ok-d{width:46px;height:46px;border:1px solid var(--an);background:transparent;color:var(--an);border-radius:50%;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}",
    ".ar-ok-d svg{width:18px;height:18px}.ar-ok-d.ar-geri svg{transform:scaleX(-1)}.ar-ok-d:hover{background:var(--an);color:#fff}",
    /* mağaza teşhir sistemleri: mimari portfolyo düzeni */
    ".ar-mg-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(16px,2vw,28px);row-gap:clamp(28px,4vw,56px)}",
    ".ar-mg-k{display:block}.ar-mg-k.ar-b{grid-column:span 7}.ar-mg-k.ar-k{grid-column:span 5}",
    ".ar-mg-k .ar-kr{display:block;overflow:hidden;background:var(--kr)}",
    ".ar-mg-k.ar-b .ar-kr{aspect-ratio:28/25}.ar-mg-k.ar-k .ar-kr{aspect-ratio:4/5}.ar-mg-k.ar-tam{grid-column:span 12}.ar-mg-k.ar-tam .ar-kr{aspect-ratio:21/9}",
    ".ar-mg-k img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.ar-mg-k:hover img{transform:scale(1.025)}",
    ".ar-mg-k b{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;font-size:clamp(17px,1.6vw,21px);font-weight:900}",
    ".ar-mg-k b svg{width:18px;height:18px;flex:none}",
    ".ar-mg-k em{display:block;margin-top:4px;font-style:normal;font-size:14px;color:var(--gr)}",
    /* sektöre özel çözümler: her sektör kendi görseliyle */
    ".ar-sc-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,2.4vw,32px) clamp(16px,2vw,28px)}",
    ".ar-sc{display:block}.ar-sc .ar-kr{display:block;aspect-ratio:4/3;overflow:hidden;background:var(--kr)}",
    ".ar-sc img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.ar-sc:hover img{transform:scale(1.025)}",
    ".ar-sc b{display:block;margin-top:14px;font-size:19px;font-weight:900;line-height:1.2}",
    ".ar-sc span.ar-y{display:block;margin-top:6px;color:var(--gr);font-size:15px;line-height:1.45}",
    ".ar-sc em{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-style:normal;font-weight:700;font-size:15px;border-bottom:1px solid var(--an);min-height:28px}.ar-sc em svg{width:15px;height:15px}",
    /* tamamlanan projeler: panelden gelen gerçek proje fotoğrafları */
    ".ar-pj-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,28px);margin-bottom:clamp(28px,3vw,40px)}",
    ".ar-pj{display:block}.ar-pj .ar-kr{display:block;aspect-ratio:4/3;overflow:hidden;background:var(--kr)}",
    ".ar-pj img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.ar-pj:hover img{transform:scale(1.025)}",
    ".ar-pj b{display:block;margin-top:12px;font-size:17px;font-weight:900}.ar-pj em{display:block;margin-top:3px;font-style:normal;font-size:14px;color:var(--gr)}",
    /* süreç: ince yatay çizgi, numara, ikon */
    ".ar-sur{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 28px;margin:0;padding:0;list-style:none}",
    ".ar-sur li{position:relative;border-top:1px solid var(--an);padding-top:22px}",
    ".ar-sur li:before{content:'';position:absolute;left:0;top:-5px;width:9px;height:9px;border-radius:50%;background:var(--an)}",
    ".ar-sur svg{width:32px;height:32px;display:block;margin-bottom:14px;fill:none;stroke:var(--an);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}",
    ".ar-sur span{display:block;font-size:14px;font-weight:700;color:var(--gr);letter-spacing:.06em;margin-bottom:4px}",
    ".ar-sur b{display:block;font-size:19px;font-weight:900}",
    /* birleşik portfolyo (Instagram) */
    ".ar-insta{overflow:hidden;position:relative;clear:both}",
    ".ar-ig-ser{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:min(340px,86%);gap:16px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:10px;align-items:start}",
    ".ar-ig-k{scroll-snap-align:start;height:690px;border:1px solid var(--ci);overflow:hidden;background:#fff}",
    ".ar-ig-k iframe{max-width:100%!important;min-width:0!important;width:100%!important}",
    ".ar-ig-k.ar-ig-yedek{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;background:var(--kr);height:300px}",
    ".ar-ig-k.ar-ig-yedek i{width:56px;height:56px;border-radius:14px;background:linear-gradient(45deg,#f58529,#dd2a7b 55%,#8134af);color:#fff;display:flex;align-items:center;justify-content:center}.ar-ig-k.ar-ig-yedek i svg{width:30px;height:30px}",
    ".ar-ig-k.ar-ig-yedek a{font-weight:700;color:var(--an)!important;border-bottom:1px solid var(--an)}",
    ".ar-ig-d{display:flex;margin:24px auto 0}",
    /* güven çubuğu */
    ".ar-alt>.ar-ana-ic>div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;border-top:1px solid var(--ci);padding:24px 0 clamp(36px,5vw,64px)}",
    ".ar-m{font-size:14px;line-height:1.45;color:var(--gr)}.ar-m b{display:block;color:var(--an);font-size:16px;margin-bottom:3px}.ar-m a{color:var(--an)!important;font-weight:700;text-decoration:underline!important}",
    /* tablet ve mobil */
    /* kendi rafını kendin hesapla: hesaplayıcı kartları (hero altında) */
    ".ar-rhk-e{display:flex;align-items:center;justify-content:center;gap:16px;margin:0 0 12px;color:#e2701f;font-size:13px;font-weight:700;letter-spacing:.32em;text-transform:uppercase}",
    ".ar-rhk-e:before,.ar-rhk-e:after{content:'';width:56px;height:1px;background:currentColor;opacity:.55}",
    ".ar-rhk h2{margin:0;font-size:clamp(28px,2.8vw,40px);font-weight:900;line-height:1.12;letter-spacing:-.02em;text-align:center;color:var(--an)}",
    ".ar-rhk-a{max-width:760px;margin:12px auto 0;font-size:clamp(15px,1.2vw,18px);line-height:1.55;color:var(--gr);text-align:center}",
    ".ar-rhk-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:32px}",
    ".ar-rhk-k{display:flex;flex-direction:column;box-sizing:border-box;padding:18px;border-radius:18px;background:#fff;border:1px solid #e7e2d8;color:var(--an)!important;text-decoration:none!important;transition:transform .2s,box-shadow .2s,border-color .2s}",
    ".ar-rhk-k:hover{transform:translateY(-4px);border-color:#e2701f;box-shadow:0 16px 36px -18px rgba(37,42,39,.45)}",
    ".ar-rhk-r{display:block;aspect-ratio:4/3;border-radius:12px;background:#EAE5DB;overflow:hidden}.ar-rhk-r img{display:block;width:100%;height:100%;object-fit:contain}",
    ".ar-rhk-k b{display:block;margin:18px 0 8px;font-size:clamp(19px,1.6vw,24px);font-weight:900;line-height:1.2}",
    ".ar-rhk-k span.ar-rhk-t{display:block;flex:1;font-size:15px;line-height:1.5;color:var(--gr)}",
    ".ar-rhk-c{display:flex;align-items:center;justify-content:space-between;margin-top:18px;padding:13px 18px;border-radius:10px;border:1.5px solid #e2701f;color:#e2701f;font-weight:800;font-size:15px;transition:background .2s,color .2s}",
    ".ar-rhk-c svg{width:20px;height:20px}.ar-rhk-k:hover .ar-rhk-c{background:#e2701f;color:#fff}",
    "@media (max-width:1100px){.ar-rhk-g{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:760px){.ar-rhk-g{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:78%;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}.ar-rhk-g::-webkit-scrollbar{display:none}.ar-rhk-k{scroll-snap-align:start}.ar-rhk-e:before,.ar-rhk-e:after{width:28px}}",
    "@media (max-width:1100px){.ar-kat-g{grid-template-columns:repeat(4,minmax(0,1fr))}.ar-ur-yol{grid-auto-columns:calc((100% - 32px)/3)}}",
    "@media (max-width:860px){.ar-3d-k{grid-template-columns:minmax(0,1fr)}.ar-sur{grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 20px}.ar-alt>.ar-ana-ic>div{grid-template-columns:repeat(2,minmax(0,1fr))}.ar-sc-g{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:760px){",
    ".ar-ana-b{--bo:36px}",
    ".ar-ana-b.ar-hero{margin-top:16px}",
    ".ar-hero-k{grid-template-columns:minmax(0,1fr)}.ar-hero-g{order:-1;padding:0}.ar-hero-g img{min-height:0;aspect-ratio:16/10}",
    ".ar-hero-t{padding:22px 18px 26px}.ar-hero p{max-width:none}",
    ".ar-hero-b .ar-btn{flex:1 1 100%}",
    ".ar-kat-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.ar-kat-g .ar-kt:nth-child(n+9){display:none}.ar-kat-g.ar-hepsi .ar-kt:nth-child(n+9){display:block}.ar-kat-d{display:flex}",
    ".ar-ur-yol{grid-auto-columns:calc((100% - 12px)/2);gap:12px}.ar-uk-ad{font-size:14px}.ar-uk-fy{font-size:17px}",
    ".ar-mg-k.ar-b,.ar-mg-k.ar-k{grid-column:span 12}.ar-mg-k.ar-b .ar-kr,.ar-mg-k.ar-k .ar-kr{aspect-ratio:4/3}",
    ".ar-sc-g,.ar-pj-g{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:82%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.ar-sc,.ar-pj{scroll-snap-align:start}.ar-mg-k.ar-tam .ar-kr{aspect-ratio:4/3}",
    ".ar-ig-k{height:640px}.ar-bas{align-items:flex-start;flex-direction:column;gap:2px}",
    "}"
  ].join("");

  function anaBolumler(P) {
    P = P || {};
    function wa(m) { return "https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent(m); }
    function bolum(sinif, ic, etiket) {
      var s = document.createElement("section"); s.className = "ar-ana-b " + sinif;
      if (etiket) s.setAttribute("aria-label", etiket);
      s.innerHTML = '<div class="ar-ana-ic">' + ic + "</div>"; return s;
    }
    function ustBas(baslik, aciklama, ekler) {
      return '<div class="ar-bas"><div><h2>' + baslik + "</h2>" + (aciklama ? "<p>" + aciklama + "</p>" : "") + "</div>" + (ekler ? '<div class="ar-bas-s">' + ekler + "</div>" : "") + "</div>";
    }
    function tumu(link, ad, dis) { return '<a class="ar-tumu" ' + (dis ? 'target="_blank" rel="noopener" ' : "") + 'href="' + link + '">' + ad + " " + OK + "</a>"; }
    var OK_D = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    var G = KAYNAK + "anasayfa-gorseller/";

    var hizli = bolum("ar-hizli", '<nav aria-label="Hızlı gezinme">' + [
      ["Ürünler", "#kategoriler"], ["Askılıklar", "/tekerlekli-esek-askiliklar"], ["Raflar", "/celik-raf-sistemleri"],
      ["Panolar", "/tel-sepetler-ve-panolar"], ["Aksesuarlar", "/metal-raf-aksesuarlari"], ["Mağaza sistemleri", "#magaza-sistemleri"], ["3D tasarım", "#3d-tasarim"]
    ].map(function (x) { return '<a href="' + x[1] + '">' + x[0] + "</a>"; }).join("") + "</nav>");

    var hb = (P.banner || [])[0];
    var heroAlt = (hb && hb.baslik) || "Raf ve askı sistemleriyle donatılmış mağaza";
    var heroImg = hb ? panelResim(hb, 1800, heroAlt, 'fetchpriority="high" width="1800" height="1200" ') :
      '<img fetchpriority="high" decoding="async" width="1800" height="1200" alt="' + heroAlt + '" src="' + G + 'hero.jpg">';
    var hero = bolum("ar-hero",
      '<div class="ar-hero-k"><div class="ar-hero-t"><h1>' + (hb && hb.baslik ? kac(hb.baslik) : "Mekânınıza değer katan sistemler.") + "</h1>" +
      "<p>" + (hb && hb.aciklama ? kac(hb.aciklama) : "Mağaza ekipmanları, raf sistemleri ve mekânınıza özel çözümler.") + "</p>" +
      '<div class="ar-hero-b"><a class="ar-btn" href="#kategoriler">Ürünleri keşfet</a>' +
      '<a class="ar-btn" target="_blank" rel="noopener" href="' + wa("Merhaba, projemi planlamak istiyorum.") + '">Projenizi planlayalım</a></div></div>' +
      '<div class="ar-hero-g">' + (hb && hb.link ? '<a href="' + kac(hb.link) + '">' + heroImg + "</a>" : heroImg) + "</div></div>", "Ana banner");

    // kendi rafını kendin hesapla: dört hesaplayıcıya doğrudan giden kartlar
    var rhkOk = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5"/></svg>';
    var rhk = bolum("ar-rhk", '<div id="raf-hesapla" style="scroll-margin-top:90px"><p class="ar-rhk-e">Raf konfigüratörü</p><h2>Kendi Rafını Kendin Hesapla</h2>' +
      '<p class="ar-rhk-a">İhtiyacınıza uygun raf sistemini seçin, ölçülerinizi belirleyin ve fiyatınızı anında hesaplayın.</p><div class="ar-rhk-g">' + [
        ["raf-celik.svg", "Çelik Raf Hesapla", "Arşiv, depo ve ev kullanımı için modüler, cıvatalı çelik raf sistemleri.", "celik-raf"],
        ["raf-rack.svg", "Hafif Rack Hesapla", "Yüksek taşıma kapasitesine sahip traversli depolama sistemleri.", "hafif-rack"],
        ["raf-market.svg", "Market Rafı Hesapla", "Market ve perakende alanları için modüler teşhir sistemleri.", "market-rafi"],
        ["raf-magaza.svg", "Mağaza Sistemleri", "Giyim mağazaları ve butiklere özel modüler duvar sistemleri.", "magaza-sistemleri"]
      ].map(function (x) {
        return '<a class="ar-rhk-k" href="/raf-hesaplama#' + x[3] + '"><span class="ar-rhk-r"><img loading="lazy" decoding="async" width="400" height="300" alt="" src="' + KAYNAK + "ikonlar/" + x[0] + '"></span>' +
          "<b>" + x[1] + '</b><span class="ar-rhk-t">' + x[2] + '</span><span class="ar-rhk-c">Hesaplamaya Başla' + rhkOk + "</span></a>";
      }).join("") + "</div></div>", "Kendi rafını kendin hesapla");

    var kat = [
      ["t:luks-ayarli-askilik-frenli-tekerlekli--e7-2b6.png", "Askılıklar", "/tekerlekli-esek-askiliklar"],
      ["a:elbise-askisi.jpg", "Elbise askıları", "/elbise-askilari"],
      ["t:5-katli-celik-raf-sistemi-arsiv-ve-dep-f-f7e9.jpg", "Depo rafları", "/celik-raf-sistemleri"],
      ["v:vtr011", "Özel raf sistemleri", "/ozel-raf-sistemleri"],
      ["t:tel-raf-ayakli-tel-pano-metal-stand-095d-6.jpg", "Pano sistemleri", "/tel-sepetler-ve-panolar"],
      ["t:havuz-sepet-tekerlekli-tel-sepet-magaz-9c0c-0.png", "Tel sepetler", "/tel-sepetler-ve-panolar"],
      ["v:vtr001", "Teşhir üniteleri", "/ozel-standlar"],
      ["t:konik-baston-duz-krom-konik-dikmeye-ge-bec3b-.jpg", "Aksesuarlar", "/metal-raf-aksesuarlari"],
      ["t:3lu-set-pleksi-cok-amacli-organizer-du-66-3f5.png", "Plastik aksesuarlar", "/plastik-raf-aksesuarlari"],
      ["t:terzi-mankeni-sungerli-prova-mankeni-s-ff-4b9.jpg", "Terzi mankenleri", "/terzi-mankenleri"],
      ["v:vtr014", "Plastik mankenler", "/plastik-mankenler"],
      ["v:vtr016", "Seçkin ürünler", "/seckin-urunler"]
    ];
    // KATEGORİ: <kutu adı>  ile panelden yüklenen resim o kutuda kullanılır;
    // diğerleri katOto() ile kategorideki ilk ürünün Ticimax resminden otomatik alınır ("a:" ile seçilmiş görseller sabit kalır)
    var katPanel = {};
    (P.kategori || []).forEach(function (x) { if (x.baslik) katPanel[sade(x.baslik)] = x; });
    var kategori = bolum("ar-kat", '<div id="kategoriler" style="scroll-margin-top:90px">' + ustBas("Kategorileri keşfedin", "") +
      '<div class="ar-kat-g">' + kat.map(function (x) {
        var pk = katPanel[sade(x[1])];
        return '<a class="ar-kt" href="' + x[2] + '"' + (!pk && x[0].indexOf("a:") !== 0 ? " data-oto=\"1\"" : "") + '><span class="ar-kr">' +
          (pk ? panelResim(pk, 480, x[1], 'loading="lazy" ') : resim(x[0], 480, x[1])) + "</span><b>" + x[1] + "</b></a>";
      }).join("") + '</div><button type="button" class="ar-btn ar-ince ar-kat-d">Tüm kategorileri göster</button></div>', "Ürün kategorileri");

    // seçkin ürünler: içerik anaSayfa() içinde Ticimax kartlarından doldurulur
    var seckin = bolum("ar-seckin", ustBas("Seçkin ürünler", "Seçtiğimiz ürünler", tumu("/seckin-urunler", "Tümünü gör")) +
      '<div class="ar-ur-yol" role="region" aria-label="Seçkin ürünler" tabindex="0"></div>' +
      '<div class="ar-ur-k"><button type="button" class="ar-ok-d ar-geri ar-ur-geri" aria-label="Önceki ürünler">' + OK_D + '</button><span class="ar-ur-cz"><i></i></span><button type="button" class="ar-ok-d ar-ur-ileri" aria-label="Sonraki ürünler">' + OK_D + "</button></div>", "Seçkin ürünler");
    seckin.style.display = "none";

    var d3 = P.d3 && P.d3.length ? P.d3 : ["3d-1.jpg", "3d-2.jpg", "3d-3.jpg"].map(function (x) { return { src: G + x, yerel: 1 }; });
    function iki(k) { return (k < 10 ? "0" : "") + k; }
    var studyo = bolum("ar-3d",
      '<div id="3d-tasarim" style="scroll-margin-top:90px" class="ar-3d-k"><div class="ar-3d-gor"><div class="ar-sl-yol" role="region" aria-label="3D tasarım örnekleri">' +
      d3.map(function (x, i) { return '<div class="ar-3d-s">' + panelResim(x, 1800, x.baslik || "Acar Raf 3D tasarım örneği " + (i + 1), (i ? 'loading="lazy" ' : "") + 'width="1800" height="1125" ') + "</div>"; }).join("") + "</div></div>" +
      '<div class="ar-3d-t"><small>3D tasarım stüdyosu</small><h2>Mağazanızı açılmadan önce görün.</h2><p>Mekânınıza özel 3D tasarım ve projelendirme.</p>' +
      '<a class="ar-btn" target="_blank" rel="noopener" href="' + wa("Merhaba, mağazam için 3D tasarım ve proje talebi oluşturmak istiyorum.") + '">Proje talebi oluştur</a>' +
      '<div class="ar-kon"><span class="ar-sayac" aria-live="polite">01 / ' + iki(d3.length) + "</span>" +
      '<button type="button" class="ar-ok-d ar-geri ar-sl-geri" aria-label="Önceki görsel">' + OK_D + '</button><button type="button" class="ar-ok-d ar-sl-ileri" aria-label="Sonraki görsel">' + OK_D + "</button></div></div></div>", "3D tasarım stüdyosu");

    // mağaza teşhir sistemleri: bağımsız, büyük görseller
    var mg = [
      ["ar-b", "magaza-ana.jpg", "Teşhir masaları ve askılıklar", "Mağaza düzeni", "/ozel-raf-sistemleri"],
      ["ar-k", "magaza-duvar.jpg", "Duvar sistemleri", "Boru ve cam raflı duvar üniteleri", "/metal-raf-aksesuarlari"],
      ["ar-k", "magaza-aski.jpg", "Askı sistemleri", "Asma ve duvar tipi askı çözümleri", "/tekerlekli-esek-askiliklar"],
      ["ar-b", "magaza-4.jpg", "Butik mağaza düzenleri", "Ceket ve gömlek reyonları", "/ozel-raf-sistemleri"]
    ];
    if (P.magaza && P.magaza.length) mg = P.magaza.map(function (x, i) {
      var tek = P.magaza.length % 2 === 1 && i === P.magaza.length - 1;
      return [tek ? "ar-tam" : (i % 4 === 0 || i % 4 === 3 ? "ar-b" : "ar-k"), x, x.baslik, x.aciklama, x.link || "/ozel-raf-sistemleri"];
    });
    var magaza = bolum("ar-mg", '<div id="magaza-sistemleri" style="scroll-margin-top:90px">' + ustBas("Mağaza teşhir sistemleri", "", tumu("/ozel-raf-sistemleri", "Tümünü incele")) +
      '<div class="ar-mg-g">' + mg.map(function (x, i) {
        var r = typeof x[1] === "string" ? { src: G + x[1] } : x[1];
        return '<a class="ar-mg-k ' + x[0] + '" href="' + kac(x[4]) + '"><span class="ar-kr">' + panelResim(r, 1600, x[2] || "Acar Raf mağaza projesi", 'loading="lazy" width="1600" height="1067" ') + "</span>" +
          (x[2] ? "<b>" + kac(x[2]) + OK_D + "</b>" : "") + (x[3] ? "<em>" + kac(x[3]) + "</em>" : "") + "</a>";
      }).join("") + "</div></div>", "Mağaza sistemleri");

    // sektöre özel çözümler
    var sk = [
      ["sektor-market.jpg", "Market ve Bakkal Raf Sistemleri", "Duvar tipi ve orta gondol market rafları. Reyonunuzun ölçüsüne göre üretiyoruz.", ""],
      ["sektor-gondol.jpg", "Market Gondol Raf Modelleri", "Pano, ayarlı raf ve sepet aparatlı gondol modelleri. Renk ve ölçüyü siz belirleyin.", ""],
      ["sektor-depo.jpg", "Depo ve Arşiv Raf Sistemleri", "Cıvatasız çelik raflar; tek ünite veya bitişik sistem, 4 ile 7 kat seçenekleriyle.", "/celik-raf-sistemleri"],
      ["sektor-rack.jpg", "Hafif Rack Raf Sistemleri", "Koli ve kasa istifi için ayarlanabilir raf aralıklı rack sistemleri.", ""],
      ["sektor-hirdavat.jpg", "Hırdavat ve Takım Tezgah Panoları", "Delikli pano ve kancalı reyon sistemleri. Beyaz ve antrasit renk seçenekleri.", ""],
      ["sektor-lojistik.jpg", "Ağır Yük ve Depo Rafları", "Palet ve koli istifi için yüksek taşıma kapasiteli depo raf sistemleri.", ""]
    ];
    if (P.sektor && P.sektor.length) sk = P.sektor.map(function (x) { return [x, x.baslik, x.aciklama, x.link]; });
    var sektor = bolum("ar-sk", ustBas("Sektöre özel çözümler", "Market, depo, hırdavat ve hafif rack sistemleri") +
      '<div class="ar-sc-g">' + sk.map(function (x, i) {
        var h = x[3] || wa("Merhaba, " + (x[1] || "sektörel raf sistemleri") + " için teklif almak istiyorum.");
        var r = typeof x[0] === "string" ? { src: G + x[0] } : x[0];
        return '<a class="ar-sc" ' + (x[3] ? "" : 'target="_blank" rel="noopener" ') + 'href="' + kac(h) + '"><span class="ar-kr">' + panelResim(r, 1200, x[1] || "Acar Raf sektörel çözüm", 'loading="lazy" width="1200" height="900" ') + "</span>" +
          (x[1] ? "<b>" + kac(x[1]) + "</b>" : "") + (x[2] ? '<span class="ar-y">' + kac(x[2]) + "</span>" : "") + "<em>" + (x[3] ? "İncele" : "Teklif alın") + " " + OK + "</em></a>";
      }).join("") + "</div>", "Sektöre özel çözümler");

    // hizmet süreci
    function ik(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
    var surec = bolum("ar-surec", ustBas("Hizmet sürecimiz", "Keşif ve ölçüden teslimat ve montaja") +
      '<ol class="ar-sur">' + [
        ["01", "Keşif ve ölçü", '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'],
        ["02", "3D tasarım", '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'],
        ["03", "Üretim", '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'],
        ["04", "Teslimat ve montaj", '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>']
      ].map(function (x) { return "<li>" + ik(x[2]) + "<span>" + x[0] + "</span><b>" + x[1] + "</b></li>"; }).join("") + "</ol>", "Hizmet süreci");

    // birleşik portfolyo: tamamlanan mağaza projeleri (Instagram)
    var instaAdres = "https://www.instagram.com/" + AYAR.instagram + "/";
    var proje = bolum("ar-insta", ustBas("Tamamlanan projeler", "Kurduğumuz mağazaların fotoğraf ve videoları.", tumu("/projeler", "Projeleri keşfet") + tumu(instaAdres, "@" + AYAR.instagram, true)) +
      (P.proje && P.proje.length ? '<div class="ar-pj-g">' + P.proje.map(function (x) {
        var ic = '<span class="ar-kr">' + panelResim(x, 1200, x.baslik || "Acar Raf tamamlanan proje", 'loading="lazy" width="1200" height="900" ') + "</span>" +
          (x.baslik ? "<b>" + kac(x.baslik) + "</b>" : "") + (x.aciklama ? "<em>" + kac(x.aciklama) + "</em>" : "");
        return x.link ? '<a class="ar-pj" href="' + kac(x.link) + '">' + ic + "</a>" : '<div class="ar-pj">' + ic + "</div>";
      }).join("") + "</div>" : "") +
      '<div class="ar-ig-ser"></div><button type="button" class="ar-btn ar-ince ar-ig-d">Daha fazla gönderi göster</button>', "Tamamlanan projeler");

    var alt = bolum("ar-alt", "<div>" +
      '<div class="ar-m"><b>Üreticiden doğrudan</b>Aracısız, üretici fiyatı</div>' +
      '<div class="ar-m"><b>Türkiye geneli gönderim</b>Güvenli paketleme</div>' +
      '<div class="ar-m"><b>Toptan ve proje siparişi</b>Size özel fiyat teklifi</div>' +
      '<div class="ar-m"><b>Bize ulaşın</b><a target="_blank" rel="noopener" href="' + wa("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.") + '">WhatsApp</a> · <a href="tel:' + AYAR.telefonLink + '">' + AYAR.telefon + "</a></div>" +
      "</div>");
    return { hizli: hizli, hero: hero, rhk: rhk, kat: kategori, seckin: seckin, studyo: studyo, magaza: magaza, sektor: sektor, surec: surec, proje: proje, alt: alt };
  }

  // 3D görselleri için kaydırıcı: oklar, sayaç, klavye
  function sliderKur(kok) {
    var yol = kok.querySelector(".ar-sl-yol"), n = yol.children.length, say = kok.querySelector(".ar-sayac");
    var idx = 0;
    function iki(k) { return (k < 10 ? "0" : "") + k; }
    function isaretle(i) { if (say) say.textContent = iki(i + 1) + " / " + iki(n); }
    function git(i) { i = (i + n) % n; yol.scrollTo({ left: i * yol.clientWidth, behavior: "smooth" }); }
    yol.addEventListener("scroll", function () {
      var i = Math.round(yol.scrollLeft / Math.max(1, yol.clientWidth));
      if (i !== idx) { idx = i; isaretle(i); }
    }, { passive: true });
    var g = kok.querySelector(".ar-sl-geri"), il = kok.querySelector(".ar-sl-ileri");
    if (g) g.addEventListener("click", function () { git(idx - 1); });
    if (il) il.addEventListener("click", function () { git(idx + 1); });
    yol.setAttribute("tabindex", "0");
    yol.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); git(idx - 1); } else if (e.key === "ArrowRight") { e.preventDefault(); git(idx + 1); }
    });
    window.addEventListener("resize", function () { yol.scrollLeft = idx * yol.clientWidth; });
    isaretle(0);
  }

  // Seçkin ürünler: Ticimax ürün kartlarındaki gerçek ad, fiyat, bağlantı ve görsel okunur;
  // "Sepete ekle" Ticimax'ın kendi düğmesine tıklar (sepet ve olaylar değişmez).
  function urunSlider(kok, kaynak, uzak) {
    var gorulen = {}, liste = [];
    [].forEach.call(kaynak.querySelectorAll(".productItem"), function (p) {
      if (p.closest(".cloned")) return;
      var a = p.querySelector(".productImage a"), ad = p.querySelector(".productName a");
      if (!a || !ad) return;
      var id = a.getAttribute("data-id") || ad.getAttribute("href");
      if (gorulen[id]) return; gorulen[id] = 1;
      var im = p.querySelector(".productImage img"), src = im && (im.getAttribute("data-src") || im.getAttribute("src") || "");
      if (!src || src.indexOf("data:") === 0) src = im && im.currentSrc || "";
      src = src.replace("width=1000", "width=600");
      var fy = p.querySelector(".discountPriceSpan") || p.querySelector(".productPrice"), fyEl = p.querySelector(".productPrice");
      var gizli = !fyEl || (uzak ? /^\W*0+([.,]0+)?\W*$/.test(fy ? fy.textContent.replace(/\s+/g, "").replace(/[^0-9.,]/g, "") : "0") : window.getComputedStyle(fyEl).display === "none");
      var uy = p.querySelector(".urunListStokUyari");
      liste.push({
        href: ad.getAttribute("href"), ad: ad.textContent.replace(/\s+/g, " ").trim(), src: src,
        fiyat: gizli || !fy ? "" : fy.textContent.replace(/\s+/g, " ").trim(),
        uyari: uy ? uy.textContent.replace(/\s+/g, " ").trim() : "",
        sepet: uzak ? null : p.querySelector(".btnAddToCart")
      });
    });
    if (!liste.length) return false;
    if (uzak) liste = liste.slice(0, 12);
    var yol = kok.querySelector(".ar-ur-yol");
    yol.innerHTML = liste.map(function (u, i) {
      return '<article class="ar-uk"><a class="ar-uk-r" href="' + u.href + '" tabindex="-1" aria-hidden="true"><img ' + (i > 4 ? 'loading="lazy" ' : "") + 'decoding="async" alt="" src="' + u.src + '"></a>' +
        '<a class="ar-uk-ad" href="' + u.href + '">' + u.ad + "</a>" +
        '<div class="ar-uk-fy">' + (u.fiyat ? u.fiyat.replace(/\s*KDV Dahil/i, "") + "<small>KDV dahil</small>" : "Fiyat için teklif alın") + "</div>" +
        '<span class="ar-uk-st">' + u.uyari + "</span>" +
        (u.sepet && u.fiyat ? '<button type="button" class="ar-btn" data-i="' + i + '">Sepete ekle</button>' : '<a class="ar-btn" href="' + u.href + '">Ürünü incele</a>') + "</article>";
    }).join("");
    yol.addEventListener("click", function (e) {
      var d = e.target.closest && e.target.closest("button[data-i]");
      if (!d) return;
      var o = liste[+d.getAttribute("data-i")].sepet;
      if (o) o.click();
    });
    var cz = kok.querySelector(".ar-ur-cz i");
    function ilerle() {
      var tum = Math.max(1, yol.scrollWidth), gor = yol.clientWidth;
      cz.style.width = Math.min(100, gor / tum * 100) + "%";
      cz.style.left = (tum <= gor ? 0 : yol.scrollLeft / (tum - gor) * (100 - gor / tum * 100)) + "%";
    }
    yol.addEventListener("scroll", ilerle, { passive: true }); window.addEventListener("resize", ilerle); ilerle();
    function adim(y) { var k = yol.querySelector(".ar-uk"); yol.scrollBy({ left: y * ((k ? k.getBoundingClientRect().width : 200) + 16) * 2, behavior: "smooth" }); }
    kok.querySelector(".ar-ur-geri").addEventListener("click", function () { adim(-1); });
    kok.querySelector(".ar-ur-ileri").addEventListener("click", function () { adim(1); });
    yol.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); adim(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); adim(1); } });
    kok.style.display = "";
    return true;
  }

  // Instagram portfolyosu: bölüm görünür olunca resmi embed.js yüklenir; yüklenmeyen gönderi yerine bağlantı kartı çıkar
  function instaKur(kok) {
    var ser = kok.querySelector(".ar-ig-ser"), dugme = kok.querySelector(".ar-ig-d"), sayi = 0, basladi = false;
    function isle() {
      if (window.instgrm && window.instgrm.Embeds) { try { window.instgrm.Embeds.process(); } catch (e) {} }
      else if (!document.getElementById("ar-ig-js")) {
        var ig = document.createElement("script"); ig.id = "ar-ig-js"; ig.async = true; ig.src = "https://www.instagram.com/embed.js";
        ig.onload = function () { try { window.instgrm.Embeds.process(); } catch (e) {} };
        document.body.appendChild(ig);
      }
      setTimeout(function () {
        [].forEach.call(ser.querySelectorAll(".ar-ig-k"), function (k) {
          if (k.querySelector("iframe") || k.classList.contains("ar-ig-yedek")) return;
          var l = k.querySelector("a"); if (!l) return;
          k.className += " ar-ig-yedek";
          k.innerHTML = "<i>" + IG_SVG + '</i><a target="_blank" rel="noopener" href="' + l.getAttribute("href") + '">Instagram\'da izle</a>';
        });
      }, 12000);
    }
    function ekle(m) {
      var html = "";
      for (var i = 0; i < m && sayi < INSTA_GONDERILER.length; i++, sayi++) {
        var u = INSTA_GONDERILER[sayi];
        html += '<div class="ar-ig-k"><blockquote class="instagram-media" data-instgrm-permalink="' + u + '" data-instgrm-version="14" style="margin:0;width:100%;min-width:0;max-width:100%"><a href="' + u + '" target="_blank" rel="noopener">Instagram gönderisini görüntüle</a></blockquote></div>';
      }
      ser.insertAdjacentHTML("beforeend", html);
      if (sayi >= INSTA_GONDERILER.length) dugme.style.display = "none";
      isle();
    }
    function basla() { if (basladi) return; basladi = true; ekle(8); }
    dugme.addEventListener("click", function () { ekle(6); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (g) { if (g[0].isIntersecting) { io.disconnect(); basla(); } }, { rootMargin: "500px 0px" });
      io.observe(kok);
    } else basla();
  }
  var anaKuruldu = false;
  // kategori kutuları: her kategorinin ilk ürün resmi Ticimax kategori sayfasından otomatik alınır (12 saat önbellek)
  function katOto(kok) {
    var kutular = [].slice.call(kok.querySelectorAll(".ar-kt"));
    var oto = kutular.filter(function (k) { return k.hasAttribute("data-oto"); });
    if (!oto.length || !window.fetch) return;
    var ANAH = "arKatGorsel1", veri = null;
    try { var c = JSON.parse(localStorage.getItem(ANAH) || "null"); if (c && Date.now() - c.t < 432e5) veri = c.g; } catch (e) {}
    function dosya(src) { var m = /\/UrunResimleri\/(?:buyuk|thumb|kucuk|orta)\/([^"'?\s]+)/.exec(src || ""); return m ? m[1] : ""; }
    function uygula(g) {
      var kul = {};
      kutular.forEach(function (k) { var im = k.querySelector("img"); var d = im && dosya(im.getAttribute("src")); if (d && !k.hasAttribute("data-oto")) kul[d] = 1; });
      oto.forEach(function (k) {
        var liste = g[k.getAttribute("href")] || [], d = "";
        for (var i = 0; i < liste.length && !d; i++) if (!kul[liste[i]]) d = liste[i];
        if (!d) return;
        kul[d] = 1;
        var im = k.querySelector("img"); if (!im) return;
        var r = gorsel("t:" + d, 480);
        if (im.getAttribute("src") === r.src) return;
        im.onerror = function () { this.onerror = null; this.src = r.yedek; };
        im.src = r.src;
      });
    }
    if (veri) { uygula(veri); return; }
    var adresler = [];
    oto.forEach(function (k) { var h = k.getAttribute("href"); if (adresler.indexOf(h) < 0) adresler.push(h); });
    var g = {}, sira = 0, biten = 0;
    function sonraki() {
      if (sira >= adresler.length) return;
      var h = adresler[sira++];
      fetch(h, { credentials: "same-origin" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
        var i = t.indexOf('id="ProductPageProductList"'), liste = [];
        if (i >= 0) {
          var re = /class="productImage"[\s\S]{0,400}?<img[^>]*?(?:data-original|src)=["']([^"']+)["']/g, m;
          re.lastIndex = i;
          while ((m = re.exec(t)) && liste.length < 6) { var d = dosya(m[1]); if (d && liste.indexOf(d) < 0) liste.push(d); }
        }
        g[h] = liste;
      }).catch(function () {}).then(function () {
        biten++;
        if (biten === adresler.length) {
          uygula(g);
          try { localStorage.setItem(ANAH, JSON.stringify({ t: Date.now(), g: g })); } catch (e) {}
        } else sonraki();
      });
    }
    function basla() { for (var j = 0; j < 3; j++) sonraki(); }
    if (document.readyState === "complete") setTimeout(basla, 300); else window.addEventListener("load", function () { setTimeout(basla, 300); });
  }

  function anaSayfa() {
    if (anaKuruldu || !anaSayfaAcikMi()) return;
    var kap = document.getElementById("mainHolder_divDesign");
    if (!kap) return;
    anaKuruldu = true;
    var s = document.createElement("style");
    s.textContent = ANA_CSS;
    document.head.appendChild(s);
    if (!document.getElementById("ar-lato")) {
      var f = document.createElement("link"); f.id = "ar-lato"; f.rel = "stylesheet";
      f.href = "https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap";
      document.head.appendChild(f);
    }
    document.body.classList.add("ar-ana");
    var B = anaBolumler(panelBloklari(kap).P);
    panelBloklariniGizle();
    [B.kat, B.rhk, B.hero, B.hizli].forEach(function (b) { kap.insertBefore(b, kap.firstChild); });
    var kd = B.kat.querySelector(".ar-kat-d"), kg = B.kat.querySelector(".ar-kat-g");
    if (kd) kd.addEventListener("click", function () { kg.classList.add("ar-hepsi"); kd.style.display = "none"; });
    sliderKur(B.studyo);
    katOto(B.kat);
    // seçkin ürünler: /seckin-urunler kategori sayfasındaki gerçek ürünlerden
    var sira = [B.seckin, B.studyo, B.magaza, B.sektor, B.surec, B.proje];
    var ref = B.kat;
    sira.forEach(function (b) { ref.parentNode.insertBefore(b, ref.nextSibling); ref = b; });
    var u2 = document.getElementById("urunblok_2"); if (u2) u2.className += " ar-gizli";
    try {
      fetch("/seckin-urunler", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
        if (!t) return;
        var d = new DOMParser().parseFromString(t, "text/html");
        var kay = d.querySelector("#ProductPageProductList") || d;
        urunSlider(B.seckin, kay, true);
      }).catch(function () {});
    } catch (e) {}
    kap.appendChild(B.alt);
    instaKur(B.proje);
    // Ticimax kaydırıcılarında otomatik kaymayı durdur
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
    ".mobile-menu-item .newMenuBtnClick a:after{content:'MENÜ';display:block;font-size:10px;font-weight:800;letter-spacing:.04em;margin-top:3px;color:#252A27;font-family:inherit}}",
    /* kendi kategori çekmecemiz */
    ".ar-cek-ort{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483000;opacity:0;pointer-events:none;transition:opacity .2s}",
    ".ar-cek{position:fixed;top:0;left:0;bottom:0;width:min(88vw,380px);background:#fff;z-index:2147483001;transform:translateX(-102%);transition:transform .25s;display:flex;flex-direction:column;font-family:inherit;color:#252A27;box-sizing:border-box}",
    ".ar-cek *{box-sizing:border-box}",
    "body.ar-cek-acik .ar-cek{transform:none}body.ar-cek-acik .ar-cek-ort{opacity:1;pointer-events:auto}body.ar-cek-acik{overflow:hidden}",
    ".ar-cek-bas{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #eee}",
    ".ar-cek-bas b{font-size:19px;font-weight:800}",
    ".ar-cek-kapat{width:40px;height:40px;border:0;background:#EAE5DB;border-radius:50%;font-size:22px;line-height:1;cursor:pointer;color:#252A27}",
    ".ar-cek-ic{flex:1;overflow-y:auto;padding:6px 0 16px}",
    ".ar-cek-grup{border-bottom:1px solid #f0ede9}",
    ".ar-cek-ana{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:15px 18px;background:none;border:0;font:inherit;font-size:15px;font-weight:800;color:#252A27;text-align:left;cursor:pointer;text-decoration:none!important}",
    ".ar-cek-ana em{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%;background:#EAE5DB;color:#252A27;display:inline-flex;align-items:center;justify-content:center}",
    ".ar-cek-ana em:after{content:'';width:9px;height:9px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .2s}",
    ".ar-cek-grup.ar-acik .ar-cek-ana em:after{transform:rotate(-135deg) translateY(-2px)}",
    ".ar-cek-alt{display:none;padding:0 18px 14px}",
    ".ar-cek-grup.ar-acik .ar-cek-alt{display:block}",
    ".ar-cek-alt a{display:block;padding:11px 14px;margin-top:6px;border-radius:10px;background:#EAE5DB;color:#252A27!important;font-size:14.5px;font-weight:600;text-decoration:none!important}",
    ".ar-cek-alt a.ar-tumu-k{background:none;border:1.5px solid #252A27;color:#252A27!important;font-weight:800}",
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
        return '<div class="ar-cek-grup"><button type="button" class="ar-cek-ana" aria-expanded="false">' + bas(g[0]) + "<em></em></button>" +
          '<div class="ar-cek-alt">' + g[2].map(function (x) { return '<a href="' + x[1] + '">' + x[0] + "</a>"; }).join("") +
          '<a class="ar-tumu-k" href="' + g[1] + '">Tüm ' + g[0].toLocaleLowerCase("tr-TR") + " ürünleri</a></div></div>";
      }).join("") + "</div>" +
      '<div class="ar-cek-alts"><a style="background:#1f6feb" href="tel:' + AYAR.aramaLink + '">' + TEL_SVG + "Ara</a>" +
      '<a style="background:#25d366" target="_blank" rel="noopener" href="' + wa + '">' + WA_SVG + "WhatsApp</a>" +
      '<a style="background:#d6249f" target="_blank" rel="noopener" href="' + ig + '">' + IG_SVG + "Instagram</a></div>";
    document.body.appendChild(ort); document.body.appendChild(cek);
    var sonOdak = null;
    function kapat() { document.body.classList.remove("ar-cek-acik"); if (sonOdak && sonOdak.focus) { try { sonOdak.focus(); } catch (e) {} } }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("ar-cek-acik")) kapat(); });
    ort.addEventListener("click", kapat);
    cek.querySelector(".ar-cek-kapat").addEventListener("click", kapat);
    cek.addEventListener("click", function (e) {
      var b = e.target.closest("button.ar-cek-ana");
      if (b) { var ac = b.parentNode.classList.toggle("ar-acik"); b.setAttribute("aria-expanded", ac ? "true" : "false"); }
    });
    // telefondaki üç çizgi düğmesi Ticimax menüsü yerine bu çekmeceyi açar
    document.addEventListener("click", function (e) {
      if (window.innerWidth > 991) return;
      var d = e.target.closest && e.target.closest(".mobile-menu-item .newMenuBtnClick, .mobile-menu-item .newMenuBtnClick a");
      if (!d) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      sonOdak = d;
      document.body.classList.add("ar-cek-acik");
      setTimeout(function () { var k = cek.querySelector(".ar-cek-kapat"); if (k) k.focus(); }, 60);
    }, true);
  }
  // ---------- Raf hesaplayıcı: hızlı açılış ----------
  var HESAP_ADRES = KAYNAK + "raf-hesapla-uygulama.js" + ((BU_ADRES.split("site-geneli.js")[1]) || "");
  var hesapOnYuklendi = false;
  function hesapOnYukle() {
    if (hesapOnYuklendi || !document.head) return;
    hesapOnYuklendi = true;
    var l = document.createElement("link"); l.rel = "prefetch"; l.as = "script"; l.href = HESAP_ADRES;
    document.head.appendChild(l);
  }
  var RH_IK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8v3H8z"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/></svg>';
  function rhButon() {
    var liste = [].slice.call(document.querySelectorAll('#rh-buton a, #divCenterBlock a[href="/raf-hesaplama"][style]'));
    liste.forEach(function (a) {
      if (a.getAttribute("data-ar") || !/Kendi Raf/i.test(a.textContent)) return;
      a.setAttribute("data-ar", "1");
      a.className = "ar-rh";
      a.removeAttribute("style");
      a.innerHTML = '<span class="ar-rh-ik">' + RH_IK + '</span><span class="ar-rh-t"><b>Kendi Rafını Kendin Hesapla</b>' +
        "<small>Duvar ölçünü gir; kaç raf sığacağını ve fiyatını hemen gör.</small></span>" +
        '<span class="ar-rh-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
      ["pointerenter", "touchstart", "focus"].forEach(function (o) { a.addEventListener(o, hesapOnYukle, { passive: true }); });
    });
  }
  // hesaplayıcıya bağlantı olan sayfalarda dosyayı boşta önceden indir (tıklayınca beklemesin)
  function hesapBaglantisi() {
    if (hesapOnYuklendi) return;
    if (document.querySelector('a[href*="/raf-hesaplama"]')) {
      if (window.requestIdleCallback) requestIdleCallback(hesapOnYukle, { timeout: 3000 }); else setTimeout(hesapOnYukle, 1500);
    }
  }
  // /raf-hesaplama sayfasında: sayfanın tamamını beklemeden kökü hazırla ve hesaplayıcıyı yükle
  var hesapBetikEklendi = false;
  var ISKELET = '<div class="ar-rh-isk" aria-busy="true"><h2>Kendi Rafını Kendin Hesapla</h2><p>Hesaplayıcı hazırlanıyor…</p><div><i></i><i></i><i></i><i></i></div></div>';
  function hesapSayfasiErken() {
    if (location.pathname.replace(/\/+$/, "").toLowerCase() !== "/raf-hesaplama") return true;
    var mevcut = document.getElementById("raf-hesapla-uygulama");
    if (mevcut) {
      // yükleyici kökü boş oluşturduysa hesaplayıcı gelene kadar iskelet göster
      if (!mevcut.dataset.ok && !mevcut.children.length) mevcut.innerHTML = ISKELET;
      // kök sayfa içeriğinde hazırsa hesaplayıcıyı beklemeden yükle (yükleyici zaten yüklediyse tekrar çalışmaz)
      if (!mevcut.dataset.ok && !hesapBetikEklendi) { hesapBetikEklendi = true; var b = document.createElement("script"); b.src = HESAP_ADRES; document.head.appendChild(b); }
      return true;
    }
    var alan = document.getElementById("divCenterBlock");
    if (!alan || !document.querySelector("footer")) return false;
    var kok = document.createElement("div");
    kok.id = "raf-hesapla-uygulama";
    kok.innerHTML = ISKELET;
    var eski = document.getElementById("raf-secim"), yer = null;
    // sayfadaki hazır seçim kartları hesaplayıcı yüklenene kadar görünür kalsın
    if (eski) { eski.parentNode.replaceChild(kok, eski); kok.innerHTML = ""; kok.appendChild(eski); }
    else {
      alan.querySelectorAll("p, div, span").forEach(function (e) { if (!yer && e.children.length === 0 && /Raf hesaplay/i.test(e.textContent)) yer = e; });
      if (yer) yer.parentNode.replaceChild(kok, yer); else alan.appendChild(kok);
    }
    hesapBetikEklendi = true;
    var s = document.createElement("script"); s.src = HESAP_ADRES; document.head.appendChild(s);
    return true;
  }

  // ---- SEPET PANELİ: Ticimax'ın sağdan açılan sepetini sadeleştirir
  //  tek toplam (KDV dahil), satırlarda KDV dahil fiyat, altta sabit "Siparişi tamamla / Sepete git / Alışverişe devam et",
  //  sepete ekleyince "Sepete eklendi" bildirimi, silince "Geri al"
  var spEklendi = null, spGeri = null, spSildi = null;
  function spModel() { try { return window.cart.get.model.cart.products || []; } catch (e) { return []; } }
  function spKapat(g) {
    var k = g.querySelector(".header-close-btn");
    if (k) k.click(); else { g.parentNode && g.parentNode.removeChild(g); document.body.style.overflow = "auto"; document.body.classList.remove("modalOpen"); }
  }
  function spDuzenle(g) {
    var sag = g.querySelector(".miniCartRigth"), sc = sag && sag.querySelector(".miniCartRigthScroll");
    if (!sag || !sc) return;
    var top = sc.querySelector(".miniCartTotalAmountBottom"), alt = sag.querySelector(".ar-sp-alt");
    if (top) {
      if (!alt) { alt = document.createElement("div"); alt.className = "ar-sp-alt"; sag.appendChild(alt); }
      alt.innerHTML = "";
      var btn = top.nextElementSibling;
      alt.appendChild(top);
      if (btn && btn.classList.contains("miniCartSatir2")) {
        alt.appendChild(btn);
        var fo = btn.querySelector(".fastOrderUrlButton span"); if (fo) fo.textContent = "Siparişi tamamla";
      }
      var c1 = top.querySelector(".miniCartCol1"); if (c1) c1.textContent = "Toplam (KDV dahil)";
      var dv = document.createElement("button"); dv.type = "button"; dv.className = "ar-sp-devam"; dv.textContent = "Alışverişe devam et";
      dv.addEventListener("click", function () { spKapat(g); });
      alt.appendChild(dv);
    } else if (alt && !sag.querySelector(".miniCartItem")) alt.parentNode.removeChild(alt);
    // satır fiyatları: KDV dahil (Ticimax panelde KDV hariç gösteriyor)
    var M = spModel();
    sag.querySelectorAll(".miniCartItem").forEach(function (it) {
      var inp = it.querySelector("input.txtMiniSepetAdet");
      if (!inp) return;
      var id = inp.id.replace("minisepetadet", ""), p = M.filter(function (x) { return x.basketProductId === id; })[0];
      if (!p) return;
      var f = it.querySelector(".DiscountPrice"), yeni = p.productTotalPriceVatIncludedStr;
      if (f && yeni && f.textContent !== yeni) f.textContent = yeni;
      var sil = it.querySelector(".miniCartButtonSil a");
      if (sil && !sil.title) { sil.title = "Sepetten çıkar"; sil.setAttribute("aria-label", "Sepetten çıkar: " + p.productName); }
      var yeniMi = spEklendi && Date.now() - spEklendi.t < 10000 && (p.variantId === spEklendi.v || p.cardId === spEklendi.k);
      if (yeniMi !== it.classList.contains("ar-sp-yeni")) it.classList.toggle("ar-sp-yeni", yeniMi);
    });
    // "sepete eklendi" bildirimi (ekledikten sonraki 10 saniye)
    var ok = sc.querySelector(".ar-sp-ok"), goster = spEklendi && Date.now() - spEklendi.t < 10000 && sag.querySelector(".miniCartItem");
    if (goster && !ok) { ok = document.createElement("div"); ok.className = "ar-sp-ok"; ok.textContent = "Ürün sepetinize eklendi"; sc.insertBefore(ok, sc.firstChild); }
    else if (!goster && ok) ok.parentNode.removeChild(ok);
  }
  function spGeriGoster(p) {
    var eski = document.querySelector(".ar-sp-geri"); if (eski) eski.parentNode.removeChild(eski);
    var d = document.createElement("div"); d.className = "ar-sp-geri"; d.setAttribute("role", "status");
    d.innerHTML = "<span></span><button type=\"button\">Geri al</button>";
    d.querySelector("span").textContent = "Ürün sepetten çıkarıldı";
    d.querySelector("button").addEventListener("click", function () {
      d.parentNode && d.parentNode.removeChild(d);
      try {
        var m = window.cart.add.createModel();
        m.productId = p.cardId; m.variantId = p.variantId; m.piece = p.piece || 1;
        window.cart.add.model = m; window.cart.settings.render.side = true;
        window.cart.add.execute();
      } catch (e) { location.href = p.productUrl || "/"; }
    });
    document.body.appendChild(d);
    clearTimeout(spGeri); spGeri = setTimeout(function () { d.parentNode && d.parentNode.removeChild(d); }, 7000);
  }
  function sepetPaneli() {
    if (window.cart && window.cart.add && !window.cart.add.arSarili && typeof window.cart.add.onExecuted === "function") {
      var o = window.cart.add.onExecuted;
      window.cart.add.onExecuted = function (n) {
        try { if (n && !n.isError) spEklendi = { t: Date.now(), v: window.cart.add.model.variantId, k: window.cart.add.model.productId }; } catch (e) {}
        return o.apply(this, arguments);
      };
      window.cart.add.arSarili = true;
    }
    if (!document.body.dataset.arSil) {
      document.body.dataset.arSil = "1";
      // silmeden önce ürün bilgisini al: silindikten sonra "Geri al" ile tekrar eklenebilsin
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("#globalLiteCart .miniCartButtonSil a");
        if (!a) return;
        var m = /executeClient\((\d+),\s*'([^']+)'/.exec(a.getAttribute("onclick") || "");
        if (!m) return;
        var p = spModel().filter(function (x) { return x.basketProductId === m[2]; })[0];
        if (p) setTimeout(function () { spGeriGoster(p); }, 300);
        // Ticimax'ın ortada açtığı "ürün çıkarıldı" kutusu gereksiz: altta "Geri al" bildirimi var
        document.body.classList.add("ar-sp-sildi");
        clearTimeout(spSildi); spSildi = setTimeout(function () { document.body.classList.remove("ar-sp-sildi"); }, 4000);
      }, true);
    }
    var g = document.getElementById("globalLiteCart");
    if (!g) return;
    if (!g.dataset.ar) {
      g.dataset.ar = "1";
      // panelin dışındaki karanlık alana dokununca kapansın
      g.addEventListener("click", function (e) { if (e.target === g) spKapat(g); });
      var bekle = 0;
      new MutationObserver(function () { if (!bekle) bekle = requestAnimationFrame(function () { bekle = 0; try { spDuzenle(g); } catch (e) {} }); })
        .observe(g, { childList: true, subtree: true });
    }
    spDuzenle(g);
  }

  function calis() { try { sepetPaneli(); } catch (e) {} try { rhButon(); hesapBaglantisi(); hesapSayfasiErken(); } catch (e) {} try { urunSayfasi(); kartlar(); } catch (e) {} try { panelBloklariniGizle(); } catch (e) {} try { anaSayfa(); } catch (e) {} try { ekler(); } catch (e) {} }
  var zaman;
  function baslat() {
    calis();
    // Ticimax ürün listelerini ve sliderları sonradan doldurur: değişiklikleri izleyip tekrar bak
    new MutationObserver(function () { clearTimeout(zaman); zaman = setTimeout(calis, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  // yükleyicinin ana sayfada eski blokları saklayan stili (#ar-bekle): iş bitince kaldırılır
  function bekleKaldir() { var b = document.getElementById("ar-bekle"); if (b && b.parentNode) b.parentNode.removeChild(b); }
  if (document.readyState === "loading") {
    // sayfanın tamamını beklemeden: ana içerik ve alt bilgi (footer) gelince ana sayfayı hemen kur
    var hesapSay = 0;
    (function hesapErken() {
      var bitti = false;
      try { bitti = hesapSayfasiErken(); } catch (e) { bitti = true; }
      if (!bitti && document.readyState === "loading" && hesapSay++ < 400) setTimeout(hesapErken, 25);
    })();
    var erkenSay = 0;
    (function erken() {
      if (document.getElementById("mainHolder_divDesign") && document.querySelector("footer")) {
        try { panelBloklariniGizle(); anaSayfa(); } catch (e) {}
        if (anaKuruldu) bekleKaldir();
        return;
      }
      if (document.readyState === "loading" && erkenSay++ < 400) setTimeout(erken, 25);
    })();
    document.addEventListener("DOMContentLoaded", function () { baslat(); bekleKaldir(); });
  } else { try { hesapSayfasiErken(); } catch (e) {} baslat(); bekleKaldir(); }
})();
