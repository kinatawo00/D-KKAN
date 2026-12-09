/* Acar Raf site geneli eklentiler (tüm sayfalarda çalışır; birlestir.py ile site-geneli.js olarak yayınlanır).
   Vitrin ürünleri (stok kodu VTR ile başlayan ya da fiyatı 0 olan ürünler) satışa kapalıdır:
   fiyat, adet ve sepete ekle düğmeleri gizlenir; yerine "Teklif alın" kutusu (WhatsApp + telefon) gösterilir. */
(function () {
  if (window.AcarRafSiteGeneli) return;
  window.AcarRafSiteGeneli = 1;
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

  function calis() { try { urunSayfasi(); kartlar(); } catch (e) {} }
  var zaman;
  function baslat() {
    calis();
    // Ticimax ürün listelerini ve sliderları sonradan doldurur: değişiklikleri izleyip tekrar bak
    new MutationObserver(function () { clearTimeout(zaman); zaman = setTimeout(calis, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat); else baslat();
})();
