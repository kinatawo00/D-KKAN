/* Kendi Rafını Kendin Hesapla - acarraf.com (birlestir.py ile üretilir, elle düzenlemeyin) */
(function () {
  function baslat() {
    var kok = document.getElementById("raf-hesapla-uygulama");
    if (!kok) return;
    var ok = kok.dataset.ok;
    if (ok && ok !== "s") return;
    if (ok === "s" && +kok.dataset.v > 29967011) return; // sayfa daha yeni: eski uygulama dokunmaz
    kok.dataset.ok = "1";
    kok.dataset.v = "29967011";
    kok.innerHTML = "<div id=\"raf-secim\">\n  <p class=\"rs-etiket\">Raf konfigüratörü</p>\n  <h2 class=\"rs-bas\">Kendi Rafını Kendin Hesapla</h2>\n  <p class=\"rs-alt\">İhtiyacınıza uygun raf sistemini seçin, ölçülerinizi belirleyin ve fiyatınızı anında hesaplayın.</p>\n  <div class=\"rs-kartlar\">\n    <button type=\"button\" class=\"rs-kart\" data-sec=\"celik\">\n      <span class=\"rs-gorsel\"><img src=\"https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/ikonlar/raf-celik.svg\" alt=\"\" width=\"400\" height=\"300\" decoding=\"async\"></span>\n      <b>Çelik Raf Hesapla</b>\n      <span class=\"rs-acik\">Arşiv, depo ve ev kullanımı için modüler, cıvatalı çelik raf sistemleri.</span>\n      <span class=\"rs-cta\"><span>Hesaplamaya Başla</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h15M14 6.5l5.5 5.5-5.5 5.5\"/></svg></span>\n    </button>\n    <button type=\"button\" class=\"rs-kart\" data-sec=\"rack\">\n      <span class=\"rs-gorsel\"><img src=\"https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/ikonlar/raf-rack.svg\" alt=\"\" width=\"400\" height=\"300\" decoding=\"async\"></span>\n      <b>Hafif Rack Hesapla</b>\n      <span class=\"rs-acik\">Yüksek taşıma kapasitesine sahip traversli depolama sistemleri.</span>\n      <span class=\"rs-cta\"><span>Hesaplamaya Başla</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h15M14 6.5l5.5 5.5-5.5 5.5\"/></svg></span>\n    </button>\n    <button type=\"button\" class=\"rs-kart\" data-sec=\"market\">\n      <span class=\"rs-gorsel\"><img src=\"https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/ikonlar/raf-market.svg\" alt=\"\" width=\"400\" height=\"300\" decoding=\"async\"></span>\n      <b>Market Rafı Hesapla</b>\n      <span class=\"rs-acik\">Market ve perakende alanları için modüler teşhir sistemleri.</span>\n      <span class=\"rs-cta\"><span>Hesaplamaya Başla</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h15M14 6.5l5.5 5.5-5.5 5.5\"/></svg></span>\n    </button>\n    <button type=\"button\" class=\"rs-kart\" data-sec=\"magaza\">\n      <span class=\"rs-gorsel\"><img src=\"https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/ikonlar/raf-magaza.svg\" alt=\"\" width=\"400\" height=\"300\" decoding=\"async\"></span>\n      <b>Mağaza Sistemleri</b>\n      <span class=\"rs-acik\">Giyim mağazaları ve butiklere özel modüler duvar sistemleri.</span>\n      <span class=\"rs-cta\"><span>Hesaplamaya Başla</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h15M14 6.5l5.5 5.5-5.5 5.5\"/></svg></span>\n    </button>\n  </div>\n  <div class=\"rs-ust\" hidden><button type=\"button\" class=\"rs-geri\">&larr; Raf tipini değiştir</button><span class=\"rs-secili\"></span></div>\n  <div class=\"rs-panel\" data-panel=\"celik\" hidden>\n<div id=\"raf-hesap\">Raf hesaplayıcı yükleniyor...</div>\n\n  </div>\n  <div class=\"rs-panel\" data-panel=\"rack\" hidden>\n<div id=\"rack-hesap\">Hafif rack hesaplayıcı yükleniyor...</div>\n\n  </div>\n  <div class=\"rs-panel\" data-panel=\"market\" hidden>\n<div id=\"market-hesap\">Market rafı hesaplayıcı yükleniyor...</div>\n\n  </div>\n  <div class=\"rs-panel\" data-panel=\"magaza\" hidden>\n<div id=\"magaza-hesap\">Mağaza sistemleri hesaplayıcı yükleniyor...</div>\n\n  </div>\n</div>";

/* Fiyat teklifi PDF: hesaplayıcı sonucunu çizimler ve fiyat dökümüyle PDF dosyası olarak indirir (html2pdf).
   Kütüphane yüklenemezse yedek olarak yazdırma penceresi açılır. */
(function () {
  if (window.AcarRafTeklif) return;
  var FIRMA = {
    ad: "ACAR RAF",
    telefon: "0537 660 53 48",
    web: "www.acarraf.com",
    adres: "Çınardere Mah., Ankara Cad. No:25, Pendik / İstanbul"
  };
  function kacis(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  var KUTUPHANE = "https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js";
  var kutuphaneSozu = null;
  function kutuphaneYukle() {
    if (window.html2pdf) return Promise.resolve();
    if (kutuphaneSozu) return kutuphaneSozu;
    kutuphaneSozu = new Promise(function (tamam, hata) {
      var s = document.createElement("script");
      s.src = KUTUPHANE;
      s.onload = function () { window.html2pdf ? tamam() : hata(new Error("html2pdf yok")); };
      s.onerror = function () { kutuphaneSozu = null; hata(new Error("kütüphane yüklenemedi")); };
      document.head.appendChild(s);
    });
    return kutuphaneSozu;
  }

  // teklif sayfasının stili; "K" ön ekiyle sitenin kendi stillerinden ayrılır
  function teklifCss(K) {
    return [
      K + "{box-sizing:border-box;width:760px;background:#fff;color:#1b1b1b;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.45;padding:28px 34px;text-align:left}",
      K + " *{box-sizing:border-box;font-family:inherit}",
      K + " .ust{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;border-bottom:3px solid #e2701f;padding-bottom:10px;margin-bottom:14px}",
      K + " h1{margin:0;font-size:28px;letter-spacing:.04em;color:#1b1b1b;font-weight:800}",
      K + " h1 span{color:#e2701f}",
      K + " .alt{font-size:15px;color:#555}",
      K + " .sag{text-align:right;font-size:12px;color:#555}",
      K + " .sag b{color:#1b1b1b;font-size:13px}",
      K + " h2{font-size:16px;margin:16px 0 8px;color:#1b1b1b;font-weight:700}",
      K + " ul{margin:0;padding-left:18px}",
      K + " li{margin:2px 0}",
      K + " figure{margin:0 0 10px;background:#f6f6f6;border-radius:8px;padding:8px}",
      K + " figure svg," + K + " figure img{display:block;width:100%;height:auto;max-height:300px;object-fit:contain}",
      K + " figcaption{font-size:12px;font-weight:700;margin-bottom:4px}",
      K + " table{width:100%;border-collapse:collapse;font-size:12px;border:0;margin:0}",
      K + " th{text-align:left;background:#2f3338;color:#fff;padding:6px;font-weight:600;border:0}",
      K + " td{padding:5px 6px;border:0;border-bottom:1px solid #e3e3e3;vertical-align:top;background:#fff}",
      K + " td small{color:#777}",
      K + " .r{text-align:right;white-space:nowrap}",
      K + " .toplam{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:12px 14px;background:#fff5ee;border-radius:8px;font-size:18px;font-weight:800}",
      K + " .not{font-size:11px;color:#555;margin:10px 0 0}",
      K + " .alt-bilgi{margin-top:16px;border-top:1px solid #ddd;padding-top:8px;font-size:11px;color:#444}"
    ].join("");
  }

  // v: { urun, ozet: [satır], plan: svg, cizimler: [{ baslik, svg }], tablo: tablo HTML, toplam: metin, etiket }
  function teklifIcerik(v, no, tarih) {
    return '<div class="ust"><div><h1>ACAR <span>RAF</span></h1><div class="alt">Fiyat Teklifi · ' + kacis(v.urun) + "</div></div>" +
      '<div class="sag"><b>' + tarih + "</b><br>Teklif no: " + no + "<br>Tel / WhatsApp: " + FIRMA.telefon + "<br>" + FIRMA.web + "</div></div>" +
      "<h2>Kurulum özeti</h2><ul>" + v.ozet.map(function (s) { return "<li>" + kacis(s) + "</li>"; }).join("") + "</ul>" +
      (v.plan ? "<h2>Oda planı</h2><figure>" + v.plan + "</figure>" : "") +
      (v.cizimler.length ? "<h2>Raf yerleşimi</h2>" + v.cizimler.map(function (c) { return "<figure><figcaption>" + kacis(c.baslik) + "</figcaption>" + c.svg + "</figure>"; }).join("") : "") +
      "<h2>Fiyat dökümü</h2>" + v.tablo +
      '<div class="toplam"><span>' + kacis(v.etiket || "Toplam (KDV dahil)") + "</span><span>" + kacis(v.toplam) + "</span></div>" +
      '<p class="not">Fiyatlara KDV dahildir. Montaj ve nakliye dahil değildir. Fiyatlar teklif tarihinde geçerlidir.</p>' +
      '<div class="alt-bilgi">Sipariş ve bilgi için: <b>' + FIRMA.telefon + "</b> (telefon / WhatsApp) · " + FIRMA.adres + " · " + FIRMA.web + "</div>";
  }

  // yedek yöntem: yazdırma penceresi (PDF kütüphanesi yüklenemezse)
  function yazdirmaPenceresi(icerik, no) {
    var w = window.open("", "_blank");
    if (!w) { alert("PDF hazırlanamadı. Lütfen tarayıcınızın açılır pencere engelini kapatıp tekrar deneyin."); return; }
    w.document.open();
    w.document.write("<!DOCTYPE html><html lang=\"tr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Acar Raf Teklif " + no + "</title><style>@page{size:A4;margin:12mm}body{margin:0}" + teklifCss(".art-teklif") + ".art-teklif{width:auto;max-width:800px;margin:0 auto}</style></head><body><div class=\"art-teklif\">" + icerik + "</div></body></html>");
    w.document.close();
    w.focus();
    setTimeout(function () { try { w.print(); } catch (e) {} }, 600);
  }

  window.AcarRafTeklif = function (v, dugme) {
    var simdi = new Date();
    var tarih = simdi.toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
    var no = "AR-" + simdi.getFullYear() + String(simdi.getMonth() + 1).padStart(2, "0") + String(simdi.getDate()).padStart(2, "0") +
      "-" + String(simdi.getHours()).padStart(2, "0") + String(simdi.getMinutes()).padStart(2, "0");
    var icerik = teklifIcerik(v, no, tarih);
    var eskiYazi = dugme ? dugme.textContent : "";
    if (dugme) { dugme.disabled = true; dugme.textContent = "PDF hazırlanıyor..."; }
    function bitir() { if (dugme) { dugme.disabled = false; dugme.textContent = eskiYazi; } }
    kutuphaneYukle().then(function () {
      // teklifi ekran dışında oluştur, PDF'e çevir, indir
      var kap = document.createElement("div");
      kap.style.cssText = "position:absolute;left:0;top:0;width:760px;z-index:-1;pointer-events:none";
      kap.innerHTML = "<div class=\"art-teklif\"><style>" + teklifCss(".art-teklif") + "</style>" + icerik + "</div>";
      document.body.appendChild(kap);
      var kaynak = kap.querySelector(".art-teklif");
      return window.html2pdf().set({
        margin: [8, 8, 10, 8],
        filename: "Acar-Raf-Teklif-" + no + ".pdf",
        image: { type: "jpeg", quality: 0.95 },
        // sayfa aşağı kaydırılmışken boş görüntü alınmasın diye kaydırma sıfırlanır
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", logging: false, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: ["figure", "tr", ".toplam", ".ust", "h2"] }
      }).from(kaynak).save().then(function () { kap.remove(); bitir(); }, function (e) { kap.remove(); throw e; });
    }).catch(function () {
      bitir();
      yazdirmaPenceresi(icerik, no);
    });
  };

  // hesaplayıcının ekrandaki sonucundan teklif verisini toplar
  // SVG çizimini PNG resme çevirir (PDF kütüphanesi SVG yerine resmi güvenilir işler)
  function svgResim(svg) {
    return new Promise(function (tamam) {
      var k = svg.cloneNode(true);
      var vb = (k.getAttribute("viewBox") || "0 0 800 400").split(/[\s,]+/).map(Number);
      var gen = 1600, yuk = Math.max(1, Math.round(gen * vb[3] / vb[2]));
      k.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      k.setAttribute("font-family", "Arial, Helvetica, sans-serif");
      k.setAttribute("width", gen); k.setAttribute("height", yuk);
      k.removeAttribute("style");
      var metin = new XMLSerializer().serializeToString(k);
      var img = new Image();
      img.onload = function () {
        var c = document.createElement("canvas"); c.width = gen; c.height = yuk;
        var x = c.getContext("2d"); x.fillStyle = "#f6f6f6"; x.fillRect(0, 0, gen, yuk); x.drawImage(img, 0, 0, gen, yuk);
        try { tamam('<img alt="" src="' + c.toDataURL("image/png") + '">'); } catch (e) { tamam(svg.outerHTML); }
      };
      img.onerror = function () { tamam(svg.outerHTML); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(metin);
    });
  }

  window.AcarRafTeklifTopla = function (kok, urun, ozetMetni, secici) {
    var dugme = document.activeElement && document.activeElement.tagName === "BUTTON" ? document.activeElement : null;
    var parcalar = [];
    kok.querySelectorAll(secici.duvar).forEach(function (d) {
      var s = d.querySelector("svg"), h = d.querySelector("h4");
      if (s) parcalar.push({ baslik: h ? h.textContent : "", svg: s });
    });
    var plan = secici.plan ? kok.querySelector(secici.plan) : null;
    var tablo = kok.querySelector("table").cloneNode(true);
    tablo.removeAttribute("class");
    var ozet = ozetMetni.split("\n").filter(function (s) {
      return s && !/^Merhaba/.test(s) && !/^Toplam/.test(s) && s.charAt(0) !== "•" && !/^https?:/.test(s);
    });
    var toplam = kok.querySelector(secici.toplam).textContent;
    Promise.all([plan ? svgResim(plan) : Promise.resolve("")].concat(parcalar.map(function (c) { return svgResim(c.svg); }))).then(function (resimler) {
      window.AcarRafTeklif({
        urun: urun, ozet: ozet, plan: resimler[0],
        cizimler: parcalar.map(function (c, i) { return { baslik: c.baslik, svg: resimler[i + 1] }; }),
        tablo: tablo.outerHTML, toplam: toplam, etiket: secici.etiket
      }, dugme);
    });
  };
})();


/* Ortak araçlar: duvardaki kapı / kolon / girinti / engeller ve 3D görünüm (three.js).
   Çelik raf, hafif rack ve market rafı hesaplayıcıları kullanır. */
(function () {
  if (window.AcarRafOrtak) return;
  var O = {};

  // ---- ENGELLER
  // tip: kapi | kolon | girinti | engel. x: duvarın başından (cm), g: genişlik, d: derinlik, h: yükseklik (diğer engel)
  O.TIPLER = {
    kapi:    { ad: "Kapı", g: 90, d: 0 },
    kolon:   { ad: "Kolon / çıkıntı", g: 40, d: 30 },
    girinti: { ad: "Girinti (niş)", g: 120, d: 30 },
    engel:   { ad: "Diğer engel (radyatör, pano vb.)", g: 80, d: 15, h: 70 },
    esek:    { ad: "Eşek askılık (duvar önü)", g: 120, d: 50, h: 160 },
    ayna:    { ad: "Ayna (duvar önü)", g: 60, d: 5, h: 180 }
  };
  O.YUKSEKLIKLI = { engel: 1, esek: 1, ayna: 1 };
  O.yeniEngel = function (tip, W) {
    var T = O.TIPLER[tip] || O.TIPLER.kolon;
    return { tip: tip, x: Math.max(0, Math.round(((W || 300) - T.g) / 2)), g: T.g, d: T.d, h: T.h || 0, duvar: 0 };
  };
  // duvar üzerinde geçerli (duvar içine kırpılmış) engeller
  O.kirp = function (liste, W) {
    return (liste || []).map(function (e) {
      var x = Math.max(0, Math.min(W, +e.x || 0));
      return { tip: e.tip, x: x, g: Math.min(+e.g || 0, W - x), d: +e.d || 0, h: +e.h || 0 };
    }).filter(function (e) { return e.g > 0; });
  };
  // [bas, son] aralığını engellere göre bölümlere ayırır. Kapı, kolon ve diğer engellerin önüne raf konmaz;
  // girinti ayrı bölüm olur (zk: duvardan geri çekilme, cm, eksi).
  O.bolumler = function (W, bas, son, liste) {
    var l = son > bas ? [{ bas: bas, son: son, zk: 0 }] : [];
    function cikar(s, e) {
      var y = [];
      l.forEach(function (q) {
        if (e <= q.bas || s >= q.son) { y.push(q); return; }
        if (s > q.bas) y.push({ bas: q.bas, son: s, zk: q.zk, ad: q.ad });
        if (e < q.son) y.push({ bas: e, son: q.son, zk: q.zk, ad: q.ad });
      });
      l = y;
    }
    function bol(s, e, zk, ad) {
      var y = [];
      l.forEach(function (q) {
        if (e <= q.bas || s >= q.son) { y.push(q); return; }
        if (s > q.bas) y.push({ bas: q.bas, son: s, zk: q.zk });
        y.push({ bas: Math.max(s, q.bas), son: Math.min(e, q.son), zk: zk, ad: ad });
        if (e < q.son) y.push({ bas: e, son: q.son, zk: q.zk });
      });
      l = y;
    }
    O.kirp(liste, W).forEach(function (e) {
      if (e.tip === "girinti") bol(e.x, e.x + e.g, -e.d, "Girinti içi"); else cikar(e.x, e.x + e.g);
    });
    return l.filter(function (p) { return p.son - p.bas > 0.01; });
  };
  O.yazi = function (e) {
    var T = O.TIPLER[e.tip] || {};
    return T.ad + ": başından " + e.x + " cm, genişlik " + e.g + " cm" + (e.tip !== "kapi" ? ", derinlik " + e.d + " cm" : "") + (O.YUKSEKLIKLI[e.tip] ? ", yükseklik " + e.h + " cm" : "");
  };

  // Giriş formu. on: sınıf ön eki (ör. "rh"), anahtar: data-eg değerinin başı (ör. duvar no),
  // duvarSayisi verilirse her satırda "Hangi duvarda?" seçimi olur. tipler: izin verilen tipler.
  O.form = function (on, anahtar, liste, secenek) {
    secenek = secenek || {};
    var tipler = secenek.tipler || ["kapi", "kolon", "girinti", "engel", "esek", "ayna"];
    var html = liste.map(function (e, j) {
      var k = anahtar + "|" + j + "|";
      var duvarSec = "";
      if (secenek.duvarSayisi) {
        var o = "";
        for (var q = 0; q < secenek.duvarSayisi; q++) o += '<option value="' + q + '"' + (e.duvar === q ? " selected" : "") + ">" + (q + 1) + ". duvar</option>";
        duvarSec = '<label class="' + on + '-f">Hangi duvarda?<select data-eg="' + k + 'duvar">' + o + "</select></label>";
      }
      return '<div class="' + on + '-eg"><div class="' + on + '-g">' +
        '<label class="' + on + '-f">Ne var?<select data-eg="' + k + 'tip">' + tipler.map(function (t) { return '<option value="' + t + '"' + (e.tip === t ? " selected" : "") + ">" + O.TIPLER[t].ad + "</option>"; }).join("") + "</select></label>" +
        duvarSec +
        '<label class="' + on + '-f">Duvarın başından (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + k + 'x" value="' + e.x + '"></label>' +
        '<label class="' + on + '-f">Genişlik (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + k + 'g" value="' + e.g + '"></label>' +
        (e.tip === "kapi" ? "" : '<label class="' + on + '-f">' + (e.tip === "girinti" ? "Derinlik: duvardan içeri (cm)" : "Derinlik: duvardan dışarı (cm)") + '<input type="number" inputmode="numeric" min="0" data-eg="' + k + 'd" value="' + e.d + '"></label>') +
        (O.YUKSEKLIKLI[e.tip] ? '<label class="' + on + '-f">Yükseklik (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + k + 'h" value="' + e.h + '"></label>' : "") +
        '</div><button type="button" class="' + on + '-egsil" data-egsil="' + anahtar + "|" + j + '">Kaldır</button></div>';
    }).join("");
    return html + '<button type="button" class="' + on + '-egekle" data-egekle="' + anahtar + '">+ ' + (secenek.dugme || "Kapı, kolon, girinti, eşek askılık, ayna veya engel ekle") + "</button>";
  };
  O.css = function (P, on) {
    return [
      P + " ." + on + "-eg{border-top:1px dashed var(--ln);padding-top:10px;margin-top:10px}",
      P + " ." + on + "-egsil{margin-top:8px;color:#c0392b}",
      P + " ." + on + "-egekle{margin-top:10px;font-weight:700;color:var(--a);border-color:var(--a);padding:8px 14px}",
      P + " ." + on + "-3dc{border-radius:10px;overflow:hidden;background:#eef0f2;touch-action:none;min-height:200px;margin-top:10px}",
      P + " ." + on + "-3dc canvas{display:block;width:100%;outline:none}",
      P + " ." + on + "-3dsec{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}",
      P + " ." + on + "-3dsec button.on{border-color:var(--a);background:#fff5ee;font-weight:700}"
    ].join("");
  };
  // Form olayları: değişiklik varsa liste günceller ve true döner. bul(anahtar) -> engel listesi
  // islem: "yaz" (input/change), "ekle", "sil". Dönen değer: { yenidenCiz: form yeniden çizilmeli mi }
  O.olay = function (e, bul, W, varsayilanTip) {
    var t = e.target, k;
    if (e.type === "click") {
      var ekle = t.closest && t.closest("[data-egekle]"), sil = t.closest && t.closest("[data-egsil]");
      if (ekle) { var L = bul(ekle.dataset.egekle); L.push(O.yeniEngel(varsayilanTip || "kolon", W(ekle.dataset.egekle))); return { yenidenCiz: true }; }
      if (sil) { k = sil.dataset.egsil.split("|"); bul(k[0]).splice(+k[1], 1); return { yenidenCiz: true }; }
      return null;
    }
    if (!t.dataset || !t.dataset.eg) return null;
    if (e.type === "input" && t.tagName === "SELECT") return null;
    if (e.type === "change" && t.tagName === "INPUT") return null;
    k = t.dataset.eg.split("|");
    var en = bul(k[0])[+k[1]], alan = k[2];
    if (!en) return null;
    if (alan === "tip") {
      var T = O.TIPLER[t.value];
      en.tip = t.value; en.g = T.g; en.d = T.d; en.h = T.h || 0;
      return { yenidenCiz: true };
    }
    var v = parseFloat(String(t.value).replace(",", "."));
    en[alan] = alan === "duvar" ? +t.value : (isNaN(v) ? 0 : Math.min(3000, Math.max(0, v)));
    return { yenidenCiz: false };
  };

  // Önden (eğik) çizim için engeller. pa(x, h, z): yerden yükseklik h, duvardan uzaklık z için ekran noktası.
  O.svgEngeller = function (liste, W, H, pa, fs) {
    function r1(n) { return Math.round(n * 10) / 10; }
    function poly(pts, fill, ek) { return '<polygon points="' + pts.map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="' + fill + '"' + (ek || "") + "/>"; }
    function yazi(x, y, t, s, renk, ek) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + r1(s) + '" fill="' + renk + '"' + (ek || "") + ">" + t + "</text>"; }
    var s = "";
    O.kirp(liste, W).forEach(function (e) {
      var a = e.x, b = e.x + e.g, m;
      if (e.tip === "kapi") {
        var kh = Math.min(H, 205);
        s += poly([pa(a, 0, 0), pa(b, 0, 0), pa(b, kh, 0), pa(a, kh, 0)], "#dce8f5", ' stroke="#2b6cb0" stroke-width="1.5"');
        m = pa((a + b) / 2, kh * 0.82, 0);
        s += yazi(m[0], m[1], "KAPI", fs * 0.75, "#2b6cb0", ' text-anchor="middle" font-weight="700"') + yazi(m[0], m[1] + fs * 0.9, e.g + " cm", fs * 0.7, "#2b6cb0", ' text-anchor="middle" font-weight="700"');
      } else if (e.tip === "girinti") {
        s += poly([pa(a, 0, 0), pa(b, 0, 0), pa(b, H, 0), pa(a, H, 0)], "#e9e6e0", ' stroke="#bdb6ab" stroke-dasharray="5 4"');
        m = pa((a + b) / 2, H - 12, 0);
        s += yazi(m[0], m[1], "girinti " + e.g + " × " + e.d, fs * 0.62, "#8a8378", ' text-anchor="middle"');
      } else if (e.tip === "ayna") {
        s += O.svgAyna(e, pa, fs, poly, yazi);
      } else if (e.tip === "esek") {
        s += O.svgEsek(e, pa, fs, yazi);
      } else {
        var hh = e.tip === "kolon" ? H : Math.max(1, e.h), on = e.tip === "kolon" ? "#c9ced3" : "#d5dee2", yan = e.tip === "kolon" ? "#a9b0b6" : "#b8c5cb";
        s += poly([pa(b, 0, e.d), pa(b, 0, 0), pa(b, hh, 0), pa(b, hh, e.d)], yan);
        s += poly([pa(a, hh, 0), pa(b, hh, 0), pa(b, hh, e.d), pa(a, hh, e.d)], yan);
        s += poly([pa(a, 0, e.d), pa(b, 0, e.d), pa(b, hh, e.d), pa(a, hh, e.d)], on, ' stroke="#8d949a" stroke-width=".8"');
        m = pa((a + b) / 2, e.tip === "kolon" ? hh - 15 : hh - 8, e.d);
        s += yazi(m[0], m[1], (e.tip === "kolon" ? "kolon " : "engel ") + e.g + " × " + e.d, fs * 0.58, "#4d545a", ' text-anchor="middle"');
      }
    });
    return s;
  };

  // ayna ve eşek askılık: önden (eğik) çizim. pa(x, h, z) ekran noktası verir.
  O.svgAyna = function (e, pa, fs, poly, yazi) {
    var a = e.x, b = e.x + e.g, h0 = 15, h1 = Math.max(h0 + 20, e.h || 180), z = Math.max(1, e.d || 3), c = 2.5;
    var s = poly([pa(b, h0, z), pa(b, h0, 0), pa(b, h1, 0), pa(b, h1, z)], "#9aa9b3");
    s += poly([pa(a, h0, z), pa(b, h0, z), pa(b, h1, z), pa(a, h1, z)], "#7f8c95");
    s += poly([pa(a + c, h0 + c, z), pa(b - c, h0 + c, z), pa(b - c, h1 - c, z), pa(a + c, h1 - c, z)], "#dcebf2");
    s += poly([pa(a + c + (b - a) * 0.15, h1 - c, z), pa(a + c + (b - a) * 0.35, h1 - c, z), pa(a + c + (b - a) * 0.12, h0 + c, z), pa(a + c, h0 + c, z), pa(a + c, h0 + (h1 - h0) * 0.35, z)], "#f4fafc", ' opacity=".8"');
    var m = pa((a + b) / 2, h1 + 6, z);
    return s + yazi(m[0], m[1], "ayna " + e.g + " cm", fs * 0.58, "#4d5a63", ' text-anchor="middle"');
  };
  O.svgEsek = function (e, pa, fs, yazi) {
    function ln(p, q, c, w) { return '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    var a = e.x + 3, b = e.x + e.g - 3, d = Math.max(20, e.d || 50), zm = d / 2, h = Math.max(60, e.h || 160), k = "#3a3e42", s = "";
    [a, b].forEach(function (x) {
      s += ln(pa(x, 3, 2), pa(x, 3, d - 2), k, 2.2);
      s += ln(pa(x, 3, zm), pa(x, h, zm), k, 2.4);
      s += '<circle cx="' + pa(x, 2, 3)[0].toFixed(1) + '" cy="' + pa(x, 2, 3)[1].toFixed(1) + '" r="2.2" fill="#222"/>';
      s += '<circle cx="' + pa(x, 2, d - 3)[0].toFixed(1) + '" cy="' + pa(x, 2, d - 3)[1].toFixed(1) + '" r="2.2" fill="#222"/>';
    });
    s += ln(pa(a, h, zm), pa(b, h, zm), k, 2.6);
    var adet = Math.max(2, Math.floor((b - a) / 12));
    for (var i = 1; i < adet; i++) {
      var x = a + (b - a) * i / adet, t = pa(x, h, zm);
      s += ln(t, pa(x - 7, h - 12, zm), "#8a8f94", 1) + ln(t, pa(x + 7, h - 12, zm), "#8a8f94", 1);
    }
    var m = pa((a + b) / 2, h + 8, zm);
    return s + yazi(m[0], m[1], "eşek askılık " + e.g + " cm", fs * 0.58, "#4d545a", ' text-anchor="middle"');
  };

  // ---- ORTA ALAN: orta reyon ve eşek askılık (odanın ortasına konur)
  // { tip: "orta" | "esek", x: 1. duvarın başından (cm), y: 1. duvardan uzaklık (cm), l: uzunluk, d: derinlik,
  //   yon: 0 = 1. duvara paralel, 1 = 1. duvara dik, ek: yüz başına ekstra raf (orta reyon) }
  O.ORTA = {
    orta: { ad: "Orta reyon", l: 200, d: 80 },
    esek: { ad: "Eşek askılık", l: 120, d: 50 }
  };
  // öğenin gerçek (kurulum) uzunluğu: ünitelerden oluşan orta reyonda e.kl, diğerlerinde e.l
  O.ortaUz = function (e) { return e.kl > 0 ? e.kl : +e.l || 0; };
  O.ortaKutu = function (e) {
    var L = O.ortaUz(e), g = e.yon ? e.d : L, u = e.yon ? L : e.d;
    return { x0: +e.x || 0, y0: +e.y || 0, x1: (+e.x || 0) + g, y1: (+e.y || 0) + u };
  };
  O.yeniOrta = function (tip, oda, secenek) {
    var T = O.ORTA[tip] || O.ORTA.orta, d = tip === "orta" && secenek && secenek.ortaDerinlik ? secenek.ortaDerinlik[0] : T.d;
    var e = { tip: tip, l: T.l, d: d, yon: 0, ek: 0, x: 100, y: 150 };
    if (oda) {
      e.x = Math.max(0, Math.round((oda.x0 + oda.x1 - T.l) / 2));
      e.y = Math.max(60, Math.round((oda.y0 + oda.y1 - d) / 2));
    }
    return e;
  };
  O.ortaYazi = function (e) {
    return (O.ORTA[e.tip] || {}).ad + ": " + Math.round(O.ortaUz(e)) + " cm uzunluk, " + e.d + " cm derinlik, " + (e.yon ? "1. duvara dik" : "1. duvara paralel") +
      ", 1. duvarın başından " + e.x + " cm, 1. duvardan " + e.y + " cm";
  };
  O.ortaForm = function (on, liste, secenek) {
    secenek = secenek || {};
    var tipler = secenek.tipler || ["orta", "esek"];
    function sayiAlan(k, ad, v) { return '<label class="' + on + '-f">' + ad + '<input type="number" inputmode="numeric" min="0" data-or="' + k + '" value="' + v + '"></label>'; }
    var html = liste.map(function (e, j) {
      var k = j + "|";
      var dAlan = e.tip === "orta" && secenek.ortaDerinlik
        ? '<label class="' + on + '-f">Toplam derinlik<select data-or="' + k + 'd">' + secenek.ortaDerinlik.map(function (v) { return '<option value="' + v + '"' + (+e.d === v ? " selected" : "") + ">" + v + " cm" + (secenek.ortaDerinlikAd ? " (" + secenek.ortaDerinlikAd[v] + ")" : "") + "</option>"; }).join("") + "</select></label>"
        : sayiAlan(k + "d", "Derinlik (cm)", e.d);
      return '<div class="' + on + '-eg"><div class="' + on + '-g">' +
        '<label class="' + on + '-f">Ne konacak?<select data-or="' + k + 'tip">' + tipler.map(function (t) { return '<option value="' + t + '"' + (e.tip === t ? " selected" : "") + ">" + O.ORTA[t].ad + "</option>"; }).join("") + "</select></label>" +
        '<label class="' + on + '-f">Yönü<select data-or="' + k + 'yon"><option value="0"' + (e.yon ? "" : " selected") + '>1. duvara paralel</option><option value="1"' + (e.yon ? " selected" : "") + ">1. duvara dik</option></select></label>" +
        sayiAlan(k + "l", e.tip === "orta" && secenek.ortaDerinlik ? "Ayrılan uzunluk (cm)" : "Uzunluk (cm)", e.l) + dAlan +
        sayiAlan(k + "x", "1. duvarın başından (cm)", e.x) +
        sayiAlan(k + "y", "1. duvardan uzaklık (cm)", e.y) +
        (secenek.ekAlan ? secenek.ekAlan(e, j) : "") +
        '</div><button type="button" class="' + on + '-egsil" data-orsil="' + j + '">Kaldır</button></div>';
    }).join("");
    return html + '<button type="button" class="' + on + '-egekle" data-orekle="1">+ ' + (secenek.dugme || "Orta reyon rafı veya eşek askılık ekle") + "</button>";
  };
  // olaylar: değişiklik varsa { yenidenCiz } döner. oda: { x0, x1, y0, y1 } (yeni öğeyi ortalamak için)
  O.ortaOlay = function (e, liste, oda, secenek) {
    var t = e.target;
    if (e.type === "click") {
      var ekle = t.closest && t.closest("[data-orekle]"), sil = t.closest && t.closest("[data-orsil]");
      if (ekle) { var yo = O.yeniOrta((secenek && secenek.varsayilan) || "orta", oda, secenek); yo.y += liste.length * 130; if (oda && yo.y + yo.d > oda.y1 - 60) yo.y = Math.max(60, Math.round(oda.y0 + 60 + (liste.length % 3) * 110)); liste.push(yo); return { yenidenCiz: true }; }
      if (sil) { liste.splice(+sil.dataset.orsil, 1); return { yenidenCiz: true }; }
      return null;
    }
    if (!t.dataset || !t.dataset.or) return null;
    if (e.type === "input" && t.tagName === "SELECT") return null;
    O._ortaYaziyor = e.type === "input";
    if (e.type === "change" && t.tagName === "INPUT") { O.ortaFormEsitle(liste); return { esitlendi: true }; }   // hesap son tuşta yapıldı; yalnızca kutuyu düzelt
    var k = t.dataset.or.split("|"), en = liste[+k[0]], alan = k[1];
    if (!en) return null;
    if (alan === "tip") {
      var T = O.ORTA[t.value];
      en.tip = t.value; en.l = T.l; en.a = null; en.kl = 0; en.d = t.value === "orta" && secenek && secenek.ortaDerinlik ? secenek.ortaDerinlik[0] : T.d; en.ek = 0;
      return { yenidenCiz: true };
    }
    var v = parseFloat(String(t.value).replace(",", "."));
    en[alan] = isNaN(v) ? 0 : Math.min(5000, Math.max(0, v));
    if (alan === "l") en.a = null;
    return { yenidenCiz: alan === "yon" || alan === "d" };
  };
  // plan (üstten) çizimi. secenek: { fs, renk, etiket, bolmeler: function (e) -> ayak konumları (uzunluk boyunca, cm) }
  O.ortaPlan = function (liste, secenek) {
    var fs = secenek.fs, s = "";
    function r(n) { return Math.round(n * 10) / 10; }
    function dik(x, y, w, h, f, ek) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(Math.max(0, w)) + '" height="' + r(Math.max(0, h)) + '" fill="' + f + '"' + (ek || "") + "/>"; }
    function cz(x1, y1, x2, y2, c, w, ek) { return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" stroke="' + c + '" stroke-width="' + w + '"' + (ek || "") + "/>"; }
    liste.forEach(function (e) {
      var b = O.ortaKutu(e), w = b.x1 - b.x0, h = b.y1 - b.y0, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
      // uzunluk boyunca t noktası -> plan noktası (orta çizgi)
      function nok(t2) { return e.yon ? [cx, b.y0 + t2] : [b.x0 + t2, cy]; }
      if (e.tip === "orta") {
        s += dik(b.x0, b.y0, w, h, secenek.renk || "#ffffff", ' stroke="#8f979f" stroke-width="1"');
        var et = secenek.etiket || "#e2701f";
        if (e.yon) { s += dik(b.x0, b.y0, 3, h, et) + dik(b.x1 - 3, b.y0, 3, h, et); }
        else { s += dik(b.x0, b.y0, w, 3, et) + dik(b.x0, b.y1 - 3, w, 3, et); }
        var p0 = nok(0), p1 = nok(O.ortaUz(e));
        s += cz(p0[0], p0[1], p1[0], p1[1], "#8f979f", 1.2);
        (secenek.bolmeler ? secenek.bolmeler(e) : []).forEach(function (t2) {
          var q = nok(t2);
          if (e.yon) s += dik(b.x0 + 1, q[1] - 1.5, w - 2, 3, "#5b6168"); else s += dik(q[0] - 1.5, b.y0 + 1, 3, h - 2, "#5b6168");
        });
      } else {
        s += dik(b.x0, b.y0, w, h, "#f3efe8", ' stroke="#8d8579" stroke-width="1" stroke-dasharray="5 3"');
        var a0 = nok(4), a1 = nok(O.ortaUz(e) - 4);
        s += cz(a0[0], a0[1], a1[0], a1[1], "#3a3e42", 2.4);
        [a0, a1].forEach(function (q) { s += e.yon ? cz(b.x0 + 2, q[1], b.x1 - 2, q[1], "#3a3e42", 2) : cz(q[0], b.y0 + 2, q[0], b.y1 - 2, "#3a3e42", 2); });
      }
      var ad = (O.ORTA[e.tip] || {}).ad + " " + Math.round(O.ortaUz(e));
      var ek = e.yon ? ' transform="rotate(-90 ' + r(cx) + " " + r(cy) + ')"' : "";
      s += '<text x="' + r(cx) + '" y="' + r(cy + fs * 0.3) + '" font-size="' + r(fs * 0.7) + '" fill="#1b1b1b" text-anchor="middle" font-weight="700"' + ek + ">" + ad + "</text>";
    });
    return s;
  };
  // plan sınırlarına orta alan öğelerini ekler
  // orta alan öğelerini geçerli yerlere oturtur: oda dışına, duvar raflarının, duvar önü engellerin,
  // kapı açılma alanının ve birbirlerinin üstüne binemez; aralarında en az "koridor" cm geçiş kalır.
  // Gerekirse en yakın boş yere kaydırır, sığmazsa uzunluğu kısaltır, hiç sığmazsa e.sigmaz = true yapar.
  // s: { GE, n, kapali, derin: function (k) -> duvar önü dolu derinlik, engeller: function (k) -> [{tip,x,g,d}],
  //      kapi: {duvar,x,g}, koridor, enAz: function (e) -> en kısa uzunluk }
  O.ortaYerlestir = function (liste, s) {
    var GE = s.GE, n = s.n, R = [], uyari = [], kor = s.koridor == null ? 60 : s.koridor;
    function dik(k, t0, t1, z0, z1) {
      var A = GE.A[k], d = GE.D[k], nr = [-d[1], d[0]];
      var p = [[t0, z0], [t1, z0], [t1, z1], [t0, z1]].map(function (q) { return [A[0] + d[0] * q[0] + nr[0] * q[1], A[1] + d[1] * q[0] + nr[1] * q[1]]; });
      var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
      return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
    }
    var xs = [], ys = [];
    for (var k = 0; k < n; k++) {
      var W = Math.hypot(GE.B[k][0] - GE.A[k][0], GE.B[k][1] - GE.A[k][1]);
      xs.push(GE.A[k][0], GE.B[k][0]); ys.push(GE.A[k][1], GE.B[k][1]);
      var dr = Math.max(0, +s.derin(k) || 0);
      if (dr) R.push(dik(k, 0, W, 0, dr));
      (s.engeller(k) || []).forEach(function (e) { if (e.tip !== "girinti" && e.tip !== "kapi" && e.g > 0) R.push(dik(k, e.x, e.x + e.g, 0, Math.max(dr, +e.d || 0))); });
      if (s.kapi && s.kapi.duvar === k && s.kapi.g > 0) R.push(dik(k, s.kapi.x, s.kapi.x + s.kapi.g, 0, s.kapi.g));
    }
    var B = { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: 0, y1: s.kapali ? Math.max.apply(null, ys) : Math.max.apply(null, ys) + 1000 };
    if (B.x1 - B.x0 < 100) B.x1 = B.x0 + 100;
    function carpar(b) {
      for (var i = 0; i < R.length; i++) { var r = R[i]; if (b.x0 < r.x1 + kor && b.x1 > r.x0 - kor && b.y0 < r.y1 + kor && b.y1 > r.y0 - kor) return true; }
      return false;
    }
    function bul(e) {   // en yakın geçerli konum (10 cm adım)
      var L = O.ortaUz(e), g = e.yon ? e.d : L, u = e.yon ? L : e.d, x = +e.x || 0, y = +e.y || 0;
      if (g > B.x1 - B.x0 || u > B.y1 - B.y0) return null;
      var cx = Math.max(B.x0, Math.min(B.x1 - g, x)), cy = Math.max(B.y0, Math.min(B.y1 - u, y));
      if (!carpar({ x0: cx, x1: cx + g, y0: cy, y1: cy + u })) return [cx, cy];
      var en = null, ed = Infinity;
      for (var px = B.x0; px <= B.x1 - g + 0.01; px += 10) for (var py = B.y0; py <= B.y1 - u + 0.01; py += 10) {
        var dd = (px - x) * (px - x) + (py - y) * (py - y);
        if (dd < ed && !carpar({ x0: px, x1: px + g, y0: py, y1: py + u })) { ed = dd; en = [px, py]; }
      }
      return en;
    }
    liste.forEach(function (e, j) {
      var ad = (j + 1) + ". orta alan öğesi (" + (O.ORTA[e.tip] || O.ORTA.orta).ad.toLocaleLowerCase("tr") + ")";
      e.sigmaz = false;
      var ilk = +e.l || 0, ilkA = e.a, enAz = Math.max(30, s.enAz ? s.enAz(e) : 60);
      if (s.kur) s.kur(e);
      var yer = bul(e);
      while (!yer && e.l - 10 >= enAz) { e.l -= 10; e.a = null; if (s.kur) s.kur(e); yer = bul(e); }
      if (!yer) { e.l = ilk; e.a = ilkA; if (s.kur) s.kur(e); e.sigmaz = true; uyari.push(ad + " bu alana sığmıyor; hesaba katılmadı. Uzunluğunu, yönünü ya da duvar raflarını değiştirin."); return; }
      var tasindi = Math.abs(yer[0] - e.x) > 0.5 || Math.abs(yer[1] - e.y) > 0.5;
      e.x = Math.round(yer[0]); e.y = Math.round(yer[1]);
      if (e.l < ilk) uyari.push(ad + " sığması için " + Math.round(ilk) + " cm yerine " + Math.round(e.l) + " cm alındı.");
      else if (tasindi) uyari.push(ad + " raflara, kapıya ya da duvara binmemesi için en yakın boş yere kaydırıldı (aralarda en az " + kor + " cm geçiş bırakılır).");
      R.push(O.ortaKutu(e));
    });
    O.ortaFormEsitle(liste);
    return uyari;
  };
  // formdaki konum / uzunluk kutularını düzeltilmiş değerlerle eşitler (yazılmakta olan kutuya dokunmaz)
  O.ortaFormEsitle = function (liste) {
    var ak = document.activeElement;
    liste.forEach(function (e, j) {
      ["x", "y", "l"].forEach(function (a) {
        document.querySelectorAll('[data-or="' + j + "|" + a + '"]').forEach(function (el) {
          if (el === ak && O._ortaYaziyor) return;
          if (+el.value !== +e[a]) el.value = Math.round(+e[a]);
        });
      });
    });
  };
  O.ortaGecerli = function (liste) { return liste.filter(function (e) { return !e.sigmaz; }); };
  O.ortaSinir = function (liste, b) {
    liste.forEach(function (e) { var k = O.ortaKutu(e); b.minX = Math.min(b.minX, k.x0); b.maxX = Math.max(b.maxX, k.x1); b.minY = Math.min(b.minY, k.y0); b.maxY = Math.max(b.maxY, k.y1); });
    return b;
  };
  // 3D: orta alan öğesi için yerel çerçeve (t: uzunluk boyunca, z: derinlik boyunca)
  O.orta3DCerceve = function (ctx, e) {
    var b = O.ortaKutu(e);
    return e.yon ? ctx.duvar([b.x1, b.y0], [0, 1]) : ctx.duvar([b.x0, b.y0], [1, 0]);
  };
  // eşek askılık 3D. D3: yerel çerçeve; a..b uzunluk, d derinlik
  O.esek3D = function (ctx, D3, a, b, z0, d, h) {
    var m = ctx.mat("#2f3236", true), tk = ctx.mat("#111111"), zm = z0 + d / 2;
    [a + 1, b - 3].forEach(function (x) {
      D3.kutu(x, x + 2, z0 + 2, z0 + d - 2, 3, 5, m);
      D3.kutu(x, x + 2, zm - 1, zm + 1, 5, h, m);
      [z0 + 3, z0 + d - 3].forEach(function (z) { D3.kutu(x - 1, x + 3, z - 1.5, z + 1.5, 0, 3, tk); });
    });
    D3.kutu(a + 1, b - 1, zm - 1.2, zm + 1.2, h - 2.4, h, m);
  };
  // basit orta reyon 3D (mağaza): çift yüzlü, ters T ayaklı, her yüzde taban + raflar
  O.ortaStand3D = function (ctx, C3, e, renk) {
    var l = +e.l || 200, d = +e.d || 80, half = d / 2, h = 150, n = Math.max(1, Math.round(l / 100)), m = ctx.mat(renk || "#f2f2f0", true), ay = ctx.mat("#3a3e42", true);
    C3.kutu(0, l, half - 1, half + 1, 12, h - 4, m);
    C3.kutu(0, l, 2, d - 2, 4, 12, m);
    [45, 85, 125].forEach(function (y) { C3.kutu(0, l, 3, half - 1, y - 2, y, m); C3.kutu(0, l, half + 1, d - 3, y - 2, y, m); });
    for (var i = 0; i <= n; i++) { var x = Math.min(l - 3, i * l / n); C3.kutu(x, x + 3, half - 2, half + 2, 0, h, ay); C3.kutu(x, x + 3, 1, d - 1, 0, 5, ay); }
  };
  // ayna 3D (duvar önü)
  O.ayna3D = function (ctx, D3, a, b, d, h) {
    var z = Math.max(1, d);
    D3.kutu(a, b, 0, z, 15, h, ctx.mat("#7f8c95", true));
    D3.kutu(a + 2.5, b - 2.5, z, z + 0.4, 17.5, h - 2.5, ctx.mat("#d7eaf2", false, { roughness: 0.15, metalness: 0.05 }));
  };

  // ---- DUVAR YERLEŞİMİ: bağlı (L, U, oda) ya da ayrı ayrı tek duvarlar (yan yana, aralarında boşluk)
  O.geometri = function (genislikler, ayri, aralik) {
    var yon = [[1, 0], [0, 1], [-1, 0], [0, -1]], A = [], B = [], D = [], p = [0, 0], x = 0;
    genislikler.forEach(function (w, i) {
      if (ayri) { A.push([x, 0]); B.push([x + w, 0]); D.push([1, 0]); x += w + (aralik || 120); }
      else { var d = yon[i % 4], q = [p[0] + d[0] * w, p[1] + d[1] * w]; A.push(p); B.push(q); D.push(d); p = q; }
    });
    return { A: A, B: B, D: D };
  };

  // ---- 3D GÖRÜNÜM
  var KUTUPHANE = ["https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js", "https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"];
  function betik(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function kutuphane() {
    if (window.THREE && window.THREE.OrbitControls) return Promise.resolve();
    return (window.THREE ? Promise.resolve() : betik(KUTUPHANE[0])).then(function () { return window.THREE.OrbitControls ? null : betik(KUTUPHANE[1]); });
  }
  var IPUCU = "Döndürmek için sürükleyin · yakınlaştırmak için fare tekerleği ya da iki parmak · kaydırmak için sağ tık ya da iki parmakla sürükleyin.";

  // Görüntüleyici: kap içine düğme, (çok duvarlıysa) duvar seçimi, tuval ve ipucu koyar.
  // ayar: { on: sınıf ön eki, kur: function (ctx, secim) {...}, secenekler: function () { return null | ["1. duvar", ...] } }
  O.uc3 = function (kap, ayar) {
    var on = ayar.on, V = { acik: false, secim: 0 };
    kap.innerHTML = '<div class="' + on + '-btn"><button type="button" class="' + on + '-pdf" data-3d="ac">3D görünümü aç</button><button type="button" data-3d="sifirla" style="display:none">Görünümü sıfırla</button></div>' +
      '<div data-3d="alan" style="display:none"><div class="' + on + '-3dsec" data-3d="sec"></div><div class="' + on + '-3dc" data-3d="tuval"></div><p class="' + on + '-n" data-3d="not"></p></div>';
    var q = function (k) { return kap.querySelector('[data-3d="' + k + '"]'); };
    function secimCiz() {
      var l = ayar.secenekler ? ayar.secenekler() : null;
      if (!l || l.length < 2) { q("sec").innerHTML = ""; V.secim = 0; return; }
      if (V.secim >= l.length) V.secim = 0;
      q("sec").innerHTML = l.map(function (ad, i) { return '<button type="button" data-3dsec="' + i + '"' + (i === V.secim ? ' class="on"' : "") + ">" + ad + "</button>"; }).join("");
    }
    function baslat() {
      var T = window.THREE, el = q("tuval");
      var rn = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      rn.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      el.appendChild(rn.domElement);
      var sahne = new T.Scene(); sahne.background = new T.Color("#eef0f2");
      var kamera = new T.PerspectiveCamera(45, 1, 5, 30000);
      var kontrol = new T.OrbitControls(kamera, rn.domElement);
      kontrol.enableDamping = true; kontrol.dampingFactor = 0.12; kontrol.maxPolarAngle = Math.PI * 0.49;
      sahne.add(new T.HemisphereLight(0xffffff, 0xb5b0a8, 0.8));
      var g1 = new T.DirectionalLight(0xffffff, 0.55); g1.position.set(400, 900, 700); sahne.add(g1);
      var g2 = new T.DirectionalLight(0xffffff, 0.25); g2.position.set(-600, 500, -300); sahne.add(g2);
      V.rn = rn; V.sahne = sahne; V.kamera = kamera; V.kontrol = kontrol; V.kutu = new T.BoxGeometry(1, 1, 1);
      V.boyut = function () { var w = el.clientWidth || 600, h = Math.max(300, Math.min(560, Math.round(w * 0.62))); rn.setSize(w, h); kamera.aspect = w / h; kamera.updateProjectionMatrix(); };
      V.boyut();
      window.addEventListener("resize", function () { if (V.acik) V.boyut(); });
      (function dongu() {
        requestAnimationFrame(dongu);
        if (!V.acik) return;
        kontrol.update();
        (V.duvarlar || []).forEach(function (dw) { var gor = kamera.position.clone().sub(dw.c).dot(dw.n) <= 0; dw.m.forEach(function (o) { o.visible = gor; }); });
        rn.render(sahne, kamera);
      })();
    }
    function kur() {
      var T = window.THREE;
      if (V.grup) {
        V.sahne.remove(V.grup);
        V.grup.traverse(function (o) { if (o.geometry && o.geometry !== V.kutu) o.geometry.dispose(); });
        (V.mats || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
      }
      var g = new T.Group(), mats = {};
      V.grup = g; V.mats = []; V.duvarlar = []; V.sahne.add(g);
      var ctx = {
        T: T, g: g,
        mat: function (renk, metal, ek) {
          var k = renk + "|" + (metal ? 1 : 0);
          if (!ek && mats[k]) return mats[k];
          var o = { color: renk, roughness: metal ? 0.45 : 0.85, metalness: metal ? 0.35 : 0.02 };
          if (ek) Object.keys(ek).forEach(function (a) { o[a] = ek[a]; });
          var m = new T.MeshStandardMaterial(o); V.mats.push(m); if (!ek) mats[k] = m; return m;
        },
        // A: duvarın başı [x, y], d: yön [dx, dy]; z ekseni duvardan odanın içine doğru
        duvar: function (A, d) {
          var nr = [-d[1], d[0]], aci = -Math.atan2(d[1], d[0]);
          function nokta(t, z, h) { return new T.Vector3(A[0] + d[0] * t + nr[0] * z, h, A[1] + d[1] * t + nr[1] * z); }
          return {
            aci: aci, nokta: nokta,
            kutu: function (t0, t1, z0, z1, h0, h1, m) {
              if (t1 - t0 <= 0.01 || z1 - z0 <= 0.01 || h1 - h0 <= 0.01) return null;
              var o = new T.Mesh(V.kutu, m);
              o.scale.set(t1 - t0, h1 - h0, z1 - z0);
              o.position.copy(nokta((t0 + t1) / 2, (z0 + z1) / 2, (h0 + h1) / 2));
              o.rotation.y = aci; g.add(o); return o;
            },
            ekle: function (o, t, z, h) { o.position.copy(nokta(t, z, h)); o.rotation.y = aci; g.add(o); return o; }
          };
        },
        // duvar gövdesi: kapı ve girintilerde kesilir; kolon ve engeller eklenir. Kameraya bakan duvar gizlenir.
        duvarGovdesi: function (A, d, W, H, engeller, bilgi) {
          var D3 = ctx.duvar(A, d), kal = 10, duvarM = ctx.mat("#f1efeb");
          var dw = { m: [], c: D3.nokta(W / 2, 0, 0), n: new T.Vector3(d[1], 0, -d[0]) };
          V.duvarlar.push(dw);
          function k(t0, t1, z0, z1, h0, h1, m) { var o = D3.kutu(t0, t1, z0, z1, h0, h1, m); if (o) dw.m.push(o); return o; }
          var el = O.kirp(engeller, W), kes = el.filter(function (e) { return e.tip === "kapi" || e.tip === "girinti"; }).sort(function (a, b) { return a.x - b.x; });
          var bas = (bilgi && bilgi.uzat === false) ? 0 : -kal;
          kes.forEach(function (c) {
            var a = c.x, b = c.x + c.g;
            k(bas, a, -kal, 0, 0, H, duvarM);
            if (c.tip === "kapi") {
              var kh = Math.min(H, 210);
              k(a, b, -kal, 0, kh, H, duvarM);
              k(a, b, -kal - 1, -kal + 2, 0, kh, ctx.mat("#b9cde3", false, { transparent: true, opacity: 0.45 }));
            } else {
              k(a - kal, b + kal, -c.d - kal, -c.d, 0, H, duvarM);
              k(a - kal, a, -c.d, 0, 0, H, duvarM);
              k(b, b + kal, -c.d, 0, 0, H, duvarM);
            }
            bas = Math.max(bas, b);
          });
          k(bas, (bilgi && bilgi.uzat === false) ? W : W + kal, -kal, 0, 0, H, duvarM);
          el.forEach(function (e) {
            if (e.tip === "kolon") k(e.x, e.x + e.g, 0, e.d, 0, H, ctx.mat("#d3d6d9"));
            else if (e.tip === "engel") D3.kutu(e.x, e.x + e.g, 0, e.d, 0, Math.max(1, e.h), ctx.mat("#c9d5da"));
            else if (e.tip === "esek") O.esek3D(ctx, D3, e.x, e.x + e.g, 0, Math.max(20, e.d), Math.max(60, e.h || 160));
            else if (e.tip === "ayna") O.ayna3D(ctx, D3, e.x, e.x + e.g, e.d, Math.max(40, e.h || 180));
          });
          // bu duvara eklenen raflar da duvarla birlikte gizlenir (kamera duvarın arkasındayken görüşü kapatmasın)
          var asil = D3.kutu, asilEkle = D3.ekle;
          D3.kutu = function () { var o = asil.apply(null, arguments); if (o) dw.m.push(o); return o; };
          D3.ekle = function (o, t2, z, h) { asilEkle(o, t2, z, h); dw.m.push(o); return o; };
          return D3;
        },
        zemin: function (minX, maxX, minZ, maxZ) {
          var z = new T.Mesh(V.kutu, ctx.mat("#d9d3c9"));
          z.scale.set(maxX - minX + 60, 2, maxZ - minZ + 60); z.position.set((minX + maxX) / 2, -1, (minZ + maxZ) / 2); g.add(z);
          V.kapsam = { minX: minX, maxX: maxX, minZ: minZ, maxZ: maxZ };
        }
      };
      ayar.kur(ctx, V.secim);
      if (!V.kameraTamam && V.kapsam) {
        var b = V.kapsam, cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2, span = Math.max(b.maxX - b.minX, b.maxZ - b.minZ, 300);
        V.kamera.position.set(cx + span * 0.15, 260 + span * 0.35, b.maxZ + span * 0.95);
        V.kontrol.target.set(cx, 100, cz); V.kontrol.update();
        V.kameraTamam = true;
      }
    }
    var zaman;
    V.guncelle = function () {
      if (!V.acik || !V.rn) return;
      clearTimeout(zaman);
      zaman = setTimeout(function () { secimCiz(); kur(); }, 150);
    };
    kap.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var dg = b.getAttribute("data-3d"), ds = b.getAttribute("data-3dsec");
      if (dg === "ac") {
        if (V.acik) { V.acik = false; q("alan").style.display = "none"; q("sifirla").style.display = "none"; b.textContent = "3D görünümü aç"; return; }
        V.acik = true; q("alan").style.display = ""; q("sifirla").style.display = ""; b.textContent = "3D görünümü kapat";
        secimCiz();
        if (V.rn) { V.boyut(); kur(); return; }
        q("not").textContent = "3D görünüm yükleniyor...";
        kutuphane().then(function () { baslat(); kur(); q("not").textContent = IPUCU; })
          .catch(function () { q("not").textContent = "3D görünüm yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin."; V.acik = false; b.textContent = "3D görünümü aç"; });
      }
      if (dg === "sifirla") { V.kameraTamam = false; kur(); }
      if (ds !== null) { V.secim = +ds; V.kameraTamam = false; secimCiz(); kur(); }
    });
    return V;
  };

  // ---- KÜÇÜK YERLEŞİM PENCERESİ
  // Yerleşim çizimi ekranda görünmezken yanda küçük bir pencerede kopyası gösterilir.
  // Pencere ekranla birlikte gelir (sabit konum), başlığından tutulup taşınır, küçültülebilir; konumu tarayıcıda hatırlanır.
  O.mini = function (R, wsId) {
    var ws = document.getElementById(wsId);
    if (!ws || ws.dataset.mini) return;
    ws.dataset.mini = "1";
    if (!document.getElementById("ar-mini-css")) {
      var st = document.createElement("style");
      st.id = "ar-mini-css";
      st.textContent = [
        ".ar-mini{position:fixed;z-index:9990;right:16px;bottom:96px;width:340px;max-width:calc(100vw - 24px);background:#fff;border:1px solid #d9d4ca;border-radius:14px;box-shadow:0 14px 40px -12px rgba(0,0,0,.35);font-family:inherit;color:#1b1b1b;overflow:hidden;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .2s,transform .2s}",
        ".ar-mini.ac{opacity:1;transform:none;pointer-events:auto}",
        ".ar-mini-b{display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;background:#2c322f;color:#fff;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}",
        ".ar-mini.tas .ar-mini-b{cursor:grabbing}",
        ".ar-mini-b b{flex:1;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px}",
        ".ar-mini-b b:before{content:'';width:14px;height:10px;background:radial-gradient(circle,#fff 1px,transparent 1.4px) 0 0/5px 5px;opacity:.6}",
        ".ar-mini-b button{width:30px;height:28px;min-height:0;margin:0;padding:0;border:0;border-radius:7px;background:rgba(255,255,255,.12);color:#fff;font-size:15px;line-height:1;cursor:pointer}",
        ".ar-mini-b button:hover{background:#e2701f}",
        ".ar-mini-i{max-height:48vh;overflow:auto;padding:6px;background:#f6f6f6;cursor:pointer}",
        ".ar-mini-i svg{display:block;width:100%;height:auto;pointer-events:none;margin:0 0 6px;background:#fff;border-radius:8px}",
        ".ar-mini-i svg:last-child{margin-bottom:0}",
        ".ar-mini.kucuk .ar-mini-i{display:none}",
        "@media (max-width:760px){.ar-mini{width:min(62vw,300px);bottom:84px;right:auto;left:10px}.ar-mini-i{max-height:38vh}}"
      ].join("");
      document.head.appendChild(st);
    }
    var bas = ws.closest("section, div[class$='-k']") || ws.parentNode;
    var h3 = bas.querySelector("h3"), ad = h3 ? h3.textContent.replace(/^\d+\.\s*/, "") : "Yerleşim";
    var M = document.createElement("div");
    M.className = "ar-mini";
    M.setAttribute("role", "region");
    M.setAttribute("aria-label", ad + " (küçük pencere)");
    M.innerHTML = '<div class="ar-mini-b"><b>' + ad + '</b><button type="button" data-k="git" title="Yerleşime git" aria-label="Yerleşime git">↑</button><button type="button" data-k="kc" title="Küçült / büyüt" aria-label="Küçült / büyüt">–</button><button type="button" data-k="kp" title="Kapat" aria-label="Kapat">×</button></div><div class="ar-mini-i" title="Yerleşime gitmek için tıklayın"></div>';
    document.body.appendChild(M);
    var ic = M.querySelector(".ar-mini-i"), kb = M.querySelector('[data-k="kc"]');
    function oku(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
    function yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    var kapali = false;
    function sinirla(x, y) {
      var w = M.offsetWidth, h = M.offsetHeight;
      return [Math.max(4, Math.min(innerWidth - w - 4, x)), Math.max(4, Math.min(innerHeight - Math.min(h, 60) - 4, y))];
    }
    function konumla(x, y) { var c = sinirla(x, y); M.style.left = c[0] + "px"; M.style.top = c[1] + "px"; M.style.right = "auto"; M.style.bottom = "auto"; }
    var kn = oku("arMiniKonum");
    if (oku("arMiniKucuk")) { M.classList.add("kucuk"); kb.textContent = "+"; }
    // kopyala: çizimdeki svg'ler (her duvar ayrı) pencereye alınır
    var bekle = 0;
    function kopyala() {
      bekle = 0;
      var l = ws.querySelectorAll("svg"), h = "";
      for (var i = 0; i < l.length; i++) if (l[i].getAttribute("viewBox") && !l[i].closest("button")) h += l[i].outerHTML;
      ic.innerHTML = h.replace(/ id="[^"]*"/g, "");
    }
    new MutationObserver(function () { if (!bekle) bekle = requestAnimationFrame(kopyala); }).observe(ws, { childList: true, subtree: true, attributes: true, characterData: true });
    kopyala();
    setTimeout(function () { kontrol(); }, 300);
    // görünürlük: hesaplayıcı açıkken ve çizim ekranda (büyük kısmı) görünmüyorken
    function kontrol() {
      // çizimlerden biri ekranda yeterince görünüyorsa pencereye gerek yok
      var l = ws.querySelectorAll("svg[viewBox]"), disarda = true;
      for (var i = 0; i < l.length; i++) {
        var r = l[i].getBoundingClientRect(), g = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
        if (r.height > 40 && g > Math.min(r.height * 0.5, innerHeight * 0.35)) { disarda = false; break; }
      }
      if (!disarda) kapali = false;        // kapatılan pencere, çizime geri dönülüp tekrar uzaklaşınca yeniden açılır
      var acik = !kapali && disarda && R.offsetParent !== null && ic.innerHTML;
      if (acik && kn && !M.style.left) konumla(kn[0], kn[1]);
      M.classList.toggle("ac", !!acik);
    }
    var kb2 = 0;
    function planla() { if (!kb2) kb2 = requestAnimationFrame(function () { kb2 = 0; kontrol(); }); }
    addEventListener("scroll", planla, { passive: true });
    addEventListener("resize", function () { if (M.style.left) konumla(parseFloat(M.style.left), parseFloat(M.style.top)); planla(); });
    setInterval(kontrol, 800);
    function git() { (bas.scrollIntoView ? bas : ws).scrollIntoView({ behavior: "smooth", block: "start" }); }
    ic.addEventListener("click", git);
    M.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || TS.oynadi) return;
      if (b.dataset.k === "git") git();
      else if (b.dataset.k === "kp") { kapali = true; M.classList.remove("ac"); }
      else { var k = M.classList.toggle("kucuk"); b.textContent = k ? "+" : "–"; yaz("arMiniKucuk", k); }
    });
    // sürükle-bırak (fare ve dokunmatik)
    var TS = { oynadi: false };
    M.querySelector(".ar-mini-b").addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      var r = M.getBoundingClientRect();
      TS = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, oynadi: false };
      this.setPointerCapture(e.pointerId);
    });
    M.querySelector(".ar-mini-b").addEventListener("pointermove", function (e) {
      if (TS.id !== e.pointerId) return;
      if (!TS.oynadi && Math.abs(e.clientX - TS.x0) + Math.abs(e.clientY - TS.y0) < 5) return;
      TS.oynadi = true; M.classList.add("tas");
      konumla(e.clientX - TS.dx, e.clientY - TS.dy);
      e.preventDefault();
    });
    function birak(e) {
      if (TS.id !== e.pointerId) return;
      TS.id = null; M.classList.remove("tas");
      if (TS.oynadi) { kn = [parseFloat(M.style.left), parseFloat(M.style.top)]; yaz("arMiniKonum", kn); setTimeout(function () { TS.oynadi = false; }, 0); }
    }
    M.querySelector(".ar-mini-b").addEventListener("pointerup", birak);
    M.querySelector(".ar-mini-b").addEventListener("pointercancel", birak);
  };

  window.AcarRafOrtak = O;
})();


(function () {
  /* ======== FİYATLAR VE AYARLAR (buradan değiştirin) ======== */
  var AYAR = {
    whatsapp: "905376605348",
    derinlikler: [31, 43, 59],
    genislikler: [93, 75, 60],
    // Aşağıdaki fiyatlar KDV HARİÇ girilir; ekranda KDV eklenmiş hâli gösterilir.
    rafFiyati: { 31: 300, 43: 350, 59: 530 },       // derinliğe göre raf tablası (TL)
    profilFiyati: { 200: 250, 250: 300 },           // profil boyuna göre (TL)
    civataFiyati: 4,                                 // somun-cıvata adet (TL)
    civataTekli: 8,                                  // raf başı, tekli / ayrı ünite
    civataBitisik: 6,                                // raf başı, bitişik
    payBitisik: 0.5,                                 // bitişik kurulumda ünite başı pay (cm)
    payAyri: 1,                                      // ayrı kurulumda ünite başı pay (cm)
    azBosluk: 10,                                    // "Az boşluklu" seçeneğinde izin verilen en fazla boşluk (cm)
    kdv: 0.20,                                       // KDV oranı (ekrandaki tüm fiyatlara eklenir)
    varsayilanKat: { 200: 5, 250: 6 },
    enFazlaDuvar: 8
  };
  /* ========================================================== */

  var R = document.getElementById("raf-hesap");
  if (!R || R.dataset.ok) return;
  R.dataset.ok = "1";

  var css = "" +
    "#raf-hesap{--a:#e2701f;--ink:#1b1b1b;--mut:#666;--ln:#e3e3e3;--bg:#f6f6f6;" +
    "max-width:960px;margin:0 auto;color:var(--ink);font-family:inherit;font-size:15px;line-height:1.45;text-align:left}" +
    "#raf-hesap *{box-sizing:border-box}" +
    "#raf-hesap .rh-k{background:#fff;border:1px solid var(--ln);border-radius:12px;padding:16px;margin:0 0 14px}" +
    "#raf-hesap h3{font-size:17px;font-weight:700;margin:0 0 12px;padding:0;color:var(--ink)}" +
    "#raf-hesap h4{font-size:15px;font-weight:700;margin:0;padding:0;color:var(--ink)}" +
    "#raf-hesap .rh-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}" +
    "#raf-hesap label.rh-f{display:block;font-size:13px;color:var(--mut);margin:0}" +
    "#raf-hesap label.rh-f input,#raf-hesap label.rh-f select{display:block;width:100%;height:46px;margin:6px 0 0;padding:0 12px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1px solid #cfcfcf;border-radius:8px}" +
    "#raf-hesap .rh-sep{height:1px;background:var(--ln);margin:14px 0}" +
    "#raf-hesap .rh-dg{border:1px solid var(--ln);border-radius:10px;padding:12px;margin-top:12px;background:#fcfcfc}" +
    "#raf-hesap .rh-dg h4{margin:0 0 8px}" +
    "#raf-hesap .rh-s{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}" +
    "#raf-hesap .rh-o{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--ln);border-radius:10px;padding:12px;cursor:pointer;margin:0}" +
    "#raf-hesap .rh-o input{margin:3px 0 0;width:18px;height:18px;flex:0 0 auto;accent-color:var(--a)}" +
    "#raf-hesap .rh-o b{display:block;font-size:14px}" +
    "#raf-hesap .rh-o span{display:block;font-size:12.5px;color:var(--mut)}" +
    "#raf-hesap .rh-o span.ic{font-size:inherit;color:var(--ink)}" +
    "#raf-hesap .rh-o em{display:block;font-style:normal;font-weight:800;font-size:16px;margin-top:4px;color:var(--ink)}" +
    "#raf-hesap .rh-o.on{border-color:var(--a);background:#fff5ee}" +
    "#raf-hesap .rh-dv{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:14px}" +
    "#raf-hesap .rh-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:8px}" +
    "#raf-hesap .rh-dh span{font-size:14px;color:var(--mut)}" +
    "#raf-hesap .rh-dh strong{font-size:15px}" +
    "#raf-hesap .rh-cz{background:var(--bg);border-radius:8px;padding:8px}" +
    "#raf-hesap .rh-cz svg{display:block;width:100%;height:auto}" +
    "#raf-hesap .rh-n{font-size:13px;color:var(--mut);margin:8px 0 0}" +
    "#raf-hesap .rh-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}" +
    "#raf-hesap .rh-st div{text-align:center;border:1px solid var(--ln);border-radius:10px;padding:8px 4px}" +
    "#raf-hesap .rh-st b{display:block;font-size:20px}" +
    "#raf-hesap .rh-st span{font-size:12px;color:var(--mut)}" +
    "#raf-hesap .rh-u{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}" +
    "#raf-hesap .rh-u>div{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--ln);border-radius:10px;padding:8px 10px}" +
    "#raf-hesap .rh-u .w{font-size:13px;color:var(--mut)}" +
    "#raf-hesap .rh-u .c{font-size:16px;font-weight:700}" +
    "#raf-hesap .rh-u .b{display:flex;gap:6px}" +
    "#raf-hesap button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #cfcfcf;background:#fff;color:var(--ink);padding:4px 10px;min-height:36px;min-width:36px;margin:0;text-transform:none}" +
    "#raf-hesap button:hover{border-color:var(--a)}" +
    "#raf-hesap .rh-w{color:#c0392b;font-weight:600}" +
    "#raf-hesap table{width:100%;border-collapse:collapse;font-size:14px;margin:0;border:0}" +
    "#raf-hesap th{text-align:left;font-size:12px;font-weight:600;color:var(--mut);padding:8px 6px;border:0;border-bottom:1px solid var(--ln);background:none}" +
    "#raf-hesap td{padding:9px 6px;border:0;border-bottom:1px solid var(--ln);vertical-align:top;background:none}" +
    "#raf-hesap .r{text-align:right;white-space:nowrap}" +
    "#raf-hesap td small{color:var(--mut)}" +
    "#raf-hesap .rh-t{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding:14px;border-radius:10px;background:#fff5ee}" +
    "#raf-hesap .rh-t .big{font-size:28px;font-weight:800;line-height:1.1}" +
    "#raf-hesap .rh-t .lb{font-size:13px;color:var(--mut)}" +
    "#raf-hesap .rh-wa{background:#25d366;border-color:#25d366;color:#fff;font-weight:700;padding:10px 18px}" +
    "#raf-hesap .rh-pdf{background:#2f3338;border-color:#2f3338;color:#fff;font-weight:700;padding:10px 18px}" +
    "#raf-hesap .rh-btn{display:flex;flex-wrap:wrap;gap:8px}" +
    "#raf-hesap .rh-kdv{display:flex;align-items:center;gap:8px;font-size:14px;cursor:pointer;margin:0}" +
    "#raf-hesap .rh-kdv input{width:18px;height:18px;margin:0;accent-color:var(--a)}" +
    "#raf-hesap .rh-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}" +
    "#raf-hesap .rh-hd h3{margin:0}" +
    (window.AcarRafOrtak ? window.AcarRafOrtak.css("#raf-hesap", "rh") : "") +
    "#raf-hesap .rh-pb{font-size:13px;font-weight:700;margin:10px 0 0}" +
    "@media (max-width:640px){#raf-hesap .rh-st{grid-template-columns:repeat(2,1fr)}#raf-hesap .rh-u{grid-template-columns:1fr}#raf-hesap .hs{display:none}}";

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function opt(arr, suf) { return arr.map(function (v) { return '<option value="' + v + '">' + v + suf + "</option>"; }).join(""); }
  var duvarOpt = ""; for (var i2 = 1; i2 <= AYAR.enFazlaDuvar; i2++) duvarOpt += '<option value="' + i2 + '">' + i2 + " duvar</option>";
  var profiller = Object.keys(AYAR.profilFiyati).map(Number);
  var MODLAR = [
    { id: "eko", ad: "En uygun fiyat", ac: "En az maliyetli dizilim." },
    { id: "az", ad: "Az boşluklu", ac: "Boşluk en fazla " + AYAR.azBosluk + " cm, en uygun fiyat." },
    { id: "dolu", ad: "Duvarı tam doldur", ac: "En az boşluk kalan dizilim." }
  ];

  R.innerHTML =
    '<div class="rh-k"><h3>1. Duvarlar ve raf ölçüleri</h3>' +
    '<div class="rh-g"><label class="rh-f">Kaç duvara raf kurulacak?<select id="rh-dn">' + duvarOpt + "</select></label></div>" +
    '<div id="rh-dw"></div>' +
    "</div>" +
    '<div class="rh-k"><h3>2. Kurulum tipi</h3><div class="rh-s">' +
    '<label class="rh-o"><input type="radio" name="rh-t" value="b" checked><span class="ic"><b>Bitişik (ortak profilli)</b><span>Yan yana üniteler aradaki profilleri paylaşır, daha ekonomik.</span></span></label>' +
    '<label class="rh-o"><input type="radio" name="rh-t" value="a"><span class="ic"><b>Ayrı ayrı üniteler</b><span>Her ünite kendi 4 profiliyle kurulur.</span></span></label>' +
    "</div></div>" +
    '<div class="rh-k"><h3>3. Raf yerleşimi</h3>' +
    '<div class="rh-s" id="rh-m"></div>' +
    '<div id="rh-3d" style="margin-top:12px"></div>' +
    '<div id="rh-ws"></div>' +
    '<p class="rh-n">Şematik görünüm · Ölçüler cm · Her duvarda ünite sayısını +/− ile değiştirebilirsiniz.</p></div>' +
    '<div class="rh-k"><div class="rh-hd"><h3>4. Fiyat</h3><span class="rh-n" style="margin:0">Fiyatlara %' + AYAR.kdv * 100 + " KDV dahildir</span></div>" +
    '<div class="rh-st"><div><b id="rh-s1"></b><span>Ünite</span></div><div><b id="rh-s2"></b><span>Raf tablası</span></div><div><b id="rh-s3"></b><span>Profil</span></div><div><b id="rh-s4"></b><span>Somun-cıvata</span></div></div>' +
    '<table><thead><tr><th scope="col">Malzeme</th><th scope="col" class="r hs">Adet × Fiyat</th><th scope="col" class="r">Tutar</th></tr></thead><tbody id="rh-b"></tbody></table>' +
    '<div class="rh-t"><div><div class="lb" id="rh-tl"></div><div class="big" id="rh-tt"></div><div class="lb">Montaj ve nakliye dahil değildir.</div></div>' +
    '<div class="rh-btn"><button type="button" class="rh-pdf" id="rh-pdf">PDF olarak indir</button>' +
    '<button type="button" class="rh-wa" id="rh-wa">WhatsApp ile sipariş ver</button></div></div></div>';
  // yerleşim çizimi: sayfa kaydırılınca yanda küçük, taşınabilir bir pencerede de görünür
  if (window.AcarRafOrtak && window.AcarRafOrtak.mini) window.AcarRafOrtak.mini(R, "rh-ws");

  function $(id) { return document.getElementById(id); }
  function tl(n) { return n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }); }
  function kd(n) { return tl(Math.round(n * (1 + AYAR.kdv) * 100) / 100); }   // KDV dahil fiyat yazısı
  function cm(n) { return (Math.round(n * 10) / 10).toLocaleString("tr-TR"); }

  // adet: duvarın her bölümü için ünite adetleri (kapı / kolon / engeller duvarı bölümlere ayırır)
  var S = { t: "b", m: "eko", duvarlar: [{ w: 300, d: 31, p: 200, k: 5, adet: null, engeller: [] }] };
  function bolumler(d) { return window.AcarRafOrtak ? window.AcarRafOrtak.bolumler(d.w, 0, d.w, d.engeller) : [{ bas: 0, son: d.w, zk: 0 }]; }
  function bolumYerlestir(d, mod) { return bolumler(d).map(function (b) { return yerlestir({ w: b.son - b.bas, d: d.d, p: d.p, k: d.k }, mod); }); }
  // toplam() için tüm duvarların tüm bölümleri: [{ a, dv }]
  function liste(adetler) { var l = []; S.duvarlar.forEach(function (d, i) { (adetler ? adetler(d) : d.adet).forEach(function (a) { l.push({ a: a, dv: d }); }); }); return l; }
  var G = AYAR.genislikler;

  function pay() { return S.t === "b" ? AYAR.payBitisik : AYAR.payAyri; }
  function uniteSay(a) { return G.reduce(function (s, w) { return s + a[w]; }, 0); }
  function kullanilan(a) { return G.reduce(function (s, w) { return s + a[w] * (w + pay()); }, 0); }
  function profilSay(n) { return n === 0 ? 0 : S.t === "b" ? 2 * (n + 1) : 4 * n; }
  function civataRaf(n) { return S.t === "b" && n > 1 ? AYAR.civataBitisik : AYAR.civataTekli; }

  // Tek duvarın malzemeleri
  function duvarMalzeme(a, dv) {
    var n = uniteSay(a), raf = n * dv.k, prof = profilSay(n), civ = raf * civataRaf(n);
    var tutar = raf * AYAR.rafFiyati[dv.d] + prof * AYAR.profilFiyati[dv.p] + civ * AYAR.civataFiyati;
    return { n: n, raf: raf, prof: prof, civ: civ, tutar: tutar };
  }

  // Duvara sığan tüm dizilimleri dener ve seçilen moda göre en iyisini döner
  function yerlestir(dv, mod) {
    var W = dv.w, p = pay(), enKucuk = Math.min.apply(null, G) + p, best = null, enAzBosluk = Infinity, adaylar = [];
    for (var i = 0; i * (G[0] + p) <= W; i++)
      for (var j = 0; i * (G[0] + p) + j * (G[1] + p) <= W; j++)
        for (var k = 0; i * (G[0] + p) + j * (G[1] + p) + k * (G[2] + p) <= W; k++) {
          var n = i + j + k; if (!n) continue;
          var a = {}; a[G[0]] = i; a[G[1]] = j; a[G[2]] = k;
          var bos = W - kullanilan(a);
          if (bos >= enKucuk) continue;               // başka ünite sığıyorsa geç
          var c = { a: a, bos: bos, f: duvarMalzeme(a, dv).tutar, n: n };
          adaylar.push(c);
          if (bos < enAzBosluk) enAzBosluk = bos;
        }
    if (!adaylar.length) { var z = {}; G.forEach(function (w) { z[w] = 0; }); return z; }
    var limit = mod === "az" ? Math.max(AYAR.azBosluk, enAzBosluk) : Infinity;
    adaylar.forEach(function (c) {
      if (c.bos > limit + 1e-9) return;
      var key = mod === "dolu" ? [c.bos, c.f, c.n] : [c.f, c.bos, c.n];
      if (!best || kucuk(key, best.key)) best = { key: key, a: c.a };
    });
    return best.a;
  }
  function kucuk(x, y) { for (var i = 0; i < x.length; i++) if (Math.abs(x[i] - y[i]) > 1e-9) return x[i] < y[i]; return false; }

  // Tüm duvarların toplam malzeme listesi
  // liste: [{ a: adetler, dv: duvar }]
  function toplam(liste) {
    var raflar = {}, profs = {}, n = 0, raf = 0, prof = 0, civ = 0;
    liste.forEach(function (x) {
      var m = duvarMalzeme(x.a, x.dv);
      n += m.n; raf += m.raf; prof += m.prof; civ += m.civ;
      G.forEach(function (w) { if (x.a[w]) { var key = x.dv.d + "×" + w; raflar[key] = (raflar[key] || 0) + x.a[w] * x.dv.k; } });
      if (m.prof) profs[x.dv.p] = (profs[x.dv.p] || 0) + m.prof;
    });
    var satir = [];
    AYAR.derinlikler.forEach(function (d) {
      G.forEach(function (w) { var key = d + "×" + w; if (raflar[key]) satir.push({ ad: "Raf tablası " + key + " cm", adet: raflar[key], fiyat: AYAR.rafFiyati[d] }); });
    });
    profiller.forEach(function (h) { if (profs[h]) satir.push({ ad: "Profil " + h + " cm", adet: profs[h], fiyat: AYAR.profilFiyati[h] }); });
    if (prof) satir.push({ ad: "Pabuç (ayak)", adet: prof, fiyat: 0 });
    if (civ) satir.push({ ad: "Somun-cıvata", not: S.t === "b" ? "bitişikte raf başı " + AYAR.civataBitisik + ", tekli ünitede " + AYAR.civataTekli + " adet" : "raf başı " + AYAR.civataTekli + " adet", adet: civ, fiyat: AYAR.civataFiyati });
    var ara = satir.reduce(function (s, x) { return s + x.adet * x.fiyat; }, 0);
    return { satir: satir, n: n, raf: raf, prof: prof, civ: civ, ara: ara };
  }

  // Derinlikli (eğik perspektif) çelik raf çizimi
  function ciz(svg, dv, id) {
    var bl = bolumler(dv), Wd = dv.w, p = pay(), H = dv.p, D = dv.d;
    var ox = D * 0.62, oy = D * 0.42;
    var used = 0; bl.forEach(function (b, bi) { used = Math.max(used, b.bas + kullanilan(dv.adet[bi])); });
    var W = Math.max(Wd, used, 60);
    var fs = Math.max(10, Math.min(W, 700) / 28);
    var L = fs * 2.6, T = oy + fs * 1.2, pw = 3.6, lip = 3.2;
    var floor = T + H, s = "";
    function r(n) { return Math.round(n * 10) / 10; }
    function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (q) { return r(q[0]) + "," + r(q[1]); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>"; }
    function rect(x, y, w, h, fill, extra) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" fill="' + fill + '"' + (extra || "") + "/>"; }

    s += "<defs>" +
      '<linearGradient id="rh-gp' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7d8894"/><stop offset=".45" stop-color="#c9d1d8"/><stop offset="1" stop-color="#8b96a1"/></linearGradient>' +
      '<linearGradient id="rh-gs' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f5"/><stop offset="1" stop-color="#cfd7de"/></linearGradient>' +
      '<linearGradient id="rh-gw' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbfb"/><stop offset="1" stop-color="#eeeeee"/></linearGradient>' +
      "</defs>";
    s += rect(L + ox, T - oy, Wd, H + oy, "url(#rh-gw" + id + ")", ' stroke="#e2e2e2"');
    s += poly([[L, floor], [L + Wd, floor], [L + Wd + ox, floor - oy], [L + ox, floor - oy]], "#e9e5df");
    // kapı, kolon, girinti ve engeller (z: duvardan uzaklık; raf derinliği kadar öne eğik çizim)
    if (window.AcarRafOrtak) s += window.AcarRafOrtak.svgEngeller(dv.engeller, Wd, H, function (x2, h, z) { return [L + x2 + (D - z) * 0.62, floor - h - (D - z) * 0.42]; }, fs);

    var units = [], posts = [], x = L, bosluklar = [];
    bl.forEach(function (b, bi) {
      var a = dv.adet[bi], seq = [], uu = [];
      G.forEach(function (w) { for (var i = 0; i < a[w]; i++) seq.push(w); });
      x = L + b.bas;
      seq.forEach(function (w) { uu.push({ x: x + (S.t === "a" ? p / 2 : 0), w: w }); x += w + p; });
      if (S.t === "b") { uu.forEach(function (u, i) { if (i === 0) posts.push(u.x); posts.push(u.x + u.w); }); if (uu.length) posts[posts.length - 1] -= pw; }
      else uu.forEach(function (u) { posts.push(u.x, u.x + u.w - pw); });
      units = units.concat(uu);
      bosluklar.push({ x: x, kalan: b.son - b.bas - kullanilan(a), n: uu.length });
    });

    if (units.length) s += '<ellipse cx="' + r((L + x + ox) / 2) + '" cy="' + r(floor - oy / 2) + '" rx="' + r((x - L) / 2 + ox / 2) + '" ry="' + r(oy / 2 + 2) + '" fill="#000" opacity=".07"/>';
    posts.forEach(function (px) { s += rect(px + ox, T - oy, pw, H, "#9aa5af"); });

    var ys = [];
    for (var i = 0; i < dv.k; i++) ys.push(floor - 6 - (H - 6 - lip) * (dv.k === 1 ? 0 : i / (dv.k - 1)));
    ys.forEach(function (y) {
      units.forEach(function (u) {
        var x0 = u.x, x1 = u.x + u.w;
        s += poly([[x0, y], [x1, y], [x1 + ox, y - oy], [x0 + ox, y - oy]], "url(#rh-gs" + id + ")", ' stroke="#b7c0c8" stroke-width=".5"');
        s += rect(x0, y, u.w, lip, "#a7b1bb");
        s += rect(x0, y, u.w, 0.7, "#e8edf1");
      });
    });

    posts.forEach(function (px) {
      s += poly([[px + pw, T], [px + pw + 1.6, T - 1.1], [px + pw + 1.6, floor - 1.1], [px + pw, floor]], "#6f7a85");
      s += rect(px, T, pw, H, "url(#rh-gp" + id + ")");
      for (var y = T + 4; y < floor - 4; y += 5) s += rect(px + 1.1, y, 1.4, 2.4, "#4a545e", ' rx=".6"');
      s += rect(px - 0.8, floor - 1.6, pw + 1.6, 2.2, "#2b2f33", ' rx=".5"');
    });

    var dimY = floor + fs * 1.4;
    units.forEach(function (u) {
      s += '<text x="' + r(u.x + u.w / 2) + '" y="' + r(dimY) + '" text-anchor="middle" font-size="' + r(fs) + '" font-weight="700" fill="#1b1b1b">' + u.w + "</text>";
    });
    bosluklar.forEach(function (b) { if (b.n && b.kalan >= fs * 1.5) s += '<text x="' + r(b.x + b.kalan / 2) + '" y="' + r(dimY) + '" text-anchor="middle" font-size="' + r(fs * 0.75) + '" fill="#999">boş ' + cm(b.kalan) + "</text>"; });
    var dy2 = dimY + fs * 0.9;
    s += '<line x1="' + r(L) + '" x2="' + r(L + Wd) + '" y1="' + r(dy2) + '" y2="' + r(dy2) + '" stroke="#999" stroke-width="' + r(fs / 14) + '"/>';
    s += '<text x="' + r(L + Wd / 2) + '" y="' + r(dy2 + fs * 1.05) + '" text-anchor="middle" font-size="' + r(fs * 0.8) + '" fill="#666">Duvar ' + cm(Wd) + " cm</text>";
    s += '<line x1="' + r(L - fs * 0.9) + '" x2="' + r(L - fs * 0.9) + '" y1="' + r(T) + '" y2="' + r(floor) + '" stroke="#e2701f" stroke-width="' + r(fs / 10) + '"/>';
    s += '<text x="' + r(L - fs * 1.25) + '" y="' + r(T + H / 2) + '" text-anchor="middle" font-size="' + r(fs * 0.85) + '" font-weight="700" fill="#e2701f" transform="rotate(-90 ' + r(L - fs * 1.25) + " " + r(T + H / 2) + ')">' + H + " cm</text>";
    if (units.length) {
      var ex = units[units.length - 1].x + units[units.length - 1].w;
      s += '<text x="' + r(Math.max(ex, L + Wd) + ox + fs * 0.4) + '" y="' + r(T - oy / 2 + fs * 0.3) + '" font-size="' + r(fs * 0.75) + '" fill="#e2701f" font-weight="700">' + D + " cm</text>";
    }
    svg.setAttribute("viewBox", "0 0 " + r(L + W + ox + fs * 3.6) + " " + r(dy2 + fs * 1.6));
    svg.innerHTML = s;
  }

  // Duvar ölçü kutuları (yalnızca duvar sayısı değişince yeniden çizilir)
  function sec(i, f, arr, suf, val) {
    return '<select data-dw="' + i + '" data-f="' + f + '">' + arr.map(function (v) { return '<option value="' + v + '"' + (v === val ? " selected" : "") + ">" + v + suf + "</option>"; }).join("") + "</select>";
  }
  function duvarKutulari() {
    var katlar = []; for (var k = 2; k <= 10; k++) katlar.push(k);
    $("rh-dw").innerHTML = S.duvarlar.map(function (d, i) {
      return '<div class="rh-dg"><h4>' + (i + 1) + '. Duvar</h4><div class="rh-g">' +
        '<label class="rh-f">Duvar genişliği (cm)<input type="number" inputmode="numeric" min="0" data-dw="' + i + '" data-f="w" value="' + d.w + '"></label>' +
        '<label class="rh-f">Raf derinliği' + sec(i, "d", AYAR.derinlikler, " cm", d.d) + "</label>" +
        '<label class="rh-f">Raf yüksekliği' + sec(i, "p", profiller, " cm", d.p) + "</label>" +
        '<label class="rh-f">Kat sayısı' + sec(i, "k", katlar, " kat", d.k) + "</label>" +
        "</div>" + (window.AcarRafOrtak ? window.AcarRafOrtak.form("rh", i, d.engeller) : "") + "</div>";
    }).join("");
  }

  function sifirla() { S.duvarlar.forEach(function (d) { d.adet = null; }); }

  function guncelle() {
    S.duvarlar.forEach(function (d) { if (!d.adet || d.adet.length !== bolumler(d).length) d.adet = bolumYerlestir(d, S.m); });

    // yerleşim seçenekleri, her birinin toplam fiyatıyla
    $("rh-m").innerHTML = MODLAR.map(function (m) {
      var t = toplam(liste(function (d) { return bolumYerlestir(d, m.id); }));
      return '<label class="rh-o' + (S.m === m.id ? " on" : "") + '"><input type="radio" name="rh-m" value="' + m.id + '"' + (S.m === m.id ? " checked" : "") + "><span class=\"ic\"><b>" + m.ad + "</b><span>" + m.ac + "</span><em>" + kd(t.ara) + "</em></span></label>";
    }).join("");

    // duvar çizimleri
    var ws = $("rh-ws");
    ws.innerHTML = S.duvarlar.map(function (d, i) {
      var bl = bolumler(d), mn = 0, mt = 0;
      d.adet.forEach(function (a) { var m = duvarMalzeme(a, d); mn += m.n; mt += m.tutar; });
      var html = '<div class="rh-dv"><div class="rh-dh"><h4>' + (i + 1) + ". Duvar · " + cm(d.w) + " cm · " + d.d + " cm derinlik · " + d.p + " cm · " + d.k + " kat</h4><span>" + mn + " ünite · <strong>" + kd(mt) + "</strong></span></div>" +
        '<div class="rh-cz"><svg data-svg="' + i + '" role="img" aria-label="' + (i + 1) + '. duvar raf yerleşimi"></svg></div>';
      if (!bl.length) html += '<p class="rh-n rh-w">Bu duvarda raf kurulacak alan kalmadı.</p>';
      bl.forEach(function (b, bi) {
        var a = d.adet[bi], uz = b.son - b.bas, kul = kullanilan(a), kalan = uz - kul;
        if (bl.length > 1 || b.ad) html += '<div class="rh-pb">' + (b.ad || "Bölüm " + (bi + 1)) + " · " + cm(uz) + " cm</div>";
        html += '<div class="rh-u">' + G.map(function (w) {
          return '<div><div><div class="w">' + d.d + "×" + w + ' cm</div><div class="c">' + a[w] + ' adet</div></div><div class="b"><button type="button" data-i="' + i + '" data-p="' + bi + '" data-w="' + w + '" data-d="-1">−</button><button type="button" data-i="' + i + '" data-p="' + bi + '" data-w="' + w + '" data-d="1">+</button></div></div>';
        }).join("") + "</div>" +
          '<p class="rh-n">' + (bl.length > 1 ? "Bölüm: <b>" + cm(uz) + " cm</b> · " : "") + "Kurulum genişliği: <b>" + cm(kul) + " cm</b> (ünite başı " + cm(pay()) + " cm pay dahil) · " +
          (kalan >= 0 ? "Boşluk: <b>" + cm(kalan) + " cm</b>" : '<span class="rh-w">' + (bl.length > 1 ? "Bölümü " : "Duvarı ") + cm(-kalan) + " cm aşıyor!</span>") + "</p>";
      });
      return html + "</div>";
    }).join("");
    S.duvarlar.forEach(function (d, i) { ciz(ws.querySelector('[data-svg="' + i + '"]'), d, i); });

    // fiyat
    var b = toplam(liste());
    $("rh-s1").textContent = b.n; $("rh-s2").textContent = b.raf; $("rh-s3").textContent = b.prof; $("rh-s4").textContent = b.civ;
    var rows = b.satir.map(function (x) {
      return "<tr><td>" + x.ad + (x.not ? "<br><small>" + x.not + "</small>" : "") + '</td><td class="r hs">' + x.adet + " × " + (x.fiyat ? kd(x.fiyat) : "dahil") + '</td><td class="r">' + (x.fiyat ? kd(x.adet * x.fiyat) : "Dahil") + "<br><small>" + x.adet + " adet</small></td></tr>";
    }).join("");
    rows += '<tr><td><b>Toplam (KDV dahil)</b></td><td class="hs"></td><td class="r"><b>' + kd(b.ara) + "</b></td></tr>";
    if (!b.n) rows = '<tr><td colspan="3">Duvar genişliği en az ' + Math.min.apply(null, G) + " cm olmalı.</td></tr>";
    $("rh-b").innerHTML = rows;
    $("rh-tl").textContent = "Toplam (KDV dahil)";
    $("rh-tt").textContent = kd(b.ara);
    R.querySelectorAll('input[name="rh-t"]').forEach(function (o) { o.closest(".rh-o").classList.toggle("on", o.checked); });
    if (U3) U3.guncelle();
  }

  function mesaj() {
    var b = toplam(liste());
    var satirlar = ["Merhaba, raf hesaplama sayfasından yazıyorum.",
      "Kurulum: " + (S.t === "b" ? "Bitişik" : "Ayrı ayrı")];
    S.duvarlar.forEach(function (d, i) {
      var say = {}; d.adet.forEach(function (a) { G.forEach(function (w) { say[w] = (say[w] || 0) + a[w]; }); });
      var u = G.filter(function (w) { return say[w]; }).map(function (w) { return say[w] + " adet " + d.d + "×" + w; }).join(", ");
      satirlar.push((i + 1) + ". duvar (" + cm(d.w) + " cm, " + d.p + " cm yükseklik, " + d.k + " kat): " + (u || "-"));
      (d.engeller || []).forEach(function (e) { if (window.AcarRafOrtak) satirlar.push("   " + window.AcarRafOrtak.yazi(e)); });
    });
    satirlar.push("Toplam: " + kd(b.ara) + " (KDV dahil)");
    return satirlar.join("\n");
  }

  // olaylar
  $("rh-dn").addEventListener("change", function (e) {
    var n = +e.target.value;
    while (S.duvarlar.length < n) { var son = S.duvarlar[S.duvarlar.length - 1]; S.duvarlar.push({ w: 300, d: son.d, p: son.p, k: son.k, adet: null, engeller: [] }); }
    S.duvarlar.length = n;
    duvarKutulari(); guncelle();
  });
  function duvarDegisti(e) {
    var i = e.target.dataset.dw, f = e.target.dataset.f; if (i === undefined) return;
    var d = S.duvarlar[i];
    if (f === "w") {
      var v = parseFloat(String(e.target.value).replace(",", "."));
      d.w = isNaN(v) ? 0 : Math.min(3000, Math.max(0, v));
    } else {
      d[f] = +e.target.value;
      if (f === "p") { d.k = AYAR.varsayilanKat[d.p] || d.k; e.target.closest(".rh-g").querySelector('[data-f="k"]').value = d.k; }
    }
    d.adet = null; guncelle();
  }
  function engelOlay(e) {
    if (!window.AcarRafOrtak) return false;
    var s = window.AcarRafOrtak.olay(e, function (k) { return S.duvarlar[+k].engeller; }, function (k) { return S.duvarlar[+k].w; }, "kapi");
    if (!s) return false;
    sifirla(); if (s.yenidenCiz) duvarKutulari(); guncelle();
    return true;
  }
  $("rh-dw").addEventListener("click", engelOlay);
  $("rh-dw").addEventListener("input", function (e) { if (engelOlay(e)) return; if (e.target.dataset.f === "w") duvarDegisti(e); });
  $("rh-dw").addEventListener("change", function (e) { if (engelOlay(e)) return; if (e.target.dataset.f !== "w") duvarDegisti(e); });
  R.addEventListener("change", function (e) {
    if (e.target.name === "rh-t") { S.t = e.target.value; sifirla(); guncelle(); }
    if (e.target.name === "rh-m") { S.m = e.target.value; sifirla(); guncelle(); }
  });
  R.addEventListener("click", function (e) {
    var bt = e.target.closest("button[data-w]");
    if (!bt) return;
    var a = S.duvarlar[+bt.dataset.i].adet[+bt.dataset.p || 0], w = +bt.dataset.w;
    a[w] = Math.max(0, a[w] + (+bt.dataset.d)); guncelle();
  });
  $("rh-pdf").addEventListener("click", function () {
    if (!window.AcarRafTeklifTopla) { alert("PDF özelliği bu sayfada yüklenemedi."); return; }
    window.AcarRafTeklifTopla(R, "Çelik Raf", mesaj(), { duvar: ".rh-dv", toplam: "#rh-tt" });
  });
  $("rh-wa").addEventListener("click", function () { window.open("https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent(mesaj()), "_blank"); });

  // ---- 3D görünüm: seçilen duvar; köşebent profiller, raf tablaları, duvardaki kapı ve engeller
  var U3 = window.AcarRafOrtak ? window.AcarRafOrtak.uc3($("rh-3d"), {
    on: "rh",
    secenekler: function () { return S.duvarlar.length > 1 ? S.duvarlar.map(function (d, i) { return (i + 1) + ". duvar"; }) : null; },
    kur: function (ctx, secim) {
      var d = S.duvarlar[secim] || S.duvarlar[0], W = d.w, H = d.p, D = d.d, p = pay(), pw = 3.5, z0 = 3;
      var dikM = ctx.mat("#9aa5af", true), rafM = ctx.mat("#d3dae0", true), kenM = ctx.mat("#a7b1bb", true);
      var derin = (d.engeller || []).reduce(function (m, e) { return e.tip === "girinti" ? m : Math.max(m, +e.d || 0); }, 0);
      ctx.zemin(-20, W + 20, -10, Math.max(D, derin) + 120);
      var D3 = ctx.duvarGovdesi([0, 0], [1, 0], W, Math.max(260, H + 40), d.engeller, { uzat: false });
      bolumler(d).forEach(function (b, bi) {
        var a = d.adet[bi], zk = b.zk || 0, x = b.bas, seq = [];
        G.forEach(function (w) { for (var i = 0; i < a[w]; i++) seq.push(w); });
        var uu = [];
        seq.forEach(function (w) { uu.push({ x: x + (S.t === "a" ? p / 2 : 0), w: w }); x += w + p; });
        var posts = [];
        if (S.t === "b") { uu.forEach(function (u, i) { if (i === 0) posts.push(u.x); posts.push(u.x + u.w - (i === uu.length - 1 ? pw : 0)); }); }
        else uu.forEach(function (u) { posts.push(u.x, u.x + u.w - pw); });
        var za = z0 + zk, zb = z0 + zk + D;
        posts.forEach(function (px) { D3.kutu(px, px + pw, za, za + pw, 0, H, dikM); D3.kutu(px, px + pw, zb - pw, zb, 0, H, dikM); });
        for (var q = 0; q < d.k; q++) {
          var h = 6 + (H - 9) * (d.k === 1 ? 0 : q / (d.k - 1));
          uu.forEach(function (u) {
            D3.kutu(u.x, u.x + u.w, za, zb, h, h + 1, rafM);
            D3.kutu(u.x, u.x + u.w, zb - 0.6, zb, h - 2.5, h + 1, kenM);
            D3.kutu(u.x, u.x + u.w, za, za + 0.6, h - 2.5, h + 1, kenM);
          });
        }
      });
    }
  }) : null;

  duvarKutulari();
  guncelle();
})();


(function () {
  /* ======== FİYATLAR VE AYARLAR (buradan değiştirin) ======== */
  // Fiyatlar KDV HARİÇ girilir; ekranda KDV eklenmiş hâli gösterilir.
  var AYAR = {
    whatsapp: "905376605348",
    derinlikler: [40, 50, 60, 70, 80, 90],        // ayak ve tabla derinliği (cm)
    yukseklikler: [200, 250],                     // ayak yüksekliği (cm)
    ayakFiyati: {                                 // yükseklik -> derinlik -> TL
      200: { 40: 1300, 50: 1300, 60: 1300, 70: 1300, 80: 1450, 90: 1450 },
      250: { 40: 1550, 50: 1550, 60: 1550, 70: 1550, 80: 1650, 90: 1650 }
    },
    traversler: [180, 150, 120, 90],              // travers (göz) boyları, büyükten küçüğe
    traversFiyati: { 90: 300, 120: 350, 150: 400, 180: 450 },
    rafEni: 30,                                   // tablalar hep 30 cm genişliğinde
    rafFiyati: { 40: 140, 50: 160, 60: 180, 70: 200, 80: 250, 90: 300 },   // 0,70 mm sac tabla, derinliğe göre (TL)
    // Renk seçenekleri: ayak ve travers fiyatı bu çarpanla hesaplanır
    renkler: {
      standart: { ad: "Turuncu-Mavi", carpan: 1 },
      beyaz: { ad: "Beyaz", carpan: 0.8 }        // beyazda ayak ve travers %20 daha ucuz
    },
    // Tabla malzemesi: 0,70 mm sac tabla fiyatına eklenecek fark (TL, tabla başına)
    raflar: {
      sac070: { ad: "0,70 mm sac tabla", kisa: "0,70 mm sac", fark: 0 },
      sac100: { ad: "1 mm sac tabla", kisa: "1 mm sac", fark: 100 },
      sunta: { ad: "1,8 sunta tabla", kisa: "1,8 sunta", fark: -50 }
    },
    ayakPayi: 3,                                  // her ayağın genişliğe eklediği pay (cm)
    // "Az boşluklu" seçeneği: ÖNCE FİYAT, SONRA BOŞLUK.
    // En az boşluk bırakan dizilimden en fazla bu kadar (cm) fazla boşluk bırakan
    // dizilimler arasından EN UCUZU seçilir. Örn. 10 cm ve 15 cm boşluklu iki seçenekten ucuz olanı.
    fiyatPayi: 15,
    kdv: 0.20,
    varsayilanKat: { 200: 4, 250: 5 },
    enFazlaDuvar: 8
  };
  /* ========================================================== */

  var R = document.getElementById("rack-hesap");
  if (!R || R.dataset.ok) return;
  R.dataset.ok = "1";
  var P = "#rack-hesap";

  var css = [
    P + "{--a:#e2701f;--ink:#1b1b1b;--mut:#666;--ln:#e3e3e3;--bg:#f6f6f6;max-width:960px;margin:0 auto;color:var(--ink);font-family:inherit;font-size:15px;line-height:1.45;text-align:left}",
    P + " *{box-sizing:border-box}",
    P + " .rk-k{background:#fff;border:1px solid var(--ln);border-radius:12px;padding:16px;margin:0 0 14px}",
    P + " h3{font-size:17px;font-weight:700;margin:0 0 12px;padding:0;color:var(--ink)}",
    P + " h4{font-size:15px;font-weight:700;margin:0;padding:0;color:var(--ink)}",
    P + " .rk-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}",
    P + " label.rk-f{display:block;font-size:13px;color:var(--mut);margin:0}",
    P + " label.rk-f input," + P + " label.rk-f select{display:block;width:100%;height:46px;margin:6px 0 0;padding:0 12px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1px solid #cfcfcf;border-radius:8px}",
    P + " .rk-dg{border:1px solid var(--ln);border-radius:10px;padding:12px;margin-top:12px;background:#fcfcfc}",
    P + " .rk-dg h4{margin:0 0 8px}",
    P + " .rk-s{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}",
    P + " .rk-o{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--ln);border-radius:10px;padding:12px;cursor:pointer;margin:0}",
    P + " .rk-o input{margin:3px 0 0;width:18px;height:18px;flex:0 0 auto;accent-color:var(--a)}",
    P + " .rk-o b{display:block;font-size:14px}",
    P + " .rk-o span{display:block;font-size:12.5px;color:var(--mut)}",
    P + " .rk-o span.ic{font-size:inherit;color:var(--ink)}",
    P + " .rk-o em{display:block;font-style:normal;font-weight:800;font-size:16px;margin-top:4px;color:var(--ink)}",
    P + " .rk-o.on{border-color:var(--a);background:#fff5ee}",
    P + " .rk-dv{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:14px}",
    P + " .rk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:8px}",
    P + " .rk-dh span{font-size:14px;color:var(--mut)}",
    P + " .rk-dh strong{font-size:15px}",
    P + " .rk-cz{background:var(--bg);border-radius:8px;padding:8px}",
    P + " .rk-cz svg{display:block;width:100%;height:auto}",
    P + " .rk-n{font-size:13px;color:var(--mut);margin:8px 0 0}",
    P + " .rk-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}",
    P + " .rk-st div{text-align:center;border:1px solid var(--ln);border-radius:10px;padding:8px 4px}",
    P + " .rk-st b{display:block;font-size:20px}",
    P + " .rk-st span{font-size:12px;color:var(--mut)}",
    P + " .rk-u{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}",
    P + " .rk-u>div{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--ln);border-radius:10px;padding:8px 10px}",
    P + " .rk-u .w{font-size:13px;color:var(--mut)}",
    P + " .rk-u .c{font-size:16px;font-weight:700}",
    P + " .rk-u .b{display:flex;gap:6px}",
    P + " button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #cfcfcf;background:#fff;color:var(--ink);padding:4px 10px;min-height:36px;min-width:36px;margin:0;text-transform:none}",
    P + " button:hover{border-color:var(--a)}",
    P + " .rk-w{color:#c0392b;font-weight:600}",
    P + " table{width:100%;border-collapse:collapse;font-size:14px;margin:0;border:0}",
    P + " th{text-align:left;font-size:12px;font-weight:600;color:var(--mut);padding:8px 6px;border:0;border-bottom:1px solid var(--ln);background:none}",
    P + " td{padding:9px 6px;border:0;border-bottom:1px solid var(--ln);vertical-align:top;background:none}",
    P + " .r{text-align:right;white-space:nowrap}",
    P + " td small{color:var(--mut)}",
    P + " .rk-t{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding:14px;border-radius:10px;background:#fff5ee}",
    P + " .rk-t .big{font-size:28px;font-weight:800;line-height:1.1}",
    P + " .rk-t .lb{font-size:13px;color:var(--mut)}",
    P + " .rk-wa{background:#25d366;border-color:#25d366;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .rk-pdf{background:#2f3338;border-color:#2f3338;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .rk-btn{display:flex;flex-wrap:wrap;gap:8px}",
    P + " .rk-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}",
    P + " .rk-hd h3{margin:0}",
    (window.AcarRafOrtak ? window.AcarRafOrtak.css(P, "rk") : ""),
    P + " .rk-pb{font-size:13px;font-weight:700;margin:10px 0 0}",
    "@media (max-width:760px){" + P + " .rk-u{grid-template-columns:repeat(2,1fr)}}",
    "@media (max-width:640px){" + P + " .rk-st{grid-template-columns:repeat(2,1fr)}" + P + " .rk-u{grid-template-columns:1fr}" + P + " .hs{display:none}}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var T_ = AYAR.traversler;
  var MODLAR = [
    { id: "az", ad: "Az boşluklu", ac: "Az boşluk bırakan dizilimler içinde en uygun fiyatlısı." },
    { id: "dolu", ad: "Duvarı tam doldur", ac: "En az boşluk kalan dizilim." }
  ];
  var duvarOpt = ""; for (var i2 = 1; i2 <= AYAR.enFazlaDuvar; i2++) duvarOpt += '<option value="' + i2 + '">' + i2 + " duvar</option>";

  R.innerHTML =
    '<div class="rk-k"><h3>1. Duvarlar ve raf ölçüleri</h3>' +
    '<div class="rk-g"><label class="rk-f">Kaç duvara raf kurulacak?<select id="rk-dn">' + duvarOpt + "</select></label></div>" +
    '<div id="rk-dw"></div></div>' +
    '<div class="rk-k"><h3>2. Raf yerleşimi</h3>' +
    '<div class="rk-s" id="rk-m"></div>' +
    '<div id="rk-3d" style="margin-top:12px"></div>' +
    '<div id="rk-ws"></div>' +
    '<p class="rk-n">Şematik görünüm · Ölçüler cm · Her duvarda göz (travers) sayısını +/− ile değiştirebilirsiniz.</p></div>' +
    '<div class="rk-k"><div class="rk-hd"><h3>3. Fiyat</h3><span class="rk-n" style="margin:0">Fiyatlara %' + AYAR.kdv * 100 + " KDV dahildir</span></div>" +
    '<div class="rk-st"><div><b id="rk-s1"></b><span>Göz</span></div><div><b id="rk-s2"></b><span>Ayak</span></div><div><b id="rk-s3"></b><span>Travers</span></div><div><b id="rk-s4"></b><span>Tabla</span></div></div>' +
    '<table><thead><tr><th scope="col">Malzeme</th><th scope="col" class="r hs">Adet × Fiyat</th><th scope="col" class="r">Tutar</th></tr></thead><tbody id="rk-b"></tbody></table>' +
    '<div class="rk-t"><div><div class="lb">Toplam (KDV dahil)</div><div class="big" id="rk-tt"></div><div class="lb">Montaj ve nakliye dahil değildir.</div></div>' +
    '<div class="rk-btn"><button type="button" class="rk-pdf" id="rk-pdf">PDF olarak indir</button>' +
    '<button type="button" class="rk-wa" id="rk-wa">WhatsApp ile sipariş ver</button></div></div></div>';
  // yerleşim çizimi: sayfa kaydırılınca yanda küçük, taşınabilir bir pencerede de görünür
  if (window.AcarRafOrtak && window.AcarRafOrtak.mini) window.AcarRafOrtak.mini(R, "rk-ws");

  function $(id) { return document.getElementById(id); }
  function tl(n) { return n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }); }
  function kd(n) { return tl(Math.round(n * (1 + AYAR.kdv) * 100) / 100); }
  function cm(n) { return (Math.round(n * 10) / 10).toLocaleString("tr-TR"); }

  // adet: duvarın her bölümü için göz adetleri (kapı / kolon / engeller duvarı bölümlere ayırır)
  var S = { m: "az", duvarlar: [{ w: 240, d: 50, h: 200, k: 4, r: "standart", t: "sac070", adet: null, engeller: [] }] };
  function bolumler(d) { return window.AcarRafOrtak ? window.AcarRafOrtak.bolumler(d.w, 0, d.w, d.engeller) : [{ bas: 0, son: d.w, zk: 0 }]; }
  function bolumYerlestir(d, mod) { return bolumler(d).map(function (b) { var k = Object.assign({}, d); k.w = b.son - b.bas; return yerlestir(k, mod); }); }
  function liste(adetler) { var l = []; S.duvarlar.forEach(function (d) { (adetler ? adetler(d) : d.adet).forEach(function (a) { l.push({ a: a, dv: d }); }); }); return l; }
  function rafF(dv) { return AYAR.rafFiyati[dv.d] + AYAR.raflar[dv.t].fark; }
  function ayakF(dv) { return AYAR.ayakFiyati[dv.h][dv.d] * AYAR.renkler[dv.r].carpan; }
  function travF(dv, L) { return AYAR.traversFiyati[L] * AYAR.renkler[dv.r].carpan; }

  function gozSay(a) { return T_.reduce(function (s, L) { return s + a[L]; }, 0); }
  function kullanilan(a) { var n = gozSay(a); return T_.reduce(function (s, L) { return s + a[L] * L; }, 0) + (n ? (n + 1) * AYAR.ayakPayi : 0); }
  function rafAdet(L) { return Math.round(L / AYAR.rafEni); }

  // Tek duvarın malzemeleri
  function duvarMalzeme(a, dv) {
    var n = gozSay(a), ayak = n ? n + 1 : 0, trav = 0, raf = 0;
    T_.forEach(function (L) { trav += a[L] * 2 * dv.k; raf += a[L] * rafAdet(L) * dv.k; });
    var tutar = ayak * ayakF(dv) + raf * rafF(dv);
    T_.forEach(function (L) { tutar += a[L] * 2 * dv.k * travF(dv, L); });
    return { n: n, ayak: ayak, trav: trav, raf: raf, tutar: tutar };
  }

  // Duvara sığan dizilimleri dener (sonuçlar önbelleğe alınır)
  var onbellek = {};
  function yerlestir(dv, mod) {
    var anahtar = [dv.w, dv.d, dv.h, dv.k, dv.r, dv.t, mod].join("|");
    if (onbellek[anahtar]) return Object.assign({}, onbellek[anahtar]);
    var W = dv.w, p = AYAR.ayakPayi, enKucuk = Math.min.apply(null, T_) + p;
    var gozMaliyet = T_.map(function (L) { return 2 * dv.k * travF(dv, L) + rafAdet(L) * dv.k * rafF(dv); });
    var ayakFiyat = ayakF(dv), adaylar = [], enAz = Infinity;
    function dene(idx, kalanW, sayilar, n, maliyet) {
      if (idx === T_.length) {
        if (!n) return;
        var bos = kalanW - p;                 // en sondaki ayağın payı
        if (bos < 0 || bos >= enKucuk) return;
        var f = maliyet + (n + 1) * ayakFiyat;
        var fark = Math.max.apply(null, T_.filter(function (L, i) { return sayilar[i]; })) - Math.min.apply(null, T_.filter(function (L, i) { return sayilar[i]; }));
        adaylar.push({ s: sayilar.slice(), bos: bos, f: f, n: n, fark: fark });
        if (bos < enAz) enAz = bos;
        return;
      }
      var L = T_[idx];
      for (var c = 0; c * (L + p) <= kalanW - p + 1e-9; c++) {
        sayilar[idx] = c;
        dene(idx + 1, kalanW - c * (L + p), sayilar, n + c, maliyet + c * gozMaliyet[idx]);
      }
      sayilar[idx] = 0;
    }
    dene(0, W, [0, 0, 0, 0], 0, 0);
    var sonuc = {}; T_.forEach(function (L) { sonuc[L] = 0; });
    if (adaylar.length) {
      var limit = mod === "az" ? enAz + AYAR.fiyatPayi : Infinity, best = null;
      adaylar.forEach(function (c) {
        if (c.bos > limit + 1e-9) return;
        var key = mod === "dolu" ? [c.bos, c.f, c.n, c.fark] : [c.f, c.bos, c.n, c.fark];
        if (!best || kucuk(key, best.key)) best = { key: key, c: c };
      });
      T_.forEach(function (L, i) { sonuc[L] = best.c.s[i]; });
    }
    onbellek[anahtar] = sonuc;
    return Object.assign({}, sonuc);
  }
  function kucuk(x, y) { for (var i = 0; i < x.length; i++) if (Math.abs(x[i] - y[i]) > 1e-9) return x[i] < y[i]; return false; }

  // Tüm duvarların toplam malzeme listesi; liste: [{ a, dv }]
  function toplam(liste) {
    var kalem = {}, sira = [], n = 0, ayak = 0, trav = 0, raf = 0;
    function ekle(anahtar, ad, not, adet, fiyat) {
      if (!adet) return;
      if (!kalem[anahtar]) { kalem[anahtar] = { ad: ad, not: not, adet: 0, fiyat: fiyat }; sira.push(anahtar); }
      kalem[anahtar].adet += adet;
    }
    liste.forEach(function (x) {
      var dv = x.dv, m = duvarMalzeme(x.a, dv), renk = AYAR.renkler[dv.r].ad;
      n += m.n; ayak += m.ayak; trav += m.trav; raf += m.raf;
      ekle("1|" + dv.h + "|" + dv.d + "|" + dv.r, "Ayak " + dv.d + "×" + dv.h + " cm · " + renk, "", m.ayak, ayakF(dv));
      T_.forEach(function (L) {
        if (!x.a[L]) return;
        ekle("2|" + (1000 + L) + "|" + dv.r, "Travers " + L + " cm · " + renk, "kat başı 2 adet (ön + arka)", x.a[L] * 2 * dv.k, travF(dv, L));
        ekle("3|" + (100 + dv.d) + "|" + dv.t, "Tabla " + dv.d + "×" + AYAR.rafEni + " cm · " + AYAR.raflar[dv.t].kisa, "", x.a[L] * rafAdet(L) * dv.k, rafF(dv));
      });
    });
    var satir = sira.sort().map(function (k) { return kalem[k]; });
    var ara = satir.reduce(function (s, x) { return s + x.adet * x.fiyat; }, 0);
    return { satir: satir, n: n, ayak: ayak, trav: trav, raf: raf, ara: ara };
  }

  // Hafif rack çizimi (eğik perspektif): ayaklar, traversler ve tablalar
  function ciz(svg, dv, id) {
    var beyaz = dv.r === "beyaz", sunta = dv.t === "sunta";
    var RK = beyaz
      ? { p1: "#d9dcdf", p2: "#ffffff", p3: "#cfd3d7", arka: "#d7dadd", bag: "#e9ecef", bagUst: "#ffffff", yan: "#bfc4c9", delik: "#9aa1a8", t1: "#ffffff", t2: "#dfe2e5", tArka: "#d3d7db", kenar: ' stroke="#b9bfc5" stroke-width=".5"' }
      : { p1: "#1c3f9e", p2: "#3f66cf", p3: "#1a3787", arka: "#2a4699", bag: "#2445a8", bagUst: "#4a70d6", yan: "#16307a", delik: "#0d1d4d", t1: "#ff8a2a", t2: "#d9600f", tArka: "#c9580e", kenar: "" };
    var RF = sunta ? { s1: "#f7f3ec", s2: "#e6dccb", ek: "#d8ccb8", on: "#c9b48f" } : { s1: "#ffffff", s2: "#e3e6ea", ek: "#c4cad1", on: "" };
    var bl = bolumler(dv), Wd = dv.w, H = dv.h, D = dv.d, p = AYAR.ayakPayi;
    var ox = D * 0.55, oy = D * 0.38;
    var used = 0; bl.forEach(function (b, bi) { used = Math.max(used, b.bas + kullanilan(dv.adet[bi])); });
    var W = Math.max(Wd, used, 90);
    var fs = Math.max(10, Math.min(W, 700) / 28);
    var L0 = fs * 2.6, T = oy + fs * 1.2, pw = 4.5, bh = 5;
    var floor = T + H, s = "";
    function r(n) { return Math.round(n * 10) / 10; }
    function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (q) { return r(q[0]) + "," + r(q[1]); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>"; }
    function rect(x, y, w, h, fill, extra) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
    function line(x1, y1, x2, y2, c, w) { return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" stroke="' + c + '" stroke-width="' + w + '"/>'; }

    s += "<defs>" +
      '<linearGradient id="rk-gp' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + RK.p1 + '"/><stop offset=".45" stop-color="' + RK.p2 + '"/><stop offset="1" stop-color="' + RK.p3 + '"/></linearGradient>' +
      '<linearGradient id="rk-gb' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + RK.t1 + '"/><stop offset="1" stop-color="' + RK.t2 + '"/></linearGradient>' +
      '<linearGradient id="rk-gs' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + RF.s1 + '"/><stop offset="1" stop-color="' + RF.s2 + '"/></linearGradient>' +
      '<linearGradient id="rk-gw' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbfb"/><stop offset="1" stop-color="#eeeeee"/></linearGradient>' +
      "</defs>";
    s += rect(L0 + ox, T - oy, Wd, H + oy, "url(#rk-gw" + id + ")", ' stroke="#e2e2e2"');
    s += poly([[L0, floor], [L0 + Wd, floor], [L0 + Wd + ox, floor - oy], [L0 + ox, floor - oy]], "#e9e5df");
    if (window.AcarRafOrtak) s += window.AcarRafOrtak.svgEngeller(dv.engeller, Wd, H, function (x2, h, z) { return [L0 + x2 + (D - z) * 0.55, floor - h - (D - z) * 0.38]; }, fs);

    // ayak ve göz konumları (her bölüm ayrı dizi); sınırlar: her ayağın merkezi, gözler iki ayak arasında
    var ayaklar = [], gozler = [], x = L0, bosluklar = [], seq = [];
    bl.forEach(function (b, bi) {
      var a = dv.adet[bi], sq = [], x0 = L0 + b.bas;
      T_.forEach(function (L) { for (var i = 0; i < a[L]; i++) sq.push(L); });
      x = x0;
      if (sq.length) {
        var sinir = [x + p / 2]; x += p;
        sq.forEach(function (L) { gozler.push({ x: x, L: L }); x += L + p; sinir.push(x - p / 2); });
        var xs = x;
        ayaklar = ayaklar.concat(sinir.map(function (b2, i) { return i === 0 ? Math.max(x0, b2 - pw / 2) : i === sinir.length - 1 ? Math.min(xs, b2 + pw / 2) - pw : b2 - pw / 2; }));
      }
      seq = seq.concat(sq);
      bosluklar.push({ x: x, kalan: b.son - b.bas - kullanilan(a), n: sq.length });
    });
    if (seq.length) s += '<ellipse cx="' + r((L0 + x + ox) / 2) + '" cy="' + r(floor - oy / 2) + '" rx="' + r((x - L0) / 2 + ox / 2) + '" ry="' + r(oy / 2 + 2) + '" fill="#000" opacity=".07"/>';

    // arka ayaklar
    ayaklar.forEach(function (ax) { s += rect(ax + ox, T - oy, pw, H, RK.arka, RK.kenar); });

    var ys = [];
    for (var i = 0; i < dv.k; i++) ys.push(floor - 8 - (H - 8 - bh) * (dv.k === 1 ? 0 : i / (dv.k - 1)));
    ys.forEach(function (y) {
      gozler.forEach(function (g) {
        var x0 = g.x, x1 = g.x + g.L;
        // arka travers
        s += rect(x0 + ox, y - oy, x1 - x0, bh * 0.8, RK.tArka, RK.kenar);
        // tabla yüzeyi ve 30 cm'lik ek yerleri
        s += poly([[x0, y], [x1, y], [x1 + ox, y - oy], [x0 + ox, y - oy]], "url(#rk-gs" + id + ")", ' stroke="#cdd2d8" stroke-width=".5"');
        for (var e = g.x + AYAR.rafEni; e < g.x + g.L - 1; e += AYAR.rafEni) s += line(e, y, e + ox, y - oy, RF.ek, 0.6);
        if (sunta) s += rect(x0, y - 1.8, x1 - x0, 1.8, RF.on);
        // ön travers
        s += rect(x0, y, x1 - x0, bh, "url(#rk-gb" + id + ")", RK.kenar);
      });
    });

    // ayak çerçevesi: ön ve arka dikmeyi üstte, ortada ve altta birleştiren yatay parçalar
    ayaklar.forEach(function (ax) {
      var bk = 4.5, x1 = ax + pw / 2, x2 = ax + pw / 2 + ox;
      [T + 3, T + H / 2 - bk / 2, floor - 3 - bk].forEach(function (y) {
        s += poly([[x1, y], [x2, y - oy], [x2, y - oy + bk], [x1, y + bk]], RK.bag, RK.kenar);
        s += poly([[x1, y], [x2, y - oy], [x2, y - oy + 1.2], [x1, y + 1.2]], RK.bagUst);
      });
    });
    // ayaklar: ön dikme, delikler, taban
    ayaklar.forEach(function (ax) {
      s += poly([[ax + pw, T], [ax + pw + 1.8, T - 1.2], [ax + pw + 1.8, floor - 1.2], [ax + pw, floor]], RK.yan);
      s += rect(ax, T, pw, H, "url(#rk-gp" + id + ")", RK.kenar);
      for (var yy = T + 4; yy < floor - 5; yy += 5) { s += rect(ax + 0.8, yy, 1.1, 3, RK.delik, ' rx=".5"'); s += rect(ax + 2.6, yy, 1.1, 3, RK.delik, ' rx=".5"'); }
      s += rect(ax - 1, floor - 1.8, pw + 2, 2.4, "#1b1f24", ' rx=".5"');
    });

    // ölçüler
    var dimY = floor + fs * 1.4;
    gozler.forEach(function (g) { s += '<text x="' + r(g.x + g.L / 2) + '" y="' + r(dimY) + '" text-anchor="middle" font-size="' + r(fs) + '" font-weight="700" fill="#1b1b1b">' + g.L + "</text>"; });
    bosluklar.forEach(function (b) { if (b.n && b.kalan >= fs * 1.5) s += '<text x="' + r(b.x + b.kalan / 2) + '" y="' + r(dimY) + '" text-anchor="middle" font-size="' + r(fs * 0.75) + '" fill="#999">boş ' + cm(b.kalan) + "</text>"; });
    var dy2 = dimY + fs * 0.9;
    s += line(L0, dy2, L0 + Wd, dy2, "#999", r(fs / 14));
    s += '<text x="' + r(L0 + Wd / 2) + '" y="' + r(dy2 + fs * 1.05) + '" text-anchor="middle" font-size="' + r(fs * 0.8) + '" fill="#666">Duvar ' + cm(Wd) + " cm</text>";
    s += line(L0 - fs * 0.9, T, L0 - fs * 0.9, floor, "#e2701f", r(fs / 10));
    s += '<text x="' + r(L0 - fs * 1.25) + '" y="' + r(T + H / 2) + '" text-anchor="middle" font-size="' + r(fs * 0.85) + '" font-weight="700" fill="#e2701f" transform="rotate(-90 ' + r(L0 - fs * 1.25) + " " + r(T + H / 2) + ')">' + H + " cm</text>";
    if (gozler.length) s += '<text x="' + r(Math.max(x, L0 + Wd) + ox + fs * 0.4) + '" y="' + r(T - oy / 2 + fs * 0.3) + '" font-size="' + r(fs * 0.75) + '" fill="#e2701f" font-weight="700">' + D + " cm</text>";
    svg.setAttribute("viewBox", "0 0 " + r(L0 + W + ox + fs * 3.6) + " " + r(dy2 + fs * 1.6));
    svg.innerHTML = s;
  }

  function sec(i, f, arr, suf, val) {
    return '<select data-dw="' + i + '" data-f="' + f + '">' + arr.map(function (v) { return '<option value="' + v + '"' + (v === val ? " selected" : "") + ">" + v + suf + "</option>"; }).join("") + "</select>";
  }
  function sec2(i, f, nesne, val) {
    return '<select data-dw="' + i + '" data-f="' + f + '">' + Object.keys(nesne).map(function (k) { return '<option value="' + k + '"' + (k === val ? " selected" : "") + ">" + nesne[k].ad + "</option>"; }).join("") + "</select>";
  }
  function duvarKutulari() {
    var katlar = []; for (var k = 2; k <= 10; k++) katlar.push(k);
    $("rk-dw").innerHTML = S.duvarlar.map(function (d, i) {
      return '<div class="rk-dg"><h4>' + (i + 1) + '. Duvar</h4><div class="rk-g">' +
        '<label class="rk-f">Duvar genişliği (cm)<input type="number" inputmode="numeric" min="0" data-dw="' + i + '" data-f="w" value="' + d.w + '"></label>' +
        '<label class="rk-f">Derinlik' + sec(i, "d", AYAR.derinlikler, " cm", d.d) + "</label>" +
        '<label class="rk-f">Yükseklik' + sec(i, "h", AYAR.yukseklikler, " cm", d.h) + "</label>" +
        '<label class="rk-f">Kat sayısı' + sec(i, "k", katlar, " kat", d.k) + "</label>" +
        '<label class="rk-f">Renk' + sec2(i, "r", AYAR.renkler, d.r) + "</label>" +
        '<label class="rk-f">Tabla malzemesi' + sec2(i, "t", AYAR.raflar, d.t) + "</label>" +
        "</div>" + (window.AcarRafOrtak ? window.AcarRafOrtak.form("rk", i, d.engeller) : "") + "</div>";
    }).join("");
  }
  function sifirla() { S.duvarlar.forEach(function (d) { d.adet = null; }); }

  function guncelle() {
    S.duvarlar.forEach(function (d) { if (!d.adet || d.adet.length !== bolumler(d).length) d.adet = bolumYerlestir(d, S.m); });

    $("rk-m").innerHTML = MODLAR.map(function (m) {
      var t = toplam(liste(function (d) { return bolumYerlestir(d, m.id); }));
      return '<label class="rk-o' + (S.m === m.id ? " on" : "") + '"><input type="radio" name="rk-m" value="' + m.id + '"' + (S.m === m.id ? " checked" : "") + "><span class=\"ic\"><b>" + m.ad + "</b><span>" + m.ac + "</span><em>" + kd(t.ara) + "</em></span></label>";
    }).join("");

    var ws = $("rk-ws");
    ws.innerHTML = S.duvarlar.map(function (d, i) {
      var bl = bolumler(d), mn = 0, mt = 0;
      d.adet.forEach(function (a) { var m = duvarMalzeme(a, d); mn += m.n; mt += m.tutar; });
      var html = '<div class="rk-dv"><div class="rk-dh"><h4>' + (i + 1) + ". Duvar · " + cm(d.w) + " cm · " + d.d + " cm derinlik · " + d.h + " cm · " + d.k + " kat · " + AYAR.renkler[d.r].ad + " · " + AYAR.raflar[d.t].ad + "</h4><span>" + mn + " göz · <strong>" + kd(mt) + "</strong></span></div>" +
        '<div class="rk-cz"><svg data-svg="' + i + '" role="img" aria-label="' + (i + 1) + '. duvar hafif rack yerleşimi"></svg></div>';
      if (!bl.length) html += '<p class="rk-n rk-w">Bu duvarda raf kurulacak alan kalmadı.</p>';
      bl.forEach(function (b, bi) {
        var a = d.adet[bi], uz = b.son - b.bas, kul = kullanilan(a), kalan = uz - kul;
        if (bl.length > 1 || b.ad) html += '<div class="rk-pb">' + (b.ad || "Bölüm " + (bi + 1)) + " · " + cm(uz) + " cm</div>";
        html += '<div class="rk-u">' + T_.map(function (L) {
          return '<div><div><div class="w">' + L + ' cm göz</div><div class="c">' + a[L] + ' adet</div></div><div class="b"><button type="button" data-i="' + i + '" data-p="' + bi + '" data-l="' + L + '" data-d="-1">−</button><button type="button" data-i="' + i + '" data-p="' + bi + '" data-l="' + L + '" data-d="1">+</button></div></div>';
        }).join("") + "</div>" +
          '<p class="rk-n">' + (bl.length > 1 ? "Bölüm: <b>" + cm(uz) + " cm</b> · " : "") + "Kurulum genişliği: <b>" + cm(kul) + " cm</b> (ayak başı " + cm(AYAR.ayakPayi) + " cm pay dahil) · " +
          (kalan >= 0 ? "Boşluk: <b>" + cm(kalan) + " cm</b>" : '<span class="rk-w">' + (bl.length > 1 ? "Bölümü " : "Duvarı ") + cm(-kalan) + " cm aşıyor!</span>") + "</p>";
      });
      return html + "</div>";
    }).join("");
    S.duvarlar.forEach(function (d, i) { ciz(ws.querySelector('[data-svg="' + i + '"]'), d, i); });

    var b = toplam(liste());
    $("rk-s1").textContent = b.n; $("rk-s2").textContent = b.ayak; $("rk-s3").textContent = b.trav; $("rk-s4").textContent = b.raf;
    var rows = b.satir.map(function (x) {
      return "<tr><td>" + x.ad + (x.not ? "<br><small>" + x.not + "</small>" : "") + '</td><td class="r hs">' + x.adet + " × " + kd(x.fiyat) + '</td><td class="r">' + kd(x.adet * x.fiyat) + "<br><small>" + x.adet + " adet</small></td></tr>";
    }).join("");
    rows += '<tr><td><b>Toplam (KDV dahil)</b></td><td class="hs"></td><td class="r"><b>' + kd(b.ara) + "</b></td></tr>";
    if (!b.n) rows = '<tr><td colspan="3">Duvar genişliği en az ' + Math.min.apply(null, T_) + " cm olmalı.</td></tr>";
    $("rk-b").innerHTML = rows;
    $("rk-tt").textContent = kd(b.ara);
    if (U3) U3.guncelle();
  }

  function mesaj() {
    var b = toplam(liste());
    var satirlar = ["Merhaba, hafif rack hesaplama sayfasından yazıyorum."];
    S.duvarlar.forEach(function (d, i) {
      var say = {}; d.adet.forEach(function (a) { T_.forEach(function (L) { say[L] = (say[L] || 0) + a[L]; }); });
      var u = T_.filter(function (L) { return say[L]; }).map(function (L) { return say[L] + " adet " + L + " cm göz"; }).join(", ");
      satirlar.push((i + 1) + ". duvar (" + cm(d.w) + " cm, " + d.d + " cm derinlik, " + d.h + " cm yükseklik, " + d.k + " kat, " + AYAR.renkler[d.r].ad + ", " + AYAR.raflar[d.t].ad + "): " + (u || "-"));
      (d.engeller || []).forEach(function (e) { if (window.AcarRafOrtak) satirlar.push("   " + window.AcarRafOrtak.yazi(e)); });
    });
    b.satir.forEach(function (x) { satirlar.push("• " + x.ad + ": " + x.adet + " adet"); });
    satirlar.push("Toplam: " + kd(b.ara) + " (KDV dahil)");
    return satirlar.join("\n");
  }

  // olaylar
  $("rk-dn").addEventListener("change", function (e) {
    var n = +e.target.value;
    while (S.duvarlar.length < n) { var son = S.duvarlar[S.duvarlar.length - 1]; S.duvarlar.push({ w: 240, d: son.d, h: son.h, k: son.k, r: son.r, t: son.t, adet: null, engeller: [] }); }
    S.duvarlar.length = n;
    duvarKutulari(); guncelle();
  });
  function duvarDegisti(e) {
    var i = e.target.dataset.dw, f = e.target.dataset.f; if (i === undefined) return;
    var d = S.duvarlar[i];
    if (f === "w") {
      var v = parseFloat(String(e.target.value).replace(",", "."));
      d.w = isNaN(v) ? 0 : Math.min(3000, Math.max(0, v));
    } else {
      d[f] = (f === "r" || f === "t") ? e.target.value : +e.target.value;
      if (f === "h") { d.k = AYAR.varsayilanKat[d.h] || d.k; e.target.closest(".rk-g").querySelector('[data-f="k"]').value = d.k; }
    }
    d.adet = null; guncelle();
  }
  function engelOlay(e) {
    if (!window.AcarRafOrtak) return false;
    var s = window.AcarRafOrtak.olay(e, function (k) { return S.duvarlar[+k].engeller; }, function (k) { return S.duvarlar[+k].w; }, "kapi");
    if (!s) return false;
    sifirla(); if (s.yenidenCiz) duvarKutulari(); guncelle();
    return true;
  }
  $("rk-dw").addEventListener("click", engelOlay);
  $("rk-dw").addEventListener("input", function (e) { if (engelOlay(e)) return; if (e.target.dataset.f === "w") duvarDegisti(e); });
  $("rk-dw").addEventListener("change", function (e) { if (engelOlay(e)) return; if (e.target.dataset.f !== "w") duvarDegisti(e); });
  R.addEventListener("change", function (e) { if (e.target.name === "rk-m") { S.m = e.target.value; sifirla(); guncelle(); } });
  R.addEventListener("click", function (e) {
    var bt = e.target.closest("button[data-l]");
    if (!bt) return;
    var a = S.duvarlar[+bt.dataset.i].adet[+bt.dataset.p || 0], L = +bt.dataset.l;
    a[L] = Math.max(0, a[L] + (+bt.dataset.d)); guncelle();
  });
  $("rk-pdf").addEventListener("click", function () {
    if (!window.AcarRafTeklifTopla) { alert("PDF özelliği bu sayfada yüklenemedi."); return; }
    window.AcarRafTeklifTopla(R, "Hafif Rack", mesaj(), { duvar: ".rk-dv", toplam: "#rk-tt" });
  });
  $("rk-wa").addEventListener("click", function () { window.open("https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent(mesaj()), "_blank"); });

  // ---- 3D görünüm: seçilen duvar; çerçeve ayaklar, ön-arka traversler, tablalar, kapı ve engeller
  var U3 = window.AcarRafOrtak ? window.AcarRafOrtak.uc3($("rk-3d"), {
    on: "rk",
    secenekler: function () { return S.duvarlar.length > 1 ? S.duvarlar.map(function (d, i) { return (i + 1) + ". duvar"; }) : null; },
    kur: function (ctx, secim) {
      var d = S.duvarlar[secim] || S.duvarlar[0], W = d.w, H = d.h, D = d.d, p = AYAR.ayakPayi, beyaz = d.r === "beyaz", pw = 4.5, z0 = 3;
      var ayakM = ctx.mat(beyaz ? "#e9ecef" : "#2a4fb8", true), travM = ctx.mat(beyaz ? "#ffffff" : "#ff8a2a", true);
      var tablaM = ctx.mat(d.t === "sunta" ? "#efe6d6" : "#dfe3e7", d.t !== "sunta");
      var derin = (d.engeller || []).reduce(function (m, e) { return e.tip === "girinti" ? m : Math.max(m, +e.d || 0); }, 0);
      ctx.zemin(-20, W + 20, -10, Math.max(D, derin) + 120);
      var D3 = ctx.duvarGovdesi([0, 0], [1, 0], W, Math.max(260, H + 40), d.engeller, { uzat: false });
      bolumler(d).forEach(function (b, bi) {
        var a = d.adet[bi], zk = b.zk || 0, x = b.bas, sq = [];
        T_.forEach(function (L) { for (var i = 0; i < a[L]; i++) sq.push(L); });
        if (!sq.length) return;
        var za = z0 + zk, zb = z0 + zk + D, sinir = [x + p / 2], gz = [];
        x += p;
        sq.forEach(function (L) { gz.push({ x: x, L: L }); x += L + p; sinir.push(x - p / 2); });
        sinir.forEach(function (c) {
          var a0 = c - pw / 2;
          D3.kutu(a0, a0 + pw, za, za + pw, 0, H, ayakM);
          D3.kutu(a0, a0 + pw, zb - pw, zb, 0, H, ayakM);
          [6, H / 2, H - 6].forEach(function (h) { D3.kutu(a0 + 1, a0 + pw - 1, za, zb, h - 1.5, h + 1.5, ayakM); });
        });
        for (var q = 0; q < d.k; q++) {
          var h = 10 + (H - 14) * (d.k === 1 ? 0 : q / (d.k - 1));
          gz.forEach(function (g) {
            D3.kutu(g.x, g.x + g.L, zb - 4, zb, h - 5, h, travM);
            D3.kutu(g.x, g.x + g.L, za, za + 4, h - 5, h, travM);
            D3.kutu(g.x, g.x + g.L, za + 4, zb - 4, h - 1, h, tablaM);
          });
        }
      });
    }
  }) : null;

  duvarKutulari();
  guncelle();
})();


(function () {
  /* ======== FİYATLAR VE AYARLAR (buradan değiştirin) ======== */
  // Market rafı fiyatları KDV DAHİL girilir ve ekranda aynen gösterilir.
  var AYAR = {
    whatsapp: "905376605348",
    derinlikler: [40, 50],                 // ayak derinliği (cm)
    rafDerinligi: { 40: 30, 50: 40 },      // ayak derinliğine göre üst raf derinliği (taban raf = ayak derinliği)
    ayakYuksekligi: 210,
    genislikler: [97, 77, 67],             // ünite genişlikleri, büyükten küçüğe
    uniteFiyati: 4500,                     // 1 ünite (köşe ünitesi dahil): 1 ayak + 1 taban raf + 4 raf + 5 perde + 8 raf kolu (KDV dahil)
    sonAyakFiyati: 1500,                   // her raf dizisinin sonuna eklenen son ayak (KDV dahil)
    ekstraRafFiyati: 750,                  // ünite başına (köşe üniteleri dahil) eklenen ekstra raf (KDV dahil)
    enFazlaEkstraRaf: 2,
    ustRafSayisi: 4,                       // ünitedeki taban raf dışındaki raf sayısı
    perdeSayisi: 5,
    kolSayisi: 8,                          // ünite başına raf kolu
    ayakPayi: 1,                           // her ünite için eklenen ayak payı (cm)
    ayakCizimGenisligi: 3,                 // sadece çizimde ayağın görünen kalınlığı (cm)
    // Köşe rafı: iki duvarın uçtaki ayaklarına takılan, çaprazlamasına duran yamuk raflar
    kosePayi: 70,                          // köşe rafı konursa birleşen iki duvardan da düşülen uzunluk (cm)
    koseRafSayisi: 5,                      // köşe ünitesindeki raf sayısı (taban raf dahil)
    kapiGenisligi: 100,                    // varsayılan kapı genişliği (cm)
    // Orta reyon (çift yüzlü gondol): ters T ayaklar, raflar önlü arkalı takılır. Her yüzde 1 taban raf + 3 raf (3+1).
    // Toplam derinlik 80 cm: 30 cm raf, 40 cm taban · 100 cm: 40 cm raf, 50 cm taban. Ünite genişlikleri duvar rafıyla aynı.
    ortaStand: {
      uniteFiyati: 6000,                   // 1 ünite (iki yüz): 1 ters T ayak + 2 taban raf + 6 raf + orta perde (KDV dahil)
      sonAyakFiyati: 1500,                 // her orta reyonun sonuna eklenen son ayak (KDV dahil)
      ekstraRafFiyati: 750,                // ekstra raf (KDV dahil)
      enFazlaEkstraRaf: 2,                 // yüz başına
      rafSayisi: 3,                        // her yüzde taban raf dışındaki raf sayısı
      derinlikler: [80, 100],
      rafDerinligi: { 80: 30, 100: 40 },
      tabanDerinligi: { 80: 40, 100: 50 },
      yukseklik: 160
    },
    // Hırdavat reyonu: market rafının delikli panelli hali. 1 taban raf + 1 raf (1+1), ekstra raf eklenmez.
    // Raf / taban derinliği market rafıyla aynı (30/40 veya 40/50), yükseklik 210 cm. Duvarda ünite başı, ortada orta reyon ünitesi başı fiyat.
    hirdavat: {
      uniteFiyati: 4500,                   // duvar ünitesi (KDV dahil)
      ortaUniteFiyati: 6000,               // orta reyon (çift yüzlü) ünitesi (KDV dahil)
      rafYuksekligi: 55                    // taban üstündeki tek rafın yüksekliği (çizim)
    },
    // Gizli oda (kapı ünitesi): delikli panelden kapı; üstünde yalnızca 1 raf. Duvarda diğer ünitelerle birlikte dizilir.
    kapiUnitesi: {
      uniteFiyati: 4500,                   // KDV dahil
      rafYuksekligi: 180,                  // kapının üstündeki rafın yüksekliği (çizim)
      kapiYuksekligi: 176                  // delikli panel kapının yüksekliği (çizim)
    },
    ayriDuvarAraligi: 120,                 // "ayrı ayrı tek duvarlar" planında duvarlar arası boşluk (cm)
    // Yerleşim "Az boşluklu": en az boşluktan en fazla bu kadar (cm) fazla boşluk bırakan dizilimler içinden en ucuzu
    fiyatPayi: 15,
    renkler: {
      beyaz:    { ad: "Beyaz",    raf1: "#ffffff", raf2: "#dfe3e7", kenar: "#c9ced3", perde: "#eceef0", cizgi: "#d5d9dd", a1: "#cfd3d7", a2: "#ffffff", a3: "#c3c8cd", delik: "#5d656d", plan: "#ffffff" },
      siyah:    { ad: "Siyah",    raf1: "#46484c", raf2: "#2a2b2e", kenar: "#1b1c1e", perde: "#2f3033", cizgi: "#3d3f42", a1: "#1c1d1f", a2: "#4d4f53", a3: "#18191b", delik: "#a5abb1", plan: "#36383b" },
      antrasit: { ad: "Antrasit", raf1: "#7c838b", raf2: "#5a6067", kenar: "#4a5056", perde: "#5f656c", cizgi: "#6e747b", a1: "#464b51", a2: "#7f868e", a3: "#40454a", delik: "#d3d7db", plan: "#6a7077" }
    },
    etiketler: {
      kirmizi:  { ad: "Kırmızı",  renk: "#d62828" },
      turuncu:  { ad: "Turuncu",  renk: "#e2701f" },
      sari:     { ad: "Sarı",     renk: "#f2c200" },
      beyaz:    { ad: "Beyaz",    renk: "#ffffff" },
      antrasit: { ad: "Antrasit", renk: "#3d4247" },
      siyah:    { ad: "Siyah",    renk: "#1b1b1b" }
    }
  };
  /* ========================================================== */

  var R = document.getElementById("market-hesap");
  if (!R || R.dataset.ok) return;
  R.dataset.ok = "1";
  var P = "#market-hesap";
  var css = [
    P + "{--a:#e2701f;--ink:#1b1b1b;--mut:#666;--ln:#e3e3e3;--bg:#f6f6f6;max-width:960px;margin:0 auto;color:var(--ink);font-family:inherit;font-size:15px;line-height:1.45;text-align:left}",
    P + " *{box-sizing:border-box}",
    P + " svg text{font-family:Arial,Helvetica,sans-serif}",
    P + " .mk-k{background:#fff;border:1px solid var(--ln);border-radius:12px;padding:16px;margin:0 0 14px}",
    P + " h3{font-size:17px;font-weight:700;margin:0 0 12px;padding:0;color:var(--ink)}",
    P + " h4{font-size:15px;font-weight:700;margin:0;padding:0;color:var(--ink)}",
    P + " .mk-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}",
    P + " label.mk-f{display:block;font-size:13px;color:var(--mut);margin:0}",
    P + " label.mk-f input," + P + " label.mk-f select{display:block;width:100%;height:46px;margin:6px 0 0;padding:0 12px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1px solid #cfcfcf;border-radius:8px}",
    P + " .mk-dg{border:1px solid var(--ln);border-radius:10px;padding:12px;margin-top:12px;background:#fcfcfc}",
    P + " .mk-dg h4{margin:0 0 8px}",
    P + " .mk-s{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}",
    P + " .mk-o{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--ln);border-radius:10px;padding:12px;cursor:pointer;margin:0}",
    P + " .mk-o input{margin:3px 0 0;width:18px;height:18px;flex:0 0 auto;accent-color:var(--a)}",
    P + " .mk-o b{display:block;font-size:14px}",
    P + " .mk-o span{display:block;font-size:12.5px;color:var(--mut)}",
    P + " .mk-o span.ic{font-size:inherit;color:var(--ink)}",
    P + " .mk-o em{display:block;font-style:normal;font-weight:800;font-size:16px;margin-top:4px;color:var(--ink)}",
    P + " .mk-o.on{border-color:var(--a);background:#fff5ee}",
    P + " .mk-rk{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}",
    P + " .mk-rk label{display:flex;align-items:center;gap:6px;border:1px solid var(--ln);border-radius:999px;padding:6px 12px 6px 8px;cursor:pointer;font-size:14px;margin:0}",
    P + " .mk-rk label.on{border-color:var(--a);background:#fff5ee;font-weight:700}",
    P + " .mk-rk input{position:absolute;opacity:0;width:1px;height:1px}",
    P + " .mk-rk i{display:inline-block;width:20px;height:20px;border-radius:50%;border:1px solid #bbb}",
    P + " .mk-plan{background:var(--bg);border-radius:10px;padding:10px;margin-top:14px}",
    P + " .mk-plan svg{display:block;width:100%;height:auto;max-height:460px}",
    P + " .mk-dv{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:14px}",
    P + " .mk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:8px}",
    P + " .mk-dh span{font-size:14px;color:var(--mut)}",
    P + " .mk-dh strong{font-size:15px}",
    P + " .mk-cz{background:var(--bg);border-radius:8px;padding:8px}",
    P + " .mk-cz svg{display:block;width:100%;height:auto}",
    P + "{position:relative}",
    P + " .mk-cz svg{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}",
    P + " .mk-hit{cursor:pointer}",
    P + " .mk-hit:hover{fill-opacity:.12}",
    P + " .mk-hit.mk-tas{fill-opacity:.28;cursor:grabbing}",
    P + " .mk-hit.mk-hedef{fill-opacity:.18;stroke:#e2701f;stroke-width:2;stroke-dasharray:6 4}",
    P + " .mk-pop{position:absolute;z-index:20;background:#fff;border:1px solid #cfcfcf;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.16);padding:6px;min-width:230px}",
    P + " .mk-pop b{display:block;font-size:13px;padding:6px 8px;color:var(--mut)}",
    P + " .mk-pop button{display:block;width:100%;text-align:left;border:0;border-radius:8px;padding:8px 10px;min-height:38px;font-size:14px;background:none;cursor:pointer}",
    P + " .mk-pop button small{display:block;font-size:12px;font-weight:400;color:var(--mut)}",
    P + " .mk-pop button:hover," + P + " .mk-pop button.on{background:#fff5ee;color:var(--a);font-weight:700}",
    P + " .mk-n{font-size:13px;color:var(--mut);margin:8px 0 0}",
    P + " .mk-pb{font-size:13px;font-weight:700;margin:10px 0 0}",
    P + " .mk-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}",
    P + " .mk-st div{text-align:center;border:1px solid var(--ln);border-radius:10px;padding:8px 4px}",
    P + " .mk-st b{display:block;font-size:20px}",
    P + " .mk-st span{font-size:12px;color:var(--mut)}",
    P + " .mk-u{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}",
    P + " .mk-u>div{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--ln);border-radius:10px;padding:8px 10px}",
    P + " .mk-u .w{font-size:13px;color:var(--mut)}",
    P + " .mk-u .c{font-size:16px;font-weight:700}",
    P + " .mk-u .b{display:flex;gap:6px}",
    P + " button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #cfcfcf;background:#fff;color:var(--ink);padding:4px 10px;min-height:36px;min-width:36px;margin:0;text-transform:none}",
    P + " button:hover{border-color:var(--a)}",
    P + " .mk-w{color:#c0392b;font-weight:600}",
    P + " table{width:100%;border-collapse:collapse;font-size:14px;margin:0;border:0}",
    P + " th{text-align:left;font-size:12px;font-weight:600;color:var(--mut);padding:8px 6px;border:0;border-bottom:1px solid var(--ln);background:none}",
    P + " td{padding:9px 6px;border:0;border-bottom:1px solid var(--ln);vertical-align:top;background:none}",
    P + " .r{text-align:right;white-space:nowrap}",
    P + " td small{color:var(--mut)}",
    P + " .mk-t{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding:14px;border-radius:10px;background:#fff5ee}",
    P + " .mk-t .big{font-size:28px;font-weight:800;line-height:1.1}",
    P + " .mk-t .lb{font-size:13px;color:var(--mut)}",
    P + " .mk-wa{background:#25d366;border-color:#25d366;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .mk-pdf{background:#2f3338;border-color:#2f3338;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .mk-btn{display:flex;flex-wrap:wrap;gap:8px}",
    P + " .mk-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}",
    P + " .mk-hd h3{margin:0}",
    (window.AcarRafOrtak ? window.AcarRafOrtak.css(P, "mk") : ""),
    "@media (max-width:640px){" + P + " .mk-st{grid-template-columns:repeat(2,1fr)}" + P + " .mk-u{grid-template-columns:1fr}" + P + " .hs{display:none}}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var G = AYAR.genislikler;
  var DUZENLER = [
    { n: 1, ad: "Tek duvar" },
    { n: 2, ad: "L şeklinde (2 duvar)" },
    { n: 3, ad: "U şeklinde (3 duvar)" },
    { n: 4, ad: "Dört duvar (oda)" }
  ];
  var OS = AYAR.ortaStand, ORT = window.AcarRafOrtak;
  var MODLAR = [
    { id: "az", ad: "Önerilen dizilim", ac: "Önce 97 cm üniteler kullanılır, sonda 77 ve 67 cm ünitelerle tamamlanır." },
    { id: "dolu", ad: "Duvarı tam doldur", ac: "En az boşluk kalan dizilim." }
  ];
  var ekstraOpt = '<option value="0">Ekstra raf yok</option>';
  for (var e1 = 1; e1 <= AYAR.enFazlaEkstraRaf; e1++) ekstraOpt += '<option value="' + e1 + '">Her üniteye ' + e1 + " ekstra raf</option>";

  R.innerHTML =
    '<div class="mk-k"><h3>1. Oda, duvarlar ve kapı</h3>' +
    '<div class="mk-g"><label class="mk-f">Raflar kaç duvara kurulacak?<select id="mk-dz">' +
    DUZENLER.map(function (d) { return '<option value="' + d.n + '">' + d.ad + "</option>"; }).join("") + '<option value="a">Ayrı ayrı tek duvarlar (birden fazla)</option></select></label>' +
    '<label class="mk-f" id="mk-anl" style="display:none">Kaç ayrı duvar?<input type="number" inputmode="numeric" min="1" max="8" id="mk-an" value="2"></label></div>' +
    '<div id="mk-dw"></div>' +
    '<div class="mk-plan"><svg id="mk-plan" role="img" aria-label="Oda planı (üstten görünüm)"></svg></div>' +
    '<p class="mk-n">Üstten görünüm. Köşelerde iki duvardan da raf derinliği (köşe rafı varsa ' + AYAR.kosePayi + " cm) pay düşülür. Kapı genişliği de duvardan düşülür.</p></div>" +
    '<div class="mk-k"><h3>2. Renk ve raf seçenekleri</h3>' +
    '<div class="mk-g"><div><div class="mk-n" style="margin:0">Raf rengi</div><div class="mk-rk" id="mk-renk"></div></div>' +
    '<div><div class="mk-n" style="margin:0">Etiket (ön bant) rengi</div><div class="mk-rk" id="mk-etiket"></div></div></div>' +
    '<div class="mk-g" style="margin-top:12px"><label class="mk-f">Ekstra raf (' + tl(AYAR.ekstraRafFiyati) + " / raf, köşe üniteleri dahil)" + '<select id="mk-ek">' + ekstraOpt + "</select></label></div></div>" +
    '<div class="mk-k"><h3>3. Raf yerleşimi</h3>' +
    '<div class="mk-s" id="mk-m"></div>' +
    '<div id="mk-3d" style="margin-top:12px"></div>' +
    '<div id="mk-ws"></div>' +
    '<p class="mk-n">Şematik görünüm · Ölçüler cm · Ünite sayısını +/− ile değiştirebilirsiniz.</p></div>' +
    '<div class="mk-k"><div class="mk-hd"><h3>4. Fiyat</h3><span class="mk-n" style="margin:0">Fiyatlara KDV dahildir</span></div>' +
    '<div class="mk-st"><div><b id="mk-s1"></b><span>Ünite (köşe dahil)</span></div><div><b id="mk-s2"></b><span>Ayak (son ayak dahil)</span></div><div><b id="mk-s3"></b><span>Raf (taban dahil)</span></div><div><b id="mk-s4"></b><span>Köşe rafı ünitesi</span></div></div>' +
    '<table><thead><tr><th scope="col">Malzeme</th><th scope="col" class="r hs">Adet × Fiyat</th><th scope="col" class="r">Tutar</th></tr></thead><tbody id="mk-b"></tbody></table>' +
    '<div class="mk-t"><div><div class="lb">Toplam (KDV dahil)</div><div class="big" id="mk-tt"></div><div class="lb">Montaj ve nakliye dahil değildir.</div></div>' +
    '<div class="mk-btn"><button type="button" class="mk-pdf" id="mk-pdf">PDF olarak indir</button>' +
    '<button type="button" class="mk-wa" id="mk-wa">WhatsApp ile sipariş ver</button></div></div></div>';
  // yerleşim çizimi: sayfa kaydırılınca yanda küçük, taşınabilir bir pencerede de görünür
  if (window.AcarRafOrtak && window.AcarRafOrtak.mini) window.AcarRafOrtak.mini(R, "mk-ws");

  function $(id) { return document.getElementById(id); }
  function tl(n) { return n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }); }
  function cm(n) { return (Math.round(n * 10) / 10).toLocaleString("tr-TR"); }
  function bos() { var z = {}; G.forEach(function (g) { z[g] = 0; }); return z; }
  // ünite sırası: kayıtlı sıra (tür bilgisiyle) adetlere uydurulur; fazla olanlar sondan çıkar,
  // yeni üniteler aynı ölçüdeki son ünitenin yanına (yoksa 97 başa, diğerleri sona) market rafı olarak eklenir
  function sirala(l, a) {
    if (!l) { var z = []; G.forEach(function (g) { for (var q = 0; q < a[g]; q++) z.push({ g: g, h: false }); }); return z; }
    var say = {}, fazla = {}, y = [];
    G.forEach(function (g) { say[g] = 0; });
    l.forEach(function (u) { if (say[u.g] != null) say[u.g]++; });
    G.forEach(function (g) { fazla[g] = Math.max(0, say[g] - a[g]); });
    for (var k = l.length - 1; k >= 0; k--) { var u = l[k]; if (say[u.g] == null) continue; if (fazla[u.g]) { fazla[u.g]--; continue; } y.unshift({ g: u.g, h: !!u.h, kp: !!u.kp }); }
    G.forEach(function (g) {
      var var_ = y.filter(function (u) { return u.g === g; }).length;
      for (; var_ < a[g]; var_++) {
        var son = -1; y.forEach(function (u, j) { if (u.g === g) son = j; });
        y.splice(son >= 0 ? son + 1 : (g === G[0] ? 0 : y.length), 0, { g: g, h: false });
      }
    });
    return y;
  }
  function hSay(l) { return l.filter(function (u) { return u.h; }).length; }
  function kSay(l) { return l.filter(function (u) { return u.kp; }).length; }

  var S = {
    m: "az", duzen: 2, ekstra: 0, renk: "beyaz", etiket: "turuncu",
    kose: [false, false, false, false],
    kapi: { duvar: -1, x: 50, g: AYAR.kapiGenisligi },
    engeller: [],                               // kolon, girinti, diğer engeller: { duvar, tip, x, g, d, h }
    duvarlar: [{ w: 300, d: 40 }, { w: 200, d: 40 }, { w: 300, d: 40 }, { w: 200, d: 40 }],
    ayri: false,                                // true: birbirinden bağımsız tek duvarlar (köşe yok)
    sira: {},                                   // ünite sırası ve türü: "duvar|parça" -> [{ g, h: hırdavat mı }]
    orta: [],                                   // orta alan: orta reyon ve eşek askılık (ORT.ORTA)
    yer: null                                   // her duvar için parçaların ünite adetleri
  };

  // ---- köşeler: köşe k = k. duvarın sonu ile sonraki duvarın başı
  function onceki(i) { if (S.ayri) return -1; if (i > 0) return i - 1; return S.duzen === 4 ? 3 : -1; }
  function sonraki(i) { if (S.ayri) return -1; if (i < S.duzen - 1) return i + 1; return S.duzen === 4 ? 0 : -1; }
  function duvarHazirla() { while (S.duvarlar.length < S.duzen) S.duvarlar.push({ w: 300, d: 40 }); }
  function duzenAdi() { return S.ayri ? S.duzen + " ayrı tek duvar" : DUZENLER[S.duzen - 1].ad; }
  function geo() { return ORT.geometri(S.duvarlar.slice(0, S.duzen).map(function (d) { return d.w; }), S.ayri, AYAR.ayriDuvarAraligi); }
  // odanın iç sınırı (yeni orta alan öğesini ortalamak için)
  function odaSinir() {
    var g = geo(), xs = [], ys = [];
    g.A.concat(g.B).forEach(function (q) { xs.push(q[0]); ys.push(q[1]); });
    var b = { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: 0, y1: Math.max.apply(null, ys) };
    if (b.y1 - b.y0 < 200) b.y1 = b.y0 + 300;
    return b;
  }
  // orta reyon: ünite dizilimi (duvar rafıyla aynı yöntem) ve ayak konumları (uzunluk boyunca, cm)
  function ortaDizi(e, mod) {
    // mod verilmezse kullanıcının elle ayarladığı adetler (e.a) kullanılır; yoksa ölçüye göre otomatik dizilim
    var a = e.tip !== "orta" ? bos() : (!mod && e.a) ? e.a : yerlestir(e.l, mod || S.m), x = 0, ayak = [], pw = AYAR.ayakPayi;
    var u = sirala(e.sira, a), seq = u.map(function (q) { return q.g; });
    if (!mod) e.sira = u;
    if (seq.length) { ayak.push(0); seq.forEach(function (g) { x += g + pw; ayak.push(x); }); }
    return { a: a, u: u, seq: seq, ayak: ayak, n: seq.length, uzun: x, h: hSay(u) };
  }
  // orta alan öğelerini duvar raflarına, kapıya ve birbirine binmeyecek şekilde yerleştirir
  function ortaYerlestir() {
    if (!ORT || !S.orta.length) return [];
    return ORT.ortaYerlestir(S.orta, {
      GE: geo(), n: S.duzen, kapali: S.duzen === 4 && !S.ayri,
      derin: function (k) { return S.duvarlar[k].d; },
      engeller: function (k) { return duvarEngelleri(k); },
      kapi: S.kapi,
      kur: function (e) { e.kl = e.tip === "orta" ? kaplanan(ortaDizi(e).a) : 0; },
      enAz: function (e) { return e.tip === "orta" ? G[G.length - 1] + AYAR.ayakPayi : 60; }
    });
  }
  // kapı köşe payı alanına (komşu duvarın raflarının önüne) giremez; duvara sığmıyorsa uyarı döner
  var kapiYaziyor = false;
  function kapiDuzelt() {
    var i = S.kapi.duvar;
    if (i < 0 || i >= S.duzen) return [];
    var W = S.duvarlar[i].w, kb = basPay(i), ks = W - sonPay(i), u = [];
    if (S.kapi.g > ks - kb) u.push("Kapı " + (i + 1) + ". duvara köşe payları dışında sığmıyor; kapı genişliğini ya da duvar ölçüsünü kontrol edin.");
    else {
      var x = Math.round(Math.max(kb, Math.min(ks - S.kapi.g, S.kapi.x)));
      if (x !== S.kapi.x) { S.kapi.x = x; sifirla(); }
    }
    var el = $("mk-kx");
    if (el && !(kapiYaziyor && document.activeElement === el) && +el.value !== S.kapi.x) el.value = S.kapi.x;
    return u;
  }
  function OG() { return ORT ? ORT.ortaGecerli(S.orta) : []; }
  function koseVar(k) { return sonraki(k) >= 0; }
  function koseRafli(k) { return k >= 0 && koseVar(k) && S.kose[k]; }
  function basPay(i) { var j = onceki(i); return j < 0 ? 0 : koseRafli(j) ? AYAR.kosePayi : S.duvarlar[j].d; }
  function sonPay(i) { var j = sonraki(i); return j < 0 ? 0 : koseRafli(i) ? AYAR.kosePayi : S.duvarlar[j].d; }

  // ---- duvar parçaları: kapı, kolon ve engellerin iki yanında ayrı parçalar; girinti ayrı parça
  function duvarEngelleri(i) { return S.engeller.filter(function (e) { return e.duvar === i; }); }
  function parcalar(i) {
    var W = S.duvarlar[i].w, b = basPay(i), e = W - sonPay(i), liste = duvarEngelleri(i).slice();
    if (S.kapi.duvar === i) liste.push({ tip: "kapi", x: S.kapi.x, g: S.kapi.g });
    if (window.AcarRafOrtak) return window.AcarRafOrtak.bolumler(W, b, e, liste);
    return e - b > 0 ? [{ bas: b, son: e, zk: 0 }] : [];
  }

  function uniteSay(a) { return G.reduce(function (s, g) { return s + a[g]; }, 0); }
  function kaplanan(a) { return G.reduce(function (s, g) { return s + a[g] * (g + AYAR.ayakPayi); }, 0); }
  // bir raf dizisinin fiyatı: ünite fiyatı × adet + son ayak + ekstra raflar
  function uniteFiyati() { return AYAR.uniteFiyati + S.ekstra * AYAR.ekstraRafFiyati; }

  // ---- ÖNERİLEN DİZİLİM (97 öncelikli):
  // Önce 97 cm üniteler dizilir, son iki ünitelik alan 136 ile 196 cm arasında kalacak şekilde.
  // Son iki ünite: 97+77, 97+67, 77+77, 77+67, 67+67 (sığan en büyüğü).
  // Son iki ünitelik alan 136 cm altında kalıyorsa son üç ünite 77 ve 67 cm ile en az boşlukla tamamlanır.
  function oncelikli(L) {
    var p = AYAR.ayakPayi, B = G[0], a = bos();                       // G = [97, 77, 67]
    var w = function (g) { return g + p; };
    var tumKombi = function (adet, olculer) {                          // adet kadar üniteden oluşan tüm kombinasyonlar
      var sonuc = [];
      (function gez(kalan, bas, secilen) {
        if (!kalan) { sonuc.push(secilen.slice()); return; }
        for (var i = bas; i < olculer.length; i++) { secilen.push(olculer[i]); gez(kalan - 1, i, secilen); secilen.pop(); }
      })(adet, 0, []);
      return sonuc;
    };
    var top = function (k) { return k.reduce(function (s, g) { return s + w(g); }, 0); };
    var enIyi = function (adaylar, alan) {                             // sığanlar içinde en az boşluk; eşitse daha az ünite
      var best = null;
      adaylar.forEach(function (k) {
        var t = top(k); if (t > alan) return;
        if (!best || t > top(best) || (t === top(best) && k.length < best.length)) best = k;
      });
      return best;
    };
    var son2 = 2 * w(G[2]);                                            // 136 cm
    if (L < son2) {                                                    // kısa duvar: tek veya iki ünite
      var k0 = enIyi(tumKombi(1, G).concat(tumKombi(2, G)), L);
      if (k0) k0.forEach(function (g) { a[g]++; });
      return a;
    }
    var n97 = Math.floor((L - son2) / w(B)), R = L - n97 * w(B);      // R: son iki ünitelik alan (136 ≤ R < 234)
    var kuyruk;
    if (R < 2 * w(B)) kuyruk = enIyi(tumKombi(2, G).filter(function (k) { return !(k[0] === B && k[1] === B); }), R);
    else {
      // bir 97 daha konursa son iki ünitelik alan 136 cm altında kalır, son üç ünite 77 ve 67 cm ile tamamlanır
      kuyruk = enIyi(tumKombi(3, G.slice(1)).concat([[B, B]]), R);
    }
    a[B] += n97;
    (kuyruk || []).forEach(function (g) { a[g]++; });
    return a;
  }

  // ---- "Duvarı tam doldur": her ünite sayısı için sığan en geniş toplamı bulur (DP)
  var onbellek = {};
  function yerlestir(L, mod) {
    L = Math.floor(L);
    var anahtar = L + "|" + mod;
    if (onbellek[anahtar]) return Object.assign({}, onbellek[anahtar]);
    if (mod === "az") { onbellek[anahtar] = oncelikli(L); return Object.assign({}, onbellek[anahtar]); }
    var p = AYAR.ayakPayi, enKucuk = Math.min.apply(null, G), maxN = Math.floor(L / (enKucuk + p));
    var sonuc = bos();
    if (maxN >= 1) {
      var ulas = [new Int8Array(L + 1).fill(-1)]; ulas[0][0] = 99;
      var adaylar = [];
      for (var n = 1; n <= maxN; n++) {
        var onc = ulas[n - 1], cur = new Int8Array(L + 1).fill(-1);
        for (var s = enKucuk; s <= L; s++) for (var gi = 0; gi < G.length; gi++) { if (s - G[gi] >= 0 && onc[s - G[gi]] !== -1) { cur[s] = gi; break; } }
        ulas.push(cur);
        for (var t = L - n * p; t >= 0; t--) if (cur[t] !== -1) { adaylar.push({ n: n, s: t, bos: L - t - n * p, f: n }); break; }
      }
      if (adaylar.length) {
        var enAz = Math.min.apply(null, adaylar.map(function (c) { return c.bos; }));
        var limit = mod === "az" ? enAz + AYAR.fiyatPayi : Infinity, best = null;
        adaylar.forEach(function (c) {
          if (c.bos > limit) return;
          var key = mod === "dolu" ? [c.bos, c.f] : [c.f, c.bos];
          if (!best || key[0] < best.key[0] || (key[0] === best.key[0] && key[1] < best.key[1])) best = { key: key, c: c };
        });
        sonuc = ayir(best.c.n, best.c.s, ulas);
      }
    }
    onbellek[anahtar] = sonuc;
    return Object.assign({}, sonuc);
  }
  function ayir(n, s, ulas) {
    var a = bos(), i, j, k;
    for (i = 0; i < G.length; i++) if (G[i] * n === s) { a[G[i]] = n; return a; }
    for (i = 0; i < G.length; i++) for (j = i + 1; j < G.length; j++) for (k = n - 1; k >= 1; k--) if (G[i] * k + G[j] * (n - k) === s) { a[G[i]] = k; a[G[j]] = n - k; return a; }
    for (var m = n, t = s; m > 0; m--) { var g = G[ulas[m][t]]; a[g]++; t -= g; }
    return a;
  }

  // bir duvarın tüm parçaları için yerleşim (mod) — kayıtlı adetler varsa onlar kullanılır
  function duvarYerlesimi(i, mod, kayitli) {
    return parcalar(i).map(function (p, pi) {
      var a = kayitli && kayitli[i] && kayitli[i][pi] ? kayitli[i][pi] : yerlestir(p.son - p.bas, mod);
      var u = sirala(S.sira[i + "|" + pi], a);
      if (kayitli) S.sira[i + "|" + pi] = u;   // yalnızca geçerli yerleşimde sıra kaydedilir
      return { bas: p.bas, son: p.son, zk: p.zk || 0, ad: p.ad, a: a, u: u };
    });
  }
  function tumYerlesim(mod, kayitli) { var y = []; for (var i = 0; i < S.duzen; i++) y.push(duvarYerlesimi(i, mod, kayitli)); return y; }

  // parça içindeki ünite ve ayak konumları; köşe rafına bitişik uca yaslanır
  function diziKonum(i, p) {
    var seq = p.u || sirala(null, p.a);
    var W = S.duvarlar[i].w, pw = AYAR.ayakPayi, uzun = kaplanan(p.a);
    var sonaYasla = koseRafli(i) && Math.abs(p.son - (W - sonPay(i))) < 0.01 && !(koseRafli(onceki(i)) && Math.abs(p.bas - basPay(i)) < 0.01);
    var x = sonaYasla ? p.son - uzun : p.bas, uniteler = [], ayaklar = [];
    if (seq.length) {
      ayaklar.push(x);
      seq.forEach(function (su, k) { uniteler.push({ x: x + pw / 2, g: su.g, h: su.h, kp: su.kp, k: k }); x += su.g + pw; ayaklar.push(x); });
    }
    return { uniteler: uniteler, ayaklar: ayaklar, son: x };
  }
  // köşe rafının takılacağı ayak, raf dizisi o köşeye kadar ulaşmıyorsa eklenir
  function koseEkAyaklari(i, y) {
    var W = S.duvarlar[i].w, pw = AYAR.ayakPayi, ek = [];
    if (koseRafli(onceki(i))) {
      var b = basPay(i), p0 = y.filter(function (p) { return Math.abs(p.bas - b) < 0.01; })[0];
      var k0 = p0 ? diziKonum(i, p0) : null;
      if (!k0 || !k0.ayaklar.length) ek.push(b);
    }
    if (koseRafli(i)) {
      var e = W - sonPay(i), p1 = y.filter(function (p) { return Math.abs(p.son - e) < 0.01; })[0];
      var k1 = p1 ? diziKonum(i, p1) : null;
      if (!k1 || !k1.ayaklar.length) ek.push(e);
    }
    return ek;
  }

  function duvarOzet(i, y) {
    var o = { n: 0 };
    y.forEach(function (p) { o.n += uniteSay(p.a); });
    o.tutar = o.n * uniteFiyati();
    return o;
  }

  // Bağlı raf dizileri: duvar parçaları ve köşe üniteleri birbirine bağlanır.
  // Her bağlı dizinin sonunda 1 son ayak olur -> ayak sayısı = ünite sayısı + dizi sayısı.
  function diziSayisi(yer) {
    var dugum = 0, kenar = 0;
    yer.forEach(function (y) { y.forEach(function (p) { if (uniteSay(p.a)) dugum++; }); });
    for (var k = 0; k < S.duzen; k++) {
      if (!koseRafli(k)) continue;
      dugum++;
      var e = S.duvarlar[k].w - sonPay(k), j = sonraki(k), b = basPay(j);
      // köşe ünitesi, köşeye kadar uzanan (kapıyla kesilmeyen) duvar parçasına bağlanır
      yer[k].forEach(function (p) { if (uniteSay(p.a) && Math.abs(p.son - e) < 0.01) kenar++; });
      yer[j].forEach(function (p) { if (uniteSay(p.a) && Math.abs(p.bas - b) < 0.01) kenar++; });
    }
    return Math.max(1, dugum - kenar);   // her bağlı dizinin sonunda 1 son ayak
  }

  function toplam(yer, mod) {
    var tot = { n: 0, kose: 0, dagilim: {}, h: 0, hdag: {} };
    tot.kp = 0; tot.kdag = {};
    yer.forEach(function (y) { y.forEach(function (p) { (p.u || []).forEach(function (u) {
      if (u.h) { tot.h++; tot.hdag[u.g] = (tot.hdag[u.g] || 0) + 1; }
      if (u.kp) { tot.kp++; tot.kdag[u.g] = (tot.kdag[u.g] || 0) + 1; }
    }); }); });
    yer.forEach(function (y) { y.forEach(function (p) { G.forEach(function (g) { if (p.a[g]) { tot.n += p.a[g]; tot.dagilim[g] = (tot.dagilim[g] || 0) + p.a[g]; } }); }); });
    for (var k = 0; k < S.duzen; k++) if (koseRafli(k)) tot.kose++;
    tot.unite = tot.n + tot.kose;
    var mU = tot.unite - tot.h - tot.kp;   // market rafı üniteleri (köşe dahil)
    tot.sonAyak = tot.unite ? diziSayisi(yer) : 0;
    tot.ayak = tot.unite + tot.sonAyak;
    tot.raf = mU * (1 + AYAR.ustRafSayisi + S.ekstra) + tot.h * 2 + tot.kp;
    tot.ekstraRaf = mU * S.ekstra;
    var mAd = function (g) { return tot.dagilim[g] - (tot.hdag[g] || 0) - (tot.kdag[g] || 0); };
    var dag = G.filter(function (g) { return mAd(g); }).map(function (g) { return mAd(g) + " × " + g + " cm"; });
    if (tot.kose) dag.push(tot.kose + " köşe ünitesi");
    var kalem = [];
    if (mU) kalem.push({ ad: "Market rafı ünitesi", not: dag.join(", ") + "<br>Her ünitede: 1 ayak, 1 taban raf, " + AYAR.ustRafSayisi + " raf, " + AYAR.perdeSayisi + " perde, " + AYAR.kolSayisi + " raf kolu", adet: mU, fiyat: AYAR.uniteFiyati });
    if (tot.h) kalem.push({ ad: "Hırdavat reyonu ünitesi", not: G.filter(function (g) { return tot.hdag[g]; }).map(function (g) { return tot.hdag[g] + " × " + g + " cm"; }).join(", ") + "<br>Her ünitede: 1 ayak, delikli panel, 1 taban raf + 1 raf (ekstra raf eklenmez)", adet: tot.h, fiyat: AYAR.hirdavat.uniteFiyati });
    if (tot.kp) kalem.push({ ad: "Gizli oda (kapı ünitesi)", not: G.filter(function (g) { return tot.kdag[g]; }).map(function (g) { return tot.kdag[g] + " × " + g + " cm"; }).join(", ") + "<br>Delikli panelden kapı, üstünde 1 raf; yan ünitelerle birlikte kurulur", adet: tot.kp, fiyat: AYAR.kapiUnitesi.uniteFiyati });
    if (tot.sonAyak) kalem.push({ ad: "Son ayak", not: "Raf dizisinin sonuna takılan ayak", adet: tot.sonAyak, fiyat: AYAR.sonAyakFiyati });
    if (tot.ekstraRaf) kalem.push({ ad: "Ekstra raf", not: "Her market rafı ünitesine " + S.ekstra + " adet (köşe üniteleri dahil" + (tot.h || tot.kp ? ", hırdavat reyonu ve kapı üniteleri hariç" : "") + ")", adet: tot.ekstraRaf, fiyat: AYAR.ekstraRafFiyati });
    // orta reyonlar
    var os = { n: 0, h: 0, dizi: 0, ek: 0, dag: {}, hdag: {}, der: {} };
    OG().forEach(function (e) {
      if (e.tip !== "orta") return;
      var od = ortaDizi(e, mod);
      if (!od.n) return;
      os.n += od.n; os.h += od.h; os.dizi++; os.ek += (od.n - od.h) * 2 * (+e.ek || 0); os.der[e.d] = (os.der[e.d] || 0) + od.n;
      od.u.forEach(function (u) { var t = u.h ? os.hdag : os.dag; t[u.g] = (t[u.g] || 0) + 1; });
    });
    tot.orta = os;
    if (os.n) {
      var dagY = function (t) { return G.filter(function (g) { return t[g]; }).map(function (g) { return t[g] + " × " + g + " cm"; }).join(", "); };
      var oder = Object.keys(os.der).map(function (d) { return d + " cm derinlik (" + OS.rafDerinligi[d] + " cm raf, " + OS.tabanDerinligi[d] + " cm taban)"; }).join(", ");
      if (os.n - os.h) kalem.push({ ad: "Orta reyon ünitesi (çift yüzlü)", not: dagY(os.dag) + " · " + oder + "<br>Her ünitede: 1 ters T ayak, her yüzde 1 taban raf + " + OS.rafSayisi + " raf", adet: os.n - os.h, fiyat: OS.uniteFiyati });
      if (os.h) kalem.push({ ad: "Hırdavat orta reyon ünitesi (çift yüzlü)", not: dagY(os.hdag) + "<br>Her ünitede: 1 ters T ayak, iki yüzde delikli panel, her yüzde 1 taban raf + 1 raf (ekstra raf eklenmez)", adet: os.h, fiyat: AYAR.hirdavat.ortaUniteFiyati });
      kalem.push({ ad: "Orta reyon son ayak", not: "Her orta reyonun sonuna takılan ayak", adet: os.dizi, fiyat: OS.sonAyakFiyati });
      if (os.ek) kalem.push({ ad: "Orta reyon ekstra raf", not: "İki yüze eşit dağıtılır (hırdavat ünitelerine eklenmez)", adet: os.ek, fiyat: OS.ekstraRafFiyati });
    }
    tot.satir = kalem;
    tot.ara = kalem.reduce(function (s, x) { return s + x.adet * x.fiyat; }, 0);
    return tot;
  }

  // ---- çizim yardımcıları
  function r1(n) { return Math.round(n * 10) / 10; }
  function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(Math.max(0, w)) + '" height="' + r1(Math.max(0, h)) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function line(x1, y1, x2, y2, c, w, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + c + '" stroke-width="' + w + '"' + (extra || "") + "/>"; }
  function yazi(x, y, t, fs, renk, ek) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + r1(fs) + '" fill="' + (renk || "#1b1b1b") + '"' + (ek || "") + ">" + t + "</text>"; }
  function RK() { return AYAR.renkler[S.renk]; }
  function ET() { return AYAR.etiketler[S.etiket].renk; }
  function etKenar() { return S.etiket === "beyaz" ? ' stroke="#b9bfc5" stroke-width=".6"' : ""; }

  // ---- ODA PLANI (üstten): duvarlar saat yönünde, raflar odanın içine doğru
  function planCiz(yer) {
    var n = S.duzen, GE = geo(), yon = GE.D, rk = RK(), et = ET();
    var pts = GE.A.concat([GE.B[n - 1]]), uclar = GE.A.concat(GE.B);
    var xs = uclar.map(function (q) { return q[0]; }), ys = uclar.map(function (q) { return q[1]; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs), minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    if (n <= 2 || S.ayri) maxY = Math.max(maxY, 80);
    if (ORT && OG().length) { var sn = ORT.ortaSinir(OG(), { minX: minX, maxX: maxX, minY: minY, maxY: maxY }); minX = sn.minX; maxX = sn.maxX; minY = sn.minY; maxY = sn.maxY + 10; }
    if (n === 1 && S.kapi.duvar === 0) maxY = Math.max(maxY, S.kapi.g + 20);
    var gMax = S.engeller.reduce(function (m, e) { return e.tip === "girinti" && e.duvar < n ? Math.max(m, e.d) : m; }, 0);
    var span = Math.max(maxX - minX, maxY - minY, 200), fs = span / 26, kal = 6, pad = fs * 3.2 + gMax;
    var s = '<defs><pattern id="mk-tar" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#f1f1f1"/><line x1="0" y1="0" x2="0" y2="8" stroke="#c9c9c9" stroke-width="3"/></pattern></defs>';
    if (n === 4 && !S.ayri) s += poly(pts.slice(0, 4), "#fbfaf7");
    var ust = "";
    for (var k = 0; k < n; k++) {
      var dv = S.duvarlar[k], d = yon[k], nr = [-d[1], d[0]], A = GE.A[k], B = GE.B[k];
      var bp = basPay(k), sp = sonPay(k), y = yer[k];
      // duvar boyunca t0..t1, duvardan içeri z0..derin aralığındaki dikdörtgen
      var blok = (function (A, d, nr) {
        return function (t0, t1, derin, dolgu, ek, z0) {
          z0 = z0 || 0;
          var p1 = [A[0] + d[0] * t0 + nr[0] * z0, A[1] + d[1] * t0 + nr[1] * z0], p2 = [A[0] + d[0] * t1 + nr[0] * z0, A[1] + d[1] * t1 + nr[1] * z0];
          return poly([p1, p2, [p2[0] + nr[0] * (derin - z0), p2[1] + nr[1] * (derin - z0)], [p1[0] + nr[0] * (derin - z0), p1[1] + nr[1] * (derin - z0)]], dolgu, ek);
        };
      })(A, d, nr);
      var ayakBlok = (function (blok, dv) { return function (ax, zk) { zk = zk || 0; var c = AYAR.ayakCizimGenisligi, x0 = Math.max(0, Math.min(dv.w - c, ax + AYAR.ayakPayi / 2 - c / 2)); return blok(x0, x0 + c, dv.d + zk, "#5b6168", "", zk); }; })(blok, dv);
      // kolon, girinti ve diğer engeller
      if (window.AcarRafOrtak) window.AcarRafOrtak.kirp(duvarEngelleri(k), dv.w).forEach(function (e) {
        if (e.tip === "kapi") return;        // kapılar aşağıda çizilir
        if (e.tip === "girinti") {
          var zm = n === 4 ? "#fbfaf7" : "#f6f6f6";
          s += blok(e.x, e.x + e.g, 0.5, zm, "", -kal - 0.5) + blok(e.x, e.x + e.g, 0, zm, "", -e.d);
          s += blok(e.x - kal, e.x + e.g + kal, -e.d, "#4a4f55", "", -e.d - kal) + blok(e.x - kal, e.x, 0, "#4a4f55", "", -e.d) + blok(e.x + e.g, e.x + e.g + kal, 0, "#4a4f55", "", -e.d);
        } else s += blok(e.x, e.x + e.g, e.d, e.tip === "kolon" ? "#8d9399" : "#b9c6cc", ' stroke="#5b6167" stroke-width="1"');
      });
      s += poly([[A[0], A[1]], [B[0], B[1]], [B[0] - nr[0] * kal, B[1] - nr[1] * kal], [A[0] - nr[0] * kal, A[1] - nr[1] * kal]], "#4a4f55");
      if (bp && !koseRafli(onceki(k))) s += blok(0, bp, dv.d, "url(#mk-tar)");
      if (sp && !koseRafli(k) && sonraki(k) > k) s += blok(dv.w - sp, dv.w, dv.d, "url(#mk-tar)");
      y.forEach(function (p) {
        var kz = diziKonum(k, p), zk = p.zk || 0;
        kz.uniteler.forEach(function (u) {
          s += blok(u.x, u.x + u.g, dv.d + zk, rk.plan, ' stroke="#8f979f" stroke-width="1"', zk);
          s += blok(u.x, u.x + u.g, dv.d + zk, et, etKenar(), dv.d - 3 + zk);
        });
        kz.ayaklar.forEach(function (ax) { s += ayakBlok(ax, zk); });
      });
      koseEkAyaklari(k, y).forEach(function (ax) { s += ayakBlok(ax); });
      // kapılar: duvarda boşluk, kanat ve açılma yayı (ana kapı + listeden eklenen ek kapılar)
      var kapiL = duvarEngelleri(k).filter(function (e) { return e.tip === "kapi"; }).map(function (e) { return { x: e.x, g: e.g }; });
      if (S.kapi.duvar === k) kapiL.unshift({ x: S.kapi.x, g: S.kapi.g });
      kapiL.forEach(function (kp) {
        var x0 = Math.max(0, Math.min(dv.w, kp.x)), g = Math.min(kp.g, dv.w - x0);
        if (g <= 0) return;
        var k0 = [A[0] + d[0] * x0, A[1] + d[1] * x0], k1 = [A[0] + d[0] * (x0 + g), A[1] + d[1] * (x0 + g)];
        s += poly([k0, k1, [k1[0] - nr[0] * (kal + 1), k1[1] - nr[1] * (kal + 1)], [k0[0] - nr[0] * (kal + 1), k0[1] - nr[1] * (kal + 1)]], "#f6f6f6");
        var uc = [k0[0] + nr[0] * g, k0[1] + nr[1] * g];
        ust += line(k0[0], k0[1], uc[0], uc[1], "#2b6cb0", 2.2);
        var sw = (d[0] * nr[1] - d[1] * nr[0]) > 0 ? 1 : 0;
        ust += '<path d="M' + r1(uc[0]) + " " + r1(uc[1]) + " A " + r1(g) + " " + r1(g) + " 0 0 " + (1 - sw) + " " + r1(k1[0]) + " " + r1(k1[1]) + '" fill="none" stroke="#2b6cb0" stroke-width="1.2" stroke-dasharray="5 4"/>';
        var km = [(k0[0] + k1[0]) / 2 + nr[0] * g * 0.35, (k0[1] + k1[1]) / 2 + nr[1] * g * 0.35];
        ust += yazi(km[0], km[1], "Kapı " + cm(g), fs * 0.75, "#2b6cb0", ' text-anchor="middle" font-weight="700"');
      });
      var gd = duvarEngelleri(k).reduce(function (m, e) { return e.tip === "girinti" ? Math.max(m, e.d + kal) : m; }, 0);
      var mx = (A[0] + B[0]) / 2 - nr[0] * (kal + gd + fs * 1.1), my = (A[1] + B[1]) / 2 - nr[1] * (kal + gd + fs * 1.1);
      var dondur = d[0] === 0 ? ' transform="rotate(' + (d[1] > 0 ? 90 : -90) + " " + r1(mx) + " " + r1(my) + ')"' : "";
      s += yazi(mx, my + fs * 0.35, (k + 1) + ". duvar · " + cm(dv.w) + " cm", fs, "#1b1b1b", ' text-anchor="middle" font-weight="700"' + dondur);
    }
    for (var c = 0; c < n; c++) {
      if (!koseRafli(c)) continue;
      var j2 = sonraki(c), C = c === n - 1 ? GE.A[0] : GE.B[c], d1 = yon[c], d2 = yon[j2], n1 = [-d1[1], d1[0]], n2 = [-d2[1], d2[0]];
      var kp = AYAR.kosePayi, D1 = S.duvarlar[c].d, D2 = S.duvarlar[j2].d;
      var P1 = [C[0] - d1[0] * kp, C[1] - d1[1] * kp], Q1 = [C[0] + d2[0] * kp, C[1] + d2[1] * kp];
      var F1 = [P1[0] + n1[0] * D1, P1[1] + n1[1] * D1], F2 = [Q1[0] + n2[0] * D2, Q1[1] + n2[1] * D2];
      s += poly([C, P1, Q1], "#e3e5e8");
      s += poly([P1, F1, F2, Q1], rk.plan, ' stroke="#8f979f" stroke-width="1"');
      s += line(F1[0], F1[1], F2[0], F2[1], et, 3.5);
    }
    if (ORT && OG().length) s += ORT.ortaPlan(OG(), { fs: fs, renk: rk.plan, etiket: et, bolmeler: function (e) { return ortaDizi(e).ayak; } });
    s += ust;
    var uyari = [];
    S.orta.forEach(function (e, j) {
      if (e.tip !== "orta") return;
      var od = ortaDizi(e);
      if (!od.n) uyari.push((j + 1) + ". orta alan öğesi (orta reyon) için uzunluk yetersiz; en az " + (G[G.length - 1] + AYAR.ayakPayi) + " cm olmalı.");
    });
    if (n === 4 && !S.ayri && (Math.abs(S.duvarlar[0].w - S.duvarlar[2].w) > 1 || Math.abs(S.duvarlar[1].w - S.duvarlar[3].w) > 1)) uyari.push("Karşılıklı duvarlar eşit değil; plan yaklaşık çizilmiştir.");
    if (S.kapi.duvar >= 0 && S.kapi.duvar < n) {
      var kd = S.duvarlar[S.kapi.duvar], kb = basPay(S.kapi.duvar), ks = kd.w - sonPay(S.kapi.duvar);
      if (S.kapi.x + S.kapi.g > kd.w) uyari.push("Kapı duvarın dışına taşıyor; kapı konumunu ve genişliğini kontrol edin.");
      else if (S.kapi.x < kb || S.kapi.x + S.kapi.g > ks) uyari.push("Kapı köşe payı alanına giriyor.");
    }
    S.engeller.forEach(function (e, j) {
      if (e.duvar < n && e.x + e.g > S.duvarlar[e.duvar].w) uyari.push((j + 1) + ". engel duvarın dışına taşıyor; konumunu ve genişliğini kontrol edin.");
    });
    var svg = $("mk-plan");
    svg.setAttribute("viewBox", [r1(minX - pad), r1(minY - pad), r1(maxX - minX + 2 * pad), r1(maxY - minY + 2 * pad)].join(" "));
    svg.innerHTML = s;
    return uyari;
  }

  // ---- DUVAR ÇİZİMİ (önden, derinlikli): ayaklar arkada, raflar öne doğru
  // hırdavat reyonu delikli paneli (z düzleminde) ve kancalar
  function delikDesen(id, rk) {
    return '<pattern id="mk-dl' + id + '" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".55" fill="' + rk.delik + '" fill-opacity=".75"/></pattern>';
  }
  function hirdavatPanel(pr, x0, x1, h0, h1, z, id, rk, yon) {
    var s = poly([pr(x0, h0, z), pr(x1, h0, z), pr(x1, h1, z), pr(x0, h1, z)], rk.perde, ' stroke="' + rk.cizgi + '" stroke-width=".6"');
    s += poly([pr(x0 + 2, h0 + 2, z), pr(x1 - 2, h0 + 2, z), pr(x1 - 2, h1 - 2, z), pr(x0 + 2, h1 - 2, z)], "url(#mk-dl" + id + ")");
    for (var q = 1; q < 4; q++) { var hh = h0 + (h1 - h0) * q / 4, a = pr(x0, hh, z), b = pr(x1, hh, z); s += line(a[0], a[1], b[0], b[1], rk.cizgi, 0.8); }
    for (var h = h0 + 30; h < h1 - 12; h += 34) [0.25, 0.5, 0.75].forEach(function (f) {
      var x = x0 + (x1 - x0) * f, p0 = pr(x, h, z), p1 = pr(x, h - 1, z + 14 * (yon || 1)), p2 = pr(x, h + 3, z + 14 * (yon || 1));
      s += line(p0[0], p0[1], p1[0], p1[1], "#8f969d", 1.1) + line(p1[0], p1[1], p2[0], p2[1], "#8f969d", 1.1);
    });
    return s;
  }
  // gizli oda kapısı: altta delikli panel kapı (çerçeveli, menteşeli), üstte düz perde
  function kapiPanel(pr, x0, x1, H, id, rk) {
    var KU = AYAR.kapiUnitesi, kh = KU.kapiYuksekligi, s = "";
    s += poly([pr(x0, kh, 0), pr(x1, kh, 0), pr(x1, H - 8, 0), pr(x0, H - 8, 0)], rk.perde, ' stroke="' + rk.cizgi + '" stroke-width=".6"');
    s += poly([pr(x0 + 1, 1, 0), pr(x1 - 1, 1, 0), pr(x1 - 1, kh, 0), pr(x0 + 1, kh, 0)], rk.perde, ' stroke="' + rk.kenar + '" stroke-width="1.6"');
    s += poly([pr(x0 + 4, 4, 0), pr(x1 - 4, 4, 0), pr(x1 - 4, kh - 3, 0), pr(x0 + 4, kh - 3, 0)], "url(#mk-dl" + id + ")");
    for (var q = 1; q < 4; q++) { var hh = kh * q / 4, a = pr(x0 + 1, hh, 0), b = pr(x1 - 1, hh, 0); s += line(a[0], a[1], b[0], b[1], rk.cizgi, 0.6); }
    [30, kh - 30].forEach(function (hh) { var m = pr(x0 + 1.5, hh, 0); s += rect(m[0] - 1, m[1] - 4, 2.4, 8, rk.kenar); });   // menteşeler
    var k1 = pr(x1 - 6, 95, 0); s += rect(k1[0] - 1, k1[1] - 5, 2.4, 10, "#7a8188", ' rx="1"');   // kilit / tutamak
    for (var h = 40; h < kh - 15; h += 34) [0.3, 0.7].forEach(function (f) {
      var x = x0 + (x1 - x0) * f, p0 = pr(x, h, 0), p1 = pr(x, h - 1, 14), p2 = pr(x, h + 3, 14);
      s += line(p0[0], p0[1], p1[0], p1[1], "#8f969d", 1.1) + line(p1[0], p1[1], p2[0], p2[1], "#8f969d", 1.1);
    });
    return s;
  }
  // üniteye tıklama / basılı tutma alanları ve tür etiketi
  function uniteDokun(uniteler, anahtar, pr, H, D, fs) {
    var s = "";
    uniteler.forEach(function (u) {
      var a0 = pr(u.x, H, D), a1 = pr(u.x + u.g, 0, 0), ad = u.kp ? "Gizli oda (kapı ünitesi)" : u.h ? "Hırdavat reyonu" : "Market rafı";
      if (u.kp) { var tk = pr(u.x + u.g / 2, H - 2, 0); s += yazi(tk[0], tk[1] - fs * 0.25, "GİZLİ ODA", fs * 0.55, "#2b6cb0", ' text-anchor="middle" font-weight="700" letter-spacing=".5"'); }
      if (u.h) { var t = pr(u.x + u.g / 2, H - 2, 0); s += yazi(t[0], t[1] - fs * 0.25, "HIRDAVAT", fs * 0.55, "#e2701f", ' text-anchor="middle" font-weight="700" letter-spacing=".5"'); }
      s += '<rect class="mk-hit" data-k="' + anahtar(u) + '" data-u="' + u.k + '" x="' + r1(a0[0]) + '" y="' + r1(a0[1]) + '" width="' + r1(a1[0] - a0[0]) + '" height="' + r1(a1[1] - a0[1]) + '" fill="#e2701f" fill-opacity="0" rx="4"><title>' + u.g + " cm · " + ad + " (değiştirmek için tıklayın, taşımak için basılı tutup sürükleyin)</title></rect>";
    });
    return s;
  }
  function ciz(svg, y, i, id) {
    var dv = S.duvarlar[i], W = dv.w, D0 = dv.d, Dr = AYAR.rafDerinligi[D0], H = AYAR.ayakYuksekligi, rk = RK(), et = ET(), ek = etKenar();
    // çizim derinliği: kolon / engel raflardan derinse ona göre büyür
    var D = Math.max(D0, duvarEngelleri(i).reduce(function (m, e) { return e.tip === "girinti" ? m : Math.max(m, +e.d || 0); }, 0));
    var kx = 0.55, ky = 0.38, fs = Math.max(10, Math.min(W, 700) / 28), pw = AYAR.ayakCizimGenisligi;
    var L0 = fs * 2.6 + AYAR.kosePayi * kx, T = D * ky + fs * 1.2, floor = T + H, s = "";
    function pr(x, h, z) { return [L0 + x + (D - z) * kx, floor - h - (D - z) * ky]; }
    s += "<defs>" +
      '<linearGradient id="mk-ga' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + rk.a1 + '"/><stop offset=".5" stop-color="' + rk.a2 + '"/><stop offset="1" stop-color="' + rk.a3 + '"/></linearGradient>' +
      '<linearGradient id="mk-gr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + rk.raf1 + '"/><stop offset="1" stop-color="' + rk.raf2 + '"/></linearGradient>' +
      '<pattern id="mk-tr' + id + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#efefef"/><line x1="0" y1="0" x2="0" y2="8" stroke="#d2d2d2" stroke-width="3"/></pattern>' +
      delikDesen(id, rk) + "</defs>";
    var w0 = pr(0, H + 12, 0);
    s += rect(w0[0], w0[1], W, H + 12, "#f7f7f7", ' stroke="#e2e2e2"');
    s += poly([pr(0, 0, D), pr(W, 0, D), pr(W, 0, 0), pr(0, 0, 0)], "#e9e5df");
    var bp = basPay(i), sp = sonPay(i), bKose = koseRafli(onceki(i)), sKose = koseRafli(i);
    var kapiYazi = "";
    function taraliAlan(a, b) {
      s += poly([pr(a, 0, 0), pr(b, 0, 0), pr(b, H, 0), pr(a, H, 0)], "url(#mk-tr" + id + ")");
      var m = pr((a + b) / 2, H / 2, 0);
      s += yazi(m[0], m[1], "köşe", fs * 0.7, "#999", ' text-anchor="middle" transform="rotate(-90 ' + r1(m[0]) + " " + r1(m[1]) + ')"');
    }
    if (bp && !bKose) taraliAlan(0, bp);
    if (sp && !sKose) taraliAlan(W - sp, W);
    if (window.AcarRafOrtak) s += window.AcarRafOrtak.svgEngeller(duvarEngelleri(i), W, H + 12, pr, fs);
    // kapı
    if (S.kapi.duvar === i) {
      var kx0 = Math.max(0, Math.min(W, S.kapi.x)), kg = Math.min(S.kapi.g, W - kx0), kh = Math.min(H, 205);
      s += poly([pr(kx0, 0, 0), pr(kx0 + kg, 0, 0), pr(kx0 + kg, kh, 0), pr(kx0, kh, 0)], "#dce8f5", ' stroke="#2b6cb0" stroke-width="1.5"');
      var km = pr(kx0 + kg / 2, kh * 0.82, 0);
      kapiYazi = yazi(km[0], km[1], "KAPI", fs * 0.75, "#2b6cb0", ' text-anchor="middle" font-weight="700"') +
        yazi(km[0], km[1] + fs * 0.9, cm(kg) + " cm", fs * 0.7, "#2b6cb0", ' text-anchor="middle" font-weight="700"');
    }
    var uniteler = [], ayaklar = [];
    y.forEach(function (p, pi) { var kz = diziKonum(i, p); kz.uniteler.forEach(function (u) { u.pi = pi; }); uniteler = uniteler.concat(kz.uniteler); ayaklar = ayaklar.concat(kz.ayaklar); });
    ayaklar = ayaklar.concat(koseEkAyaklari(i, y)).map(function (ax) { return Math.max(0, Math.min(W - pw, ax + AYAR.ayakPayi / 2 - pw / 2)); });
    var tabanH = 14, rafSay = AYAR.ustRafSayisi + S.ekstra, raflarH = [];
    for (var q0 = 0; q0 < rafSay; q0++) raflarH.push(rafSay === 1 ? 110 : 50 + (180 - 50) * q0 / (rafSay - 1));
    uniteler.forEach(function (u) {
      if (u.h) { s += hirdavatPanel(pr, u.x, u.x + u.g, tabanH, H - 8, 0, id, rk); return; }
      if (u.kp) { s += kapiPanel(pr, u.x, u.x + u.g, H, id, rk); return; }
      s += poly([pr(u.x, tabanH, 0), pr(u.x + u.g, tabanH, 0), pr(u.x + u.g, H - 8, 0), pr(u.x, H - 8, 0)], rk.perde);
      for (var q = 1; q < AYAR.perdeSayisi; q++) {
        var hh = tabanH + (H - 8 - tabanH) * q / AYAR.perdeSayisi, p1 = pr(u.x, hh, 0), p2 = pr(u.x + u.g, hh, 0);
        s += line(p1[0], p1[1], p2[0], p2[1], rk.cizgi, 0.8);
      }
    });
    ayaklar.forEach(function (ax) {
      var t0 = pr(ax, H, 0);
      s += rect(t0[0], t0[1], pw, H, "url(#mk-ga" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".4"');
      for (var hh = 18; hh < H - 4; hh += 5) { var hp = pr(ax, hh, 0); s += rect(hp[0] + 0.9, hp[1] - 2.6, 1.2, 2.6, rk.delik, ' rx=".4"'); }
      s += poly([pr(ax, 0, 0), pr(ax, 0, D0), pr(ax, tabanH, D0), pr(ax, tabanH, 0)], rk.raf2, ' stroke="' + rk.kenar + '" stroke-width=".5"');
      var ay = pr(ax + pw / 2, 0, D0 - 3); s += rect(ay[0] - 2, ay[1] - 1, 4, 2.2, "#2b2f33", ' rx=".6"');
    });
    uniteler.forEach(function (u) {
      var x0 = u.x, x1 = u.x + u.g;
      if (!u.kp) {
        s += poly([pr(x0, tabanH, D0), pr(x1, tabanH, D0), pr(x1, tabanH, 0), pr(x0, tabanH, 0)], "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
        s += poly([pr(x0, 0, D0), pr(x1, 0, D0), pr(x1, tabanH, D0), pr(x0, tabanH, D0)], et, ek);
      }
      (u.kp ? [AYAR.kapiUnitesi.rafYuksekligi] : u.h ? [AYAR.hirdavat.rafYuksekligi] : raflarH).forEach(function (hh) {
        s += poly([pr(x0, hh, Dr), pr(x1, hh, Dr), pr(x1, hh, 0), pr(x0, hh, 0)], "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
        s += poly([pr(x0, hh, Dr), pr(x1, hh, Dr), pr(x1, hh - 5, Dr + 1), pr(x0, hh - 5, Dr + 1)], et, ek);
      });
    });
    function koseCiz(bas) {
      var kp = AYAR.kosePayi, X = function (x) { return bas ? x : W - x; };
      var yamuk = function (dd) { return [[X(kp), 0], [X(kp), dd], [X(dd), kp], [X(0), kp]]; };
      function pp(pts, h) { return pts.map(function (q) { return pr(q[0], h, q[1]); }); }
      var arka = [[X(kp), 0], [X(0), kp]];
      s += poly(pp(arka, tabanH).concat(pp(arka, H - 8).reverse()), rk.perde, ' stroke="' + rk.cizgi + '" stroke-width=".5"');
      var tb = yamuk(D0), on = [tb[1], tb[2]];
      s += poly(pp(tb, tabanH), "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
      s += poly(pp(on, 0).concat(pp(on, tabanH).reverse()), et, ek);
      raflarH.forEach(function (hh) {
        var rf = yamuk(Dr);
        s += poly(pp(rf, hh), "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
        s += poly(pp([rf[1], rf[2]], hh).concat(pp([rf[1], rf[2]], hh - 5).reverse()), et, ek);
      });
      var lx = pr(X(kp / 2), H - 2, kp / 2);
      s += yazi(lx[0], lx[1], "köşe rafı", fs * 0.6, "#999", ' text-anchor="middle"');
    }
    if (bKose) koseCiz(true);
    if (sKose) koseCiz(false);
    s += kapiYazi;
    var dimY = floor + fs * 1.4 + ((bKose || sKose) ? Math.max(0, AYAR.kosePayi - D) * ky : 0);
    uniteler.forEach(function (u) { s += yazi(pr(u.x + u.g / 2, 0, D)[0], dimY, u.g, fs, "#1b1b1b", ' text-anchor="middle" font-weight="700"'); });
    s += uniteDokun(uniteler, function (u) { return i + "|" + u.pi; }, pr, H, D, fs);
    var dy2 = dimY + fs * 0.9, z0 = pr(0, 0, D)[0], z1 = pr(W, 0, D)[0];
    s += line(z0, dy2, z1, dy2, "#999", r1(fs / 14));
    s += yazi((z0 + z1) / 2, dy2 + fs * 1.05, (i + 1) + ". duvar " + cm(W) + " cm", fs * 0.8, "#666", ' text-anchor="middle"');
    var hx = fs * 1.6, ht = pr(0, H, D)[1];
    s += line(hx, ht, hx, floor, "#e2701f", r1(fs / 10));
    s += yazi(hx - fs * 0.35, (ht + floor) / 2, H + " cm", fs * 0.85, "#e2701f", ' text-anchor="middle" font-weight="700" transform="rotate(-90 ' + r1(hx - fs * 0.35) + " " + r1((ht + floor) / 2) + ')"');
    svg.setAttribute("viewBox", "0 0 " + r1(L0 + W + D * kx + fs * 2) + " " + r1(dy2 + fs * 1.6));
    svg.innerHTML = s;
  }

  // ---- orta reyon ön görünüşü (çift yüzlü; arka yüz aynıdır)
  function cizOrta(svg, e, j) {
    var od = ortaDizi(e), id = "o" + j, rk = RK(), et = ET(), ek = etKenar(), pa = AYAR.ayakPayi, pw = AYAR.ayakCizimGenisligi;
    var W = Math.max(kaplanan(od.a), 60), D = (+e.d || 80) / 2, D0 = OS.tabanDerinligi[e.d] || D, Dr = OS.rafDerinligi[e.d] || D - 10, H = OS.yukseklik;
    var kx = 0.95, ky = 0.62, fs = Math.max(10, Math.min(Math.max(W, 300), 700) / 28);   // daha yatık bakış: arka yüz görünsün
    // z: orta panodan öne (+) ve arkaya (−); arka yüz sağ üstte kısmen görünür
    var Zb = D0 + 8, L0 = fs * 2.6, T = (D + Zb) * ky + fs * 1.2, floor = T + H, s = "";
    function pr(x, h, z) { return [L0 + x + (D - z) * kx, floor - h - (D - z) * ky]; }
    s += "<defs>" +
      '<linearGradient id="mk-ga' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + rk.a1 + '"/><stop offset=".5" stop-color="' + rk.a2 + '"/><stop offset="1" stop-color="' + rk.a3 + '"/></linearGradient>' +
      '<linearGradient id="mk-gr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + rk.raf1 + '"/><stop offset="1" stop-color="' + rk.raf2 + '"/></linearGradient>' +
      delikDesen(id, rk) + "</defs>";
    s += poly([pr(-10, 0, D + 8), pr(W + 10, 0, D + 8), pr(W + 10, 0, -Zb), pr(-10, 0, -Zb)], "#e9e5df");
    var tabanH = 14, rafSay = OS.rafSayisi + (+e.ek || 0), raflarH = [];
    for (var q0 = 0; q0 < rafSay; q0++) raflarH.push(rafSay === 1 ? 90 : 45 + (H - 30 - 45) * q0 / (rafSay - 1));
    var uniteler = [], x = 0;
    od.u.forEach(function (su, k) { uniteler.push({ x: x + pa, g: su.g, h: su.h, k: k }); x += su.g + pa; });
    var hR = [AYAR.hirdavat.rafYuksekligi], rafl = function (u) { return u.h ? hR : raflarH; };
    var ayaklar = od.ayak.map(function (ax) { return Math.max(0, Math.min(W - pw, ax + pa / 2 - pw / 2)); });
    // arka yüz: taban ve raflar panonun arkasından sağ üste doğru taşar (önce çizilir, pano üstünü örter)
    var arkaR = ' stroke="' + rk.kenar + '" stroke-width=".5" opacity=".9"';
    ayaklar.forEach(function (ax) { s += poly([pr(ax, 0, 0), pr(ax, 0, -D0), pr(ax, tabanH, -D0), pr(ax, tabanH, 0)], rk.raf2, arkaR); });
    uniteler.forEach(function (u) {
      var x0 = u.x, x1 = u.x + u.g;
      s += poly([pr(x0, tabanH, 0), pr(x1, tabanH, 0), pr(x1, tabanH, -D0), pr(x0, tabanH, -D0)], "url(#mk-gr" + id + ")", arkaR);
      s += poly([pr(x1, 0, 0), pr(x1, 0, -D0), pr(x1, tabanH, -D0), pr(x1, tabanH, 0)], "#c3c9d0", arkaR);
      rafl(u).forEach(function (hh) {
        s += poly([pr(x0, hh, 0), pr(x1, hh, 0), pr(x1, hh, -Dr), pr(x0, hh, -Dr)], "url(#mk-gr" + id + ")", arkaR);
        s += poly([pr(x1, hh, 0), pr(x1, hh, -Dr), pr(x1, hh - 5, -Dr - 1), pr(x1, hh - 5, 0)], "#c3c9d0", arkaR);
        s += poly([pr(x1, hh - 5, 0), pr(x1, hh - 5, -Dr + 4), pr(x1, hh - 16, 0)], "#c3c9d0", arkaR);   // raf kolu (konsol)
        s += poly([pr(x0, hh, -Dr), pr(x1, hh, -Dr), pr(x1, hh - 5, -Dr - 1), pr(x0, hh - 5, -Dr - 1)], et, ek);
      });
    });
    // orta perde (iki yüzü ayıran pano)
    uniteler.forEach(function (u) {
      if (u.h) { s += hirdavatPanel(pr, u.x, u.x + u.g, tabanH, H - 4, 0, id, rk); return; }
      s += poly([pr(u.x, tabanH, 0), pr(u.x + u.g, tabanH, 0), pr(u.x + u.g, H - 4, 0), pr(u.x, H - 4, 0)], rk.perde);
      for (var q = 1; q < 4; q++) {
        var hh = tabanH + (H - 4 - tabanH) * q / 4, p1 = pr(u.x, hh, 0), p2 = pr(u.x + u.g, hh, 0);
        s += line(p1[0], p1[1], p2[0], p2[1], rk.cizgi, 0.8);
      }
    });
    // ayaklar: ters T (taban iki yüze de uzanır)
    ayaklar.forEach(function (ax) {
      var t0 = pr(ax, H, 0);
      s += rect(t0[0], t0[1], pw, H, "url(#mk-ga" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".4"');
      for (var hh = 18; hh < H - 4; hh += 5) { var hp = pr(ax, hh, 0); s += rect(hp[0] + 0.9, hp[1] - 2.6, 1.2, 2.6, rk.delik, ' rx=".4"'); }
      s += poly([pr(ax, 0, 0), pr(ax, 0, D0), pr(ax, tabanH, D0), pr(ax, tabanH, 0)], rk.raf2, ' stroke="' + rk.kenar + '" stroke-width=".5"');
      var ay = pr(ax + pw / 2, 0, D0 - 3); s += rect(ay[0] - 2, ay[1] - 1, 4, 2.2, "#2b2f33", ' rx=".6"');
    });
    uniteler.forEach(function (u) {
      var x0 = u.x, x1 = u.x + u.g;
      s += poly([pr(x0, tabanH, D0), pr(x1, tabanH, D0), pr(x1, tabanH, 0), pr(x0, tabanH, 0)], "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
      s += poly([pr(x0, 0, D0), pr(x1, 0, D0), pr(x1, tabanH, D0), pr(x0, tabanH, D0)], et, ek);
      rafl(u).forEach(function (hh) {
        s += poly([pr(x0, hh, Dr), pr(x1, hh, Dr), pr(x1, hh, 0), pr(x0, hh, 0)], "url(#mk-gr" + id + ")", ' stroke="' + rk.kenar + '" stroke-width=".5"');
        s += poly([pr(x0, hh, Dr), pr(x1, hh, Dr), pr(x1, hh - 5, Dr + 1), pr(x0, hh - 5, Dr + 1)], et, ek);
      });
    });
    var dimY = floor + fs * 1.6;
    uniteler.forEach(function (u) { s += yazi(pr(u.x + u.g / 2, 0, D)[0], dimY, u.g, fs, "#1b1b1b", ' text-anchor="middle" font-weight="700"'); });
    s += uniteDokun(uniteler, function () { return "o|" + j; }, pr, H, D, fs);
    var dy2 = dimY + fs * 0.9, z0 = pr(0, 0, D)[0], z1 = pr(W, 0, D)[0];
    s += line(z0, dy2, z1, dy2, "#999", r1(fs / 14));
    s += yazi((z0 + z1) / 2, dy2 + fs * 1.05, (j + 1) + ". orta reyon · ön yüz (arka yüz aynı, sağ üstte görünür) · " + cm(W) + " cm", fs * 0.8, "#666", ' text-anchor="middle"');
    var hx = fs * 1.6, ht = pr(0, H, D)[1];
    s += line(hx, ht, hx, floor, "#e2701f", r1(fs / 10));
    s += yazi(hx - fs * 0.35, (ht + floor) / 2, H + " cm", fs * 0.85, "#e2701f", ' text-anchor="middle" font-weight="700" transform="rotate(-90 ' + r1(hx - fs * 0.35) + " " + r1((ht + floor) / 2) + ')"');
    if (!uniteler.length) s += yazi(pr(W / 2, H / 2, 0)[0], pr(W / 2, H / 2, 0)[1], "ünite yok", fs, "#999", ' text-anchor="middle"');
    svg.setAttribute("viewBox", "0 " + r1(T - (D + Zb) * ky - fs) + " " + r1(L0 + W + (D + Zb) * kx + fs * 2) + " " + r1(dy2 + fs * 1.6 - (T - (D + Zb) * ky - fs)));
    svg.innerHTML = s;
  }

  // ---- giriş alanları
  function sec(i, f, arr, suf, val) {
    return '<select data-dw="' + i + '" data-f="' + f + '">' + arr.map(function (v) { return '<option value="' + v + '"' + (v === val ? " selected" : "") + ">" + v + suf + "</option>"; }).join("") + "</select>";
  }
  function duvarKutulari() {
    var html = "";
    for (var i = 0; i < S.duzen; i++) {
      var d = S.duvarlar[i];
      html += '<div class="mk-dg"><h4>' + (i + 1) + '. Duvar</h4><div class="mk-g">' +
        '<label class="mk-f">Duvar uzunluğu (cm)<input type="number" inputmode="numeric" min="0" data-dw="' + i + '" data-f="w" value="' + d.w + '"></label>' +
        '<label class="mk-f">Ayak derinliği' + sec(i, "d", AYAR.derinlikler, " cm", d.d) + "</label>" +
        "</div></div>";
    }
    var kapiOpt = '<option value="-1"' + (S.kapi.duvar < 0 ? " selected" : "") + ">Kapı yok / raf olmayan tarafta</option>";
    for (var j = 0; j < S.duzen; j++) kapiOpt += '<option value="' + j + '"' + (S.kapi.duvar === j ? " selected" : "") + ">" + (j + 1) + ". duvarda</option>";
    html += '<div class="mk-dg"><h4>Kapı</h4><div class="mk-g">' +
      '<label class="mk-f">Kapı nerede?<select id="mk-kd">' + kapiOpt + "</select></label>" +
      '<label class="mk-f">Kapı genişliği (cm)<input type="number" inputmode="numeric" min="0" id="mk-kg" value="' + S.kapi.g + '"></label>' +
      '<label class="mk-f">Duvarın başından kapıya (cm)<input type="number" inputmode="numeric" min="0" id="mk-kx" value="' + S.kapi.x + '"></label>' +
      '</div><p class="mk-n">Duvarın başı, plandaki ok yönüne göre duvarın ilk ucudur (1. duvarda sol uç). Kapı genişliği kadar alan duvardan düşülür. Kapı köşenin yanındaysa raflar tek parça kalır; kapı duvarın ortasındaysa raflar kapının iki yanına ayrı dizilir ve her dizinin kendi son ayağı olur. Aynı duvara ya da başka duvarlara ikinci bir kapı için aşağıdaki <b>+ Ek kapı</b> düğmesini kullanın.</p></div>';
    if (window.AcarRafOrtak) html += '<div class="mk-dg"><h4>Ek kapı, kolon, girinti ve engeller</h4>' +
      window.AcarRafOrtak.form("mk", "m", S.engeller, { duvarSayisi: S.duzen, tipler: ["kapi", "kolon", "girinti", "engel", "esek", "ayna"], dugme: "Ek kapı, kolon, girinti, eşek askılık, ayna veya engel ekle" }) +
      '<p class="mk-n">Kolon, engel, eşek askılık ve aynanın önüne raf kurulmaz, raflar iki yanına dizilir. Girintinin içine ayrı raf dizisi kurulur.</p></div>';
    if (ORT) html += '<div class="mk-dg"><h4>Orta alan: orta reyon ve eşek askılık</h4>' +
      ORT.ortaForm("mk", S.orta, {
        ortaDerinlik: OS.derinlikler, ortaDerinlikAd: { 80: "30 cm raf, 40 cm taban", 100: "40 cm raf, 50 cm taban" },
        ekAlan: function (e, j) {
          if (e.tip !== "orta") return "";
          var o = "";
          for (var q = 0; q <= OS.enFazlaEkstraRaf; q++) o += '<option value="' + q + '"' + (+e.ek === q ? " selected" : "") + ">" + (q ? "Her yüze " + q + " ekstra raf" : "Ekstra raf yok") + "</option>";
          return '<label class="mk-f">Ekstra raf (' + tl(OS.ekstraRafFiyati) + ' / raf)<select data-or="' + j + '|ek">' + o + "</select></label>";
        }
      }) +
      '<p class="mk-n">Orta reyon çift yüzlüdür: ters T ayaklar, raflar önlü arkalı takılır; her yüzde 1 taban raf + ' + OS.rafSayisi + " raf. Konum, 1. duvarın başından ve 1. duvardan ölçülür (plandaki sol üst köşe). Eşek askılık yerleşim içindir, fiyata dahil değildir.</p></div>";
    var koseHtml = "";
    for (var k = 0; k < S.duzen; k++) {
      if (!koseVar(k)) continue;
      koseHtml += '<label class="mk-o' + (S.kose[k] ? " on" : "") + '"><input type="checkbox" data-kose="' + k + '"' + (S.kose[k] ? " checked" : "") + "><span class=\"ic\"><b>" + (k + 1) + ". ve " + (sonraki(k) + 1) + ". duvarın köşesine köşe rafı</b><span>İki duvardan da " + AYAR.kosePayi + " cm düşülür; köşeye çapraz yamuk raflar takılır.</span></span></label>";
    }
    if (koseHtml) html += '<div class="mk-dg"><h4>Köşe rafları</h4><div class="mk-s">' + koseHtml + "</div></div>";
    $("mk-dw").innerHTML = html;
  }
  function renkSecimleri() {
    $("mk-renk").innerHTML = Object.keys(AYAR.renkler).map(function (k) {
      return '<label class="' + (S.renk === k ? "on" : "") + '"><input type="radio" name="mk-renk" value="' + k + '"' + (S.renk === k ? " checked" : "") + '><i style="background:' + AYAR.renkler[k].raf1 + '"></i>' + AYAR.renkler[k].ad + "</label>";
    }).join("");
    $("mk-etiket").innerHTML = Object.keys(AYAR.etiketler).map(function (k) {
      return '<label class="' + (S.etiket === k ? "on" : "") + '"><input type="radio" name="mk-etiket" value="' + k + '"' + (S.etiket === k ? " checked" : "") + '><i style="background:' + AYAR.etiketler[k].renk + '"></i>' + AYAR.etiketler[k].ad + "</label>";
    }).join("");
  }
  function sifirla() { S.yer = null; }

  function guncelle() {
    var kU = kapiDuzelt();
    if (!S.yer) S.yer = tumYerlesim(S.m).map(function (y) { return y.map(function (p) { return p.a; }); });
    var yer = tumYerlesim(S.m, S.yer);
    var uyari = kU.concat(ortaYerlestir(), planCiz(yer));

    $("mk-m").innerHTML = MODLAR.map(function (m) {
      var t = toplam(tumYerlesim(m.id), m.id);
      return '<label class="mk-o' + (S.m === m.id ? " on" : "") + '"><input type="radio" name="mk-m" value="' + m.id + '"' + (S.m === m.id ? " checked" : "") + "><span class=\"ic\"><b>" + m.ad + "</b><span>" + m.ac + "</span><em>" + tl(t.ara) + "</em></span></label>";
    }).join("");

    var ws = $("mk-ws");
    ws.innerHTML = uyari.map(function (u) { return '<p class="mk-n mk-w">' + u + "</p>"; }).join("") + yer.map(function (y, i) {
      var d = S.duvarlar[i], o = duvarOzet(i, y), bp = basPay(i), sp = sonPay(i);
      var payYazi = (bp || sp) ? "Köşe payı: " + [bp ? cm(bp) + " cm" : "", sp ? cm(sp) + " cm" : ""].filter(Boolean).join(" + ") + " · " : "";
      var html = '<div class="mk-dv"><div class="mk-dh"><h4>' + (i + 1) + ". Duvar · " + cm(d.w) + " cm · " + d.d + " cm ayak" + (S.kapi.duvar === i ? " · kapı " + cm(S.kapi.g) + " cm" : "") + "</h4><span>" + o.n + " ünite</span></div>" +
        '<div class="mk-cz"><svg data-svg="' + i + '" role="img" aria-label="' + (i + 1) + '. duvar market rafı yerleşimi"></svg></div>';
      if (!y.length) html += '<p class="mk-n mk-w">Bu duvarda raf kurulacak alan kalmadı.</p>';
      else html += '<p class="mk-n">Bir üniteyi <b>hırdavat reyonuna</b> ya da <b>gizli odaya (kapı ünitesi)</b> çevirmek için çizimde üniteye tıklayın. Yerini değiştirmek için üzerine basılı tutup sürükleyin.</p>';
      y.forEach(function (p, pi) {
        var uz = p.son - p.bas, kul = kaplanan(p.a), kalan = uz - kul;
        if (y.length > 1 || p.ad) html += '<div class="mk-pb">' + (p.ad || "Bölüm " + (pi + 1)) + " · " + cm(uz) + " cm</div>";
        html += '<div class="mk-u">' + G.map(function (g) {
          return '<div><div><div class="w">' + g + ' cm ünite</div><div class="c">' + p.a[g] + ' adet</div></div><div class="b"><button type="button" data-i="' + i + '" data-p="' + pi + '" data-g="' + g + '" data-d="-1">−</button><button type="button" data-i="' + i + '" data-p="' + pi + '" data-g="' + g + '" data-d="1">+</button></div></div>';
        }).join("") + "</div>" +
          '<p class="mk-n">' + (pi === 0 ? payYazi : "") + "Kullanılabilir: <b>" + cm(uz) + " cm</b> · Kurulum: <b>" + cm(kul) + " cm</b>" + (AYAR.ayakPayi ? " (ayak başı " + cm(AYAR.ayakPayi) + " cm pay dahil)" : "") + " · " +
          (kalan >= 0 ? "Boşluk: <b>" + cm(kalan) + " cm</b>" : '<span class="mk-w">' + cm(-kalan) + " cm taşıyor!</span>") + "</p>";
      });
      return html + "</div>";
    }).join("") + S.orta.map(function (e, j) {
      if (e.tip !== "orta") return "";
      var od = ortaDizi(e), uz = +e.l || 0, kul = kaplanan(od.a), kalan = uz - kul;
      var html = '<div class="mk-dv"><div class="mk-dh"><h4>' + (j + 1) + ". Orta reyon · " + cm(uz) + " cm · " + e.d + " cm derinlik (çift yüzlü)</h4><span>" + (e.sigmaz ? "hesaba katılmadı" : od.n + " ünite") + "</span></div>" +
        (e.sigmaz ? "" : '<div class="mk-cz"><svg data-osvg="' + j + '" role="img" aria-label="' + (j + 1) + '. orta reyon yerleşimi"></svg></div><p class="mk-n">Bir üniteyi <b>hırdavat orta reyonuna</b> çevirmek için çizimde üniteye tıklayın. Yerini değiştirmek için üzerine basılı tutup sürükleyin.</p>');
      if (e.sigmaz) return html + '<p class="mk-n mk-w">Bu orta reyon odaya sığmıyor; uzunluğunu, yönünü ya da duvar raflarını değiştirin.</p></div>';
      html += '<div class="mk-u">' + G.map(function (g) {
        return '<div><div><div class="w">' + g + ' cm ünite</div><div class="c">' + od.a[g] + ' adet</div></div><div class="b"><button type="button" data-oi="' + j + '" data-g="' + g + '" data-d="-1">−</button><button type="button" data-oi="' + j + '" data-g="' + g + '" data-d="1">+</button></div></div>';
      }).join("") + "</div>";
      return html + '<p class="mk-n">Ayrılan uzunluk: <b>' + cm(uz) + " cm</b> · Kurulum: <b>" + cm(kul) + " cm</b>" + (AYAR.ayakPayi ? " (ayak başı " + cm(AYAR.ayakPayi) + " cm pay dahil)" : "") + " · " +
        (kalan >= 0 ? "Boşluk: <b>" + cm(kalan) + " cm</b>" : '<span class="mk-w">Ayrılan uzunluğu ' + cm(-kalan) + " cm aşıyor; plan kurulum uzunluğuna göre çizildi.</span>") + "</p></div>";
    }).join("");
    yer.forEach(function (y, i) { ciz(ws.querySelector('[data-svg="' + i + '"]'), y, i, i); });
    S.orta.forEach(function (e, j) { var sv = ws.querySelector('[data-osvg="' + j + '"]'); if (sv) cizOrta(sv, e, j); });

    var b = toplam(yer);
    $("mk-s1").textContent = b.unite; $("mk-s2").textContent = b.ayak; $("mk-s3").textContent = b.raf; $("mk-s4").textContent = b.kose;
    var rows = b.satir.map(function (x) {
      return "<tr><td>" + x.ad + (x.not ? "<br><small>" + x.not + "</small>" : "") + '</td><td class="r hs">' + x.adet + " × " + tl(x.fiyat) + '</td><td class="r">' + tl(x.adet * x.fiyat) + "<br><small>" + x.adet + " adet</small></td></tr>";
    }).join("");
    rows += '<tr><td><b>Toplam (KDV dahil)</b></td><td class="hs"></td><td class="r"><b>' + tl(b.ara) + "</b></td></tr>";
    if (!b.unite && !b.orta.n) rows = '<tr><td colspan="3">Duvarlara ünite sığmıyor. Duvar ölçülerini kontrol edin.</td></tr>';
    $("mk-b").innerHTML = rows;
    $("mk-tt").textContent = tl(b.ara);
    if (U3) U3.guncelle();
    return yer;
  }

  function mesaj() {
    var yer = tumYerlesim(S.m, S.yer), b = toplam(yer);
    var satirlar = ["Merhaba, market rafı hesaplama sayfasından yazıyorum.", "Düzen: " + duzenAdi(),
      "Raf rengi: " + AYAR.renkler[S.renk].ad + " · Etiket rengi: " + AYAR.etiketler[S.etiket].ad,
      "Ekstra raf: " + (S.ekstra ? "her üniteye " + S.ekstra + " adet" : "yok")];
    if (S.kapi.duvar >= 0) satirlar.push("Kapı: " + (S.kapi.duvar + 1) + ". duvarda, başından " + cm(S.kapi.x) + " cm, genişlik " + cm(S.kapi.g) + " cm");
    S.engeller.forEach(function (e) { if (window.AcarRafOrtak) satirlar.push((e.duvar + 1) + ". duvar · " + window.AcarRafOrtak.yazi(e)); });
    if (b.kose) satirlar.push("Köşe rafı: " + b.kose + " köşe");
    yer.forEach(function (y, i) {
      var d = S.duvarlar[i], u = [];
      y.forEach(function (p) { G.forEach(function (g) { if (p.a[g]) u.push(p.a[g] + " adet " + g + " cm"); }); });
      var hd = y.reduce(function (t, p) { return t + hSay(p.u || []); }, 0), kd = y.reduce(function (t, p) { return t + kSay(p.u || []); }, 0);
      satirlar.push((i + 1) + ". duvar (" + cm(d.w) + " cm, " + d.d + " cm ayak): " + (u.join(", ") || "-") + (hd ? " · bunların " + hd + " tanesi hırdavat reyonu" : "") + (kd ? " · " + kd + " adet gizli oda (kapı ünitesi)" : ""));
    });
    OG().forEach(function (e) {
      var od = ortaDizi(e), u = [];
      G.forEach(function (g) { if (od.a[g]) u.push(od.a[g] + " adet " + g + " cm"); });
      satirlar.push("Orta alan · " + ORT.ortaYazi(e) + (e.tip === "orta" ? " · üniteler: " + (u.join(", ") || "-") + (od.h ? " · bunların " + od.h + " tanesi hırdavat" : "") + (e.ek ? " · her yüze " + e.ek + " ekstra raf" : "") : ""));
    });
    b.satir.forEach(function (x) { satirlar.push("• " + x.ad + ": " + x.adet + " adet"); });
    satirlar.push("Toplam: " + tl(b.ara) + " (KDV dahil)");
    return satirlar.join("\n");
  }

  // ---- olaylar
  $("mk-dz").value = S.duzen;
  function duzenDegisti() {
    if (S.kapi.duvar >= S.duzen) S.kapi.duvar = -1;
    S.engeller = S.engeller.filter(function (e) { return e.duvar < S.duzen; });
    duvarHazirla(); sifirla(); S.sira = {}; duvarKutulari(); guncelle();
  }
  $("mk-an").addEventListener("input", function (e) {
    var v = Math.round(sayi(e.target.value));
    if (!S.ayri || v < 1 || v > 8) return;
    S.duzen = v; duzenDegisti();
  });
  $("mk-dz").addEventListener("change", function (e) {
    S.ayri = e.target.value === "a";
    $("mk-anl").style.display = S.ayri ? "" : "none";
    if (S.ayri) { S.duzen = Math.min(8, Math.max(1, Math.round(sayi($("mk-an").value)) || 2)); duzenDegisti(); return; }
    S.duzen = +e.target.value;
    if (S.kapi.duvar >= S.duzen) S.kapi.duvar = -1;
    S.engeller = S.engeller.filter(function (e) { return e.duvar < S.duzen; });
    sifirla(); duvarKutulari(); guncelle();
  });
  function sayi(v) { v = parseFloat(String(v).replace(",", ".")); return isNaN(v) ? 0 : Math.min(3000, Math.max(0, v)); }
  function engelOlay(e) {
    if (!window.AcarRafOrtak) return false;
    var so = ORT.ortaOlay(e, S.orta, odaSinir(), { ortaDerinlik: OS.derinlikler });
    if (so) { if (so.esitlendi) return true; if (so.yenidenCiz) duvarKutulari(); guncelle(); return true; }
    var s = window.AcarRafOrtak.olay(e, function () { return S.engeller; }, function () { return S.duvarlar[0].w; }, "kolon");
    if (!s) return false;
    sifirla(); if (s.yenidenCiz) duvarKutulari(); guncelle();
    return true;
  }
  $("mk-dw").addEventListener("click", engelOlay);
  $("mk-dw").addEventListener("input", function (e) {
    if (engelOlay(e)) return;
    var t = e.target;
    if (t.dataset.f === "w") { S.duvarlar[+t.dataset.dw].w = sayi(t.value); sifirla(); guncelle(); }
    if (t.id === "mk-kg") { S.kapi.g = sayi(t.value); sifirla(); guncelle(); }
    if (t.id === "mk-kx") { kapiYaziyor = true; S.kapi.x = sayi(t.value); sifirla(); guncelle(); }
  });
  $("mk-dw").addEventListener("change", function (e) {
    if (engelOlay(e)) return;
    var t = e.target;
    if (t.id === "mk-kx") { kapiYaziyor = false; t.value = S.kapi.x; return; }
    if (t.dataset.kose !== undefined) {
      S.kose[+t.dataset.kose] = t.checked;
      t.closest(".mk-o").classList.toggle("on", t.checked);
      sifirla(); guncelle(); return;
    }
    if (t.id === "mk-kd") {
      S.kapi.duvar = +t.value;
      if (S.kapi.duvar >= 0) {   // kapıyı köşe payının hemen yanına yerleştir; raflar tek parça kalsın
        var kw = S.kapi.duvar, dw = S.duvarlar[kw].w, kb = basPay(kw);
        S.kapi.x = Math.max(0, Math.min(Math.round(kb), Math.round(dw - S.kapi.g)));
        $("mk-kx").value = S.kapi.x;
      }
      sifirla(); guncelle(); return;
    }
    if (t.dataset.f === "d") { S.duvarlar[+t.dataset.dw].d = +t.value; sifirla(); guncelle(); }
  });
  R.addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "mk-m") { S.m = t.value; sifirla(); S.orta.forEach(function (o) { o.a = null; }); guncelle(); }
    if (t.name === "mk-renk") { S.renk = t.value; renkSecimleri(); guncelle(); }
    if (t.name === "mk-etiket") { S.etiket = t.value; renkSecimleri(); guncelle(); }
    if (t.id === "mk-ek") { S.ekstra = +t.value; guncelle(); }
  });
  R.addEventListener("click", function (e) {
    var bt = e.target.closest("button[data-g]");
    if (!bt) return;
    if (bt.dataset.oi !== undefined) {   // orta reyon ünite adedi
      var oe = S.orta[+bt.dataset.oi];
      if (!oe) return;
      if (!oe.a) oe.a = Object.assign({}, ortaDizi(oe).a);
      oe.a[+bt.dataset.g] = Math.max(0, oe.a[+bt.dataset.g] + (+bt.dataset.d)); guncelle(); return;
    }
    var i = +bt.dataset.i, pi = +bt.dataset.p, g = +bt.dataset.g;
    var a = S.yer[i][pi];
    a[g] = Math.max(0, a[g] + (+bt.dataset.d)); guncelle();
  });
  // ---- ünite türü (market rafı / hırdavat reyonu) ve basılı tut + sürükle ile sıra değiştirme
  function siraListe(k) {
    if (k.indexOf("o|") === 0) { var e = S.orta[+k.slice(2)]; return e ? e.sira : null; }
    return S.sira[k];
  }
  function menuKapat() { var m = R.querySelector(".mk-pop"); if (m) m.remove(); }
  var SR = null, sonSurukleme = 0;
  function srTemizle() {
    if (!SR) return;
    clearTimeout(SR.zaman);
    R.querySelectorAll(".mk-tas, .mk-hedef").forEach(function (x) { x.classList.remove("mk-tas"); x.classList.remove("mk-hedef"); });
    SR = null;
  }
  function hedefBul(e) {
    var el = document.elementFromPoint(e.clientX, e.clientY), h = el && el.closest ? el.closest(".mk-hit") : null;
    return h && h.dataset.k === SR.h.dataset.k ? h : null;
  }
  R.addEventListener("pointerdown", function (e) {
    var h = e.target.closest(".mk-hit");
    if (!h || (e.pointerType === "mouse" && e.button !== 0)) return;
    srTemizle();
    SR = { h: h, x: e.clientX, y: e.clientY, aktif: false, hedef: null };
    SR.zaman = setTimeout(function () {
      if (!SR) return;
      SR.aktif = true; menuKapat();
      h.classList.add("mk-tas");
      if (navigator.vibrate) try { navigator.vibrate(30); } catch (x) {}
    }, 350);
  });
  R.addEventListener("pointermove", function (e) {
    if (!SR) return;
    if (!SR.aktif) { if (Math.abs(e.clientX - SR.x) + Math.abs(e.clientY - SR.y) > 10) srTemizle(); return; }
    e.preventDefault();
    var h = hedefBul(e);
    if (SR.hedef && SR.hedef !== h) SR.hedef.classList.remove("mk-hedef");
    if (h && h !== SR.h) h.classList.add("mk-hedef");
    SR.hedef = h && h !== SR.h ? h : null;
  });
  R.addEventListener("touchmove", function (e) { if (SR && SR.aktif) e.preventDefault(); }, { passive: false });
  R.addEventListener("contextmenu", function (e) { if (e.target.closest(".mk-hit")) e.preventDefault(); });
  R.addEventListener("selectstart", function (e) { if (SR) e.preventDefault(); });
  function srBitir(e) {
    if (!SR) return;
    if (SR.aktif) {
      sonSurukleme = Date.now();
      var h = SR.hedef || (e && e.type === "pointerup" ? hedefBul(e) : null), l = siraListe(SR.h.dataset.k);
      if (h && h !== SR.h && l) {
        var u = l.splice(+SR.h.dataset.u, 1)[0];
        l.splice(+h.dataset.u, 0, u);
        srTemizle(); guncelle(); return;
      }
    }
    srTemizle();
  }
  R.addEventListener("pointerup", srBitir);
  R.addEventListener("pointercancel", srBitir);
  R.addEventListener("click", function (e) {
    if (Date.now() - sonSurukleme < 500) return;
    var hit = e.target.closest(".mk-hit"), sec = e.target.closest(".mk-pop button");
    if (sec) {
      var pop = sec.closest(".mk-pop"), l0 = siraListe(pop.dataset.k);
      if (l0 && l0[+pop.dataset.u]) { l0[+pop.dataset.u].h = sec.dataset.h === "1"; l0[+pop.dataset.u].kp = sec.dataset.h === "k"; }
      menuKapat(); guncelle(); return;
    }
    if (e.target.closest(".mk-pop")) return;
    menuKapat();
    if (!hit) return;
    var l = siraListe(hit.dataset.k), u = l && l[+hit.dataset.u];
    if (!u) return;
    var kr = R.getBoundingClientRect(), m = document.createElement("div"), orta = hit.dataset.k.indexOf("o|") === 0;
    m.className = "mk-pop"; m.dataset.k = hit.dataset.k; m.dataset.u = hit.dataset.u;
    m.innerHTML = "<b>" + u.g + " cm ünite · tür seçin</b>" +
      '<button type="button" data-h="0"' + (u.h || u.kp ? "" : ' class="on"') + ">" + (orta ? "Orta reyon (market)" : "Market rafı") + "<small>" + (orta ? "Her yüzde taban + " + OS.rafSayisi + " raf" : "Taban + " + AYAR.ustRafSayisi + " raf, düz perde") + "</small></button>" +
      '<button type="button" data-h="1"' + (u.h ? ' class="on"' : "") + ">" + (orta ? "Hırdavat orta reyon" : "Hırdavat reyonu") + "<small>Delikli panel, taban + 1 raf (1+1)</small></button>" +
      (orta ? "" : '<button type="button" data-h="k"' + (u.kp ? ' class="on"' : "") + ">Gizli oda (kapı ünitesi)<small>Delikli panelden kapı, üstünde 1 raf</small></button>");
    R.appendChild(m);
    var x = e.clientX - kr.left, y = e.clientY - kr.top;
    m.style.left = Math.max(0, Math.min(x, R.clientWidth - m.offsetWidth)) + "px";
    m.style.top = y + 8 + "px";
  });
  $("mk-pdf").addEventListener("click", function () {
    if (!window.AcarRafTeklifTopla) { alert("PDF özelliği bu sayfada yüklenemedi."); return; }
    window.AcarRafTeklifTopla(R, "Market Rafı", mesaj(), { duvar: ".mk-dv", toplam: "#mk-tt", plan: "#mk-plan" });
  });
  $("mk-wa").addEventListener("click", function () { window.open("https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent(mesaj()), "_blank"); });

  // ---- 3D görünüm: oda, kapı, engeller, raf üniteleri, ayaklar ve köşe rafları
  var U3 = window.AcarRafOrtak ? window.AcarRafOrtak.uc3($("mk-3d"), {
    on: "mk",
    kur: function (ctx) {
      var n = S.duzen, GE = geo(), yon = GE.D, pts = GE.A, uclar = GE.A.concat(GE.B), H = AYAR.ayakYuksekligi, rk = RK(), et = ET();
      var xs = uclar.map(function (q) { return q[0]; }), zs = uclar.map(function (q) { return q[1]; });
      var sn = ORT.ortaSinir(OG(), { minX: Math.min.apply(null, xs), maxX: Math.max.apply(null, xs), minY: Math.min.apply(null, zs), maxY: Math.max.apply(null, zs) });
      if (n <= 2 || S.ayri) sn.maxY = Math.max(sn.maxY, sn.minY + 250);
      ctx.zemin(sn.minX, sn.maxX, sn.minY, sn.maxY);
      var yer = tumYerlesim(S.m, S.yer), ayakM = ctx.mat(rk.a1, true), rafM = ctx.mat(rk.raf1, true), perdeM = ctx.mat(rk.perde, true), etM = ctx.mat(et);
      var tabanH = 14, rafSay = AYAR.ustRafSayisi + S.ekstra, raflarH = [];
      for (var q0 = 0; q0 < rafSay; q0++) raflarH.push(rafSay === 1 ? 110 : 50 + (180 - 50) * q0 / (rafSay - 1));
      var delikM = ctx.mat(rk.perde === "#eceef0" ? "#dfe2e6" : rk.cizgi, true), kancaM = ctx.mat("#8f969d", true);
      // hırdavat paneli kancaları: z0 panelin önü, yon +1 / −1 (orta reyonun iki yüzü)
      function kancalar(D3, a, b, z0, h0, h1, yon) {
        for (var h = h0; h < h1; h += 34) [0.25, 0.5, 0.75].forEach(function (f) {
          var x = a + (b - a) * f, z1 = z0 + 14 * yon;
          D3.kutu(x - 0.4, x + 0.4, Math.min(z0, z1), Math.max(z0, z1), h - 0.4, h + 0.4, kancaM);
        });
      }
      for (var k = 0; k < n; k++) {
        var dv = S.duvarlar[k], D = dv.d, Dr = AYAR.rafDerinligi[D], liste = duvarEngelleri(k).slice();
        if (S.kapi.duvar === k) liste.push({ tip: "kapi", x: S.kapi.x, g: S.kapi.g });
        var D3 = ctx.duvarGovdesi(pts[k], yon[k], dv.w, 280, liste);
        yer[k].forEach(function (p) {
          var kz = diziKonum(k, p), zk = p.zk || 0;
          kz.uniteler.forEach(function (u) {
            var a = u.x, b = u.x + u.g;
            if (u.kp) {   // gizli oda: delikli panel kapı + üstte perde ve 1 raf
              var kh = AYAR.kapiUnitesi.kapiYuksekligi;
              D3.kutu(a + 0.5, b - 0.5, zk, zk + 2.5, 0.5, kh, delikM);
              D3.kutu(a, b, zk, zk + 2, kh, H - 8, perdeM);
              D3.kutu(b - 7, b - 5, zk + 2.5, zk + 5, 88, 102, kancaM);
              kancalar(D3, a, b, zk + 2.5, 40, kh - 15, 1);
            } else {
              D3.kutu(a, b, zk, zk + 2, tabanH, H - 8, u.h ? delikM : perdeM);
              D3.kutu(a, b, zk, zk + D, 0, tabanH, rafM);
              D3.kutu(a, b, zk + D - 0.6, zk + D, 0, tabanH, etM);
            }
            if (u.h) kancalar(D3, a, b, zk + 2, tabanH + 30, H - 20, 1);
            (u.kp ? [AYAR.kapiUnitesi.rafYuksekligi] : u.h ? [AYAR.hirdavat.rafYuksekligi] : raflarH).forEach(function (h) {
              D3.kutu(a, b, zk + 2, zk + Dr, h - 2, h, rafM);
              D3.kutu(a, b, zk + Dr - 0.6, zk + Dr + 0.4, h - 5, h, etM);
            });
          });
          kz.ayaklar.forEach(function (ax) {
            var x0 = ax + AYAR.ayakPayi / 2 - 1.5;
            D3.kutu(x0, x0 + 3, zk, zk + 4, 0, H, ayakM);
            D3.kutu(x0, x0 + 3, zk, zk + D, 0, 8, ayakM);
          });
        });
        koseEkAyaklari(k, yer[k]).forEach(function (ax) { D3.kutu(ax, ax + 3, 0, 4, 0, H, ayakM); D3.kutu(ax, ax + 3, 0, D, 0, 8, ayakM); });
        // köşe rafı: köşedeki kare alanda raf katları (yaklaşık)
        if (koseRafli(k)) {
          var kp = AYAR.kosePayi, W = dv.w;
          D3.kutu(W - kp, W, 0, kp, 0, tabanH, rafM);
          raflarH.forEach(function (h) { D3.kutu(W - kp, W, 0, kp, h - 2, h, rafM); });
        }
      }
      // orta alan: orta reyonlar (çift yüzlü, ters T ayaklı) ve eşek askılıklar
      OG().forEach(function (e) {
        var C3 = ORT.orta3DCerceve(ctx, e), dd = +e.d || 80;
        if (e.tip === "esek") { ORT.esek3D(ctx, C3, 0, e.l, 0, dd, 160); return; }
        var od = ortaDizi(e), oh = OS.yukseklik, half = dd / 2, tb = OS.tabanDerinligi[dd] || half, rd = OS.rafDerinligi[dd] || half - 10;
        var orf = OS.rafSayisi + (+e.ek || 0), oH = [];
        for (var q = 0; q < orf; q++) oH.push(orf === 1 ? 80 : 45 + (oh - 20 - 45) * q / (orf - 1));
        var x = 0;
        od.u.forEach(function (su) {
          var g = su.g, a = x + AYAR.ayakPayi / 2, b = a + g;
          C3.kutu(a, b, half - 1, half + 1, tabanH, oh - 4, su.h ? delikM : perdeM);
          if (su.h) { kancalar(C3, a, b, half - 1, tabanH + 30, oh - 15, -1); kancalar(C3, a, b, half + 1, tabanH + 30, oh - 15, 1); }
          [[half - tb, half, half - tb], [half, half + tb, half + tb - 0.6]].forEach(function (y2) {
            C3.kutu(a, b, y2[0], y2[1], 4, tabanH, rafM);
            C3.kutu(a, b, y2[2], y2[2] + 0.6, 0, tabanH, etM);
          });
          (su.h ? [AYAR.hirdavat.rafYuksekligi] : oH).forEach(function (h) {
            C3.kutu(a, b, half - rd, half - 1, h - 2, h, rafM); C3.kutu(a, b, half - rd - 0.4, half - rd + 0.6, h - 5, h, etM);
            C3.kutu(a, b, half + 1, half + rd, h - 2, h, rafM); C3.kutu(a, b, half + rd - 0.6, half + rd + 0.4, h - 5, h, etM);
          });
          x += g + AYAR.ayakPayi;
        });
        od.ayak.forEach(function (ax) {
          C3.kutu(ax - 1, ax + 2, half - 2, half + 2, 0, oh, ayakM);           // dikme
          C3.kutu(ax - 1, ax + 2, half - tb, half + tb, 0, 6, ayakM);           // ters T taban
        });
      });
    }
  }) : null;

  duvarKutulari();
  renkSecimleri();
  guncelle();
})();


(function () {
  /* ======== FİYATLAR VE AYARLAR (buradan değiştirin) ======== */
  // Bir sistem (bölme) = iki F dikmenin arası: 1 AB1 + 1 baston + 1 UB1 + 1 raf + 2 raf kolu.
  // Yan yana sistemler aradaki dikmeyi paylaşır: dikme sayısı = sistem sayısı + 1 (her dizi için).
  var AYAR = {
    whatsapp: "905376605348",
    kdvDahil: true,                       // fiyatlar KDV dahil mi (ekrandaki yazı için)
    profiller: [30, 40],                  // F dikme profili (mm)
    genislikler: [60, 90],                // ünite genişlikleri, cm: 60 öncelikli, 90 tamamlayıcı
    kosePayi: 50,                         // köşede: bir duvar tam ölçü, sonraki duvardan bu kadar (cm) düşülür
    fiyat: { ab1: 300, ub1: 360, baston: 120, rafKolu: 60, kanca: 22 },   // metal parçalar (siyah/beyaz/antrasit); kanca: 25 adetlik paket 549,99 TL
    // Modeller: bir sistemdeki (iki dikme arası) parça adetleri. Dikmeler her modelde ortak: sistem + 1.
    modeller: {
      rafli:  { ad: "Raflı askı sistemi",  ac: "AB1 + baston, UB1, 1 raf",  parca: { ab1: 1, baston: 1, ub1: 1, raf: 1, rafKolu: 2 } },
      rafsiz: { ad: "Rafsız askı sistemi", ac: "AB1 + baston, UB1",         parca: { ab1: 1, baston: 1, ub1: 1 } },
      ub5:    { ad: "5 UB1 borulu sistem", ac: "5 adet UB1 borusu",         parca: { ub1: 5 } },
      raf5:   { ad: "5 raflı sistem",      ac: "5 raf, 10 raf kolu",        parca: { raf: 5, rafKolu: 10 } },
      ub2:    { ad: "2 UB1 borulu sistem", ac: "2 adet UB1 borusu",         parca: { ub1: 2 } },
      ab2:    { ad: "2 AB1 bastonlu sistem", ac: "2 AB1, her birine 1 baston", parca: { ab1: 2, baston: 2 } },
      ab5:    { ad: "5 AB1 bastonlu sistem", ac: "5 AB1, her birine 3 baston", parca: { ab1: 5, baston: 15 } },
      ab5k:   { ad: "5 AB1 kancalı sistem", ac: "5 AB1, her birine 7 kanca", parca: { ab1: 5, kanca: 35 } }
    },
    raflar: {
      sunta18: { ad: "1,8 cm sunta raf", fiyat: 400, kalinlik: 1.8, renk: "#e9e1d3", kenar: "#cbbfa8" },
      sunta30: { ad: "3 cm sunta raf", fiyat: 600, kalinlik: 3, renk: "#e9e1d3", kenar: "#cbbfa8" },
      mdf:     { ad: "1,8 cm MDF raf", fiyat: 520, kalinlik: 1.8, renk: "#f4f1ec", kenar: "#d6d0c6" },   // 1,8 sunta + %30
      // siperli: ön kenarında yukarı kalkık siper (çizimde 3 cm); fiyatı henüz yok (null: "Fiyat sorunuz")
      mdfSiper: { ad: "1,8 cm siperli MDF raf", fiyat: null, kalinlik: 1.8, siper: 3, renk: "#f4f1ec", kenar: "#d6d0c6" }
    },
    // metal parçaların (dikme, AB1, UB1, baston, raf kolu) rengi / kaplaması ve fiyat çarpanı
    kaplamalar: {
      siyah:        { ad: "Siyah",         carpan: 1,   r: ["#1f2023", "#3a3c40", "#121314", "#8a9097"] },
      beyaz:        { ad: "Beyaz",         carpan: 1,   r: ["#eceef0", "#ffffff", "#c9ced3", "#9aa1a8"] },
      antrasit:     { ad: "Antrasit",      carpan: 1,   r: ["#3d4247", "#5a6067", "#2c3035", "#aab0b6"] },
      goldBoya:     { ad: "Gold boya",     carpan: 1.5, r: ["#b8922a", "#dcbc5c", "#8c6d17", "#5c4810"] },
      bakirBoya:    { ad: "Bakır boya",    carpan: 1.5, r: ["#a8652e", "#cc8a52", "#7d4a20", "#4d2c12"] },
      kromBoya:     { ad: "Krom boya",     carpan: 1.5, r: ["#a9b0b8", "#e3e7eb", "#7f878f", "#4f575f"] },
      goldKaplama:  { ad: "Gold kaplama",  carpan: 1.8, r: ["#c9a227", "#f6e08f", "#9a7a1c", "#5c4810"] },
      bakirKaplama: { ad: "Bakır kaplama", carpan: 1.8, r: ["#b8702f", "#f0b27a", "#8a5222", "#4d2c12"] },
      roseKaplama:  { ad: "Rose kaplama",  carpan: 2,   r: ["#b56f78", "#ecb3ba", "#8a4f57", "#5a2e34"] }
    },
    // dekorlar; fiyat: null = henüz belirlenmedi (tabloda "Fiyat sorunuz" yazar, toplama katılmaz)
    // çesanlar ünitenin arkasına (duvar ile dikmeler arasına) takılır; kubbe dikmelerin üst ucuna takılan kemerdir
    cesanlar: {
      baklava: { ad: "Baklava çesan", fiyat: null, desen: "baklava", alt: 15, ust: 15, cerceve: 3 },
      kare:    { ad: "5x5 çesan",     fiyat: null, desen: "kare",    alt: 15, ust: 15, cerceve: 1.5 }
    },
    kubbe: { ad: "Kubbe", fiyat: null, bacak: 40 },
    // raf rengi metal aksamdan bağımsız seçilir ("dogal": raf malzemesinin kendi rengi); şimdilik fiyatı etkilemez
    rafRenkleri: {
      dogal:    { ad: "Doğal" },
      beyaz:    { ad: "Beyaz",    renk: "#f7f7f5", kenar: "#d5d5d1" },
      siyah:    { ad: "Siyah",    renk: "#2b2c2f", kenar: "#151618" },
      antrasit: { ad: "Antrasit", renk: "#4a4f55", kenar: "#30343a" }
    },
    // kapının olduğu duvara raf sistemi kurulmaz; kapının iki yanına podyum ve cansız manken çizilir (şimdilik sadece görsel, fiyata girmez)
    // duvardaki kolon, girinti ve diğer engeller. kolon / engel: önüne sistem kurulmaz (duvar ikiye bölünür);
    // girinti: duvarın geriye çekildiği bölüm, içine ayrı sistem kurulabilir
    engelTipleri: {
      kolon:   { ad: "Kolon / çıkıntı", g: 40, d: 30 },
      girinti: { ad: "Girinti (niş)",   g: 120, d: 30 },
      engel:   { ad: "Diğer engel (radyatör, pano vb.)", g: 80, d: 15, h: 70 },
      esek:    { ad: "Eşek askılık (duvar önü)", g: 120, d: 50, h: 160 },
      ayna:    { ad: "Ayna (duvar önü)", g: 60, d: 5, h: 180 },
      kapi:    { ad: "Ek kapı", g: 100, d: 0 }
    },
    ayriDuvarAraligi: 120,                // "ayrı ayrı tek duvarlar" planında duvarlar arası boşluk (cm)
    podyum: { yukseklik: 15, derinlik: 50, enAz: 60, mankenAralik: 80 },
    olcu: { abKol: 10, ubKol: 30, baston: 35, kanca: 25, rafDerinlik: 30 },   // çizim ölçüleri (cm)
    varsayilan: { boy: 200, profil: 30, kulak: 10, kenar: 15, tavan: 300 },
    // dikme sistemleri: her duvar için ayrı seçilir. F dikme yerden başlar; C dikme yerden "taban" cm yüksekte durur
    // (altına dolap / çekmece konabilsin diye). C dikme fiyatı henüz yok (null: "Fiyat sorunuz").
    dikmeler: {
      F: { ad: "F dikme", fiyat: 1500, taban: 0,  boy: 200, kulak: 10 },
      C: { ad: "C dikme", fiyat: 1500, taban: 60, boy: 200, kulak: 10 },
      // yer-tavan: 30x30 ya da 40x40 profil; alt ucu zemine, üst ucu tavana sabitlenir (duvara kulak yok).
      // boy: askı / raf kullanım yüksekliği; dikmenin kendisi tavan yüksekliği kadardır. Fiyatı henüz yok.
      YT: { ad: "Yer-tavan dikme", fiyat: 1500, taban: 0, boy: 200, kulak: 10, yerTavan: true },
      // bükümlü F: 25x25 ya da 30x30 yuvarlak profil; alt ucu zemine basar, üst ucu bükülerek duvara monte edilir.
      // kulak: büküm ile dikmenin duvara uzaklığı. Fiyatı henüz yok.
      BF: { ad: "Bükümlü F dikme", fiyat: 1500, taban: 0, boy: 220, kulak: 15, bukumlu: true, profiller: [25, 30] },
      // L ayak / ters T ayak: kendi ayağı üstünde durur; yere, tavana ya da duvara monte edilmez.
      // Ayakta durması için yan yana dikmeler altta ve üstte bağlantı profiliyle birbirine bağlanır.
      // ayakOn: ayağın dikmeden öne uzunluğu, ayakArka: arkaya uzunluğu (T ayakta), kulak: dikmenin duvara uzaklığı
      LA: { ad: "L ayak", fiyat: 1500, taban: 0, boy: 200, kulak: 5, serbest: true, ayakOn: 30, ayakArka: 0 },
      TA: { ad: "Ters T ayak", fiyat: 1500, taban: 0, boy: 200, kulak: 30, serbest: true, ayakOn: 30, ayakArka: 30 },
      // kafes sistem: her ünite 40x40 profilden dikdörtgen kafes (alt, üst, sağ ve sol). Genişlik hep 60 cm, derinlik 40 ya da 50 cm,
      // yükseklik 200 cm. Yan yana dizilince yan çerçeveler ortak kullanılır. Fiyat: her kafes 6000 TL + her dizinin sonuna 1 kafes son ayak 1500 TL
      // (tek kafes 7500 TL). kulak: kafesin duvara uzaklığı
      KF: { ad: "Kafes sistem", fiyat: null, taban: 0, boy: 200, kulak: 2, kafes: true, profiller: [40], derinlikler: [40, 50], kafesFiyat: 6000, sonAyak: 1500 }
    },
    kulakSayisi: 2,
    baglanti: { ad: "Alt-üst bağlantı profili", fiyat: 500, alt: 8, kalinlik: 3 },   // L / T ayaklarda dikmeler arası; 60 ya da 90 cm aynı fiyat
    kapiGenisligi: 100,
    fiyatPayi: 15          // en az boşluktan en fazla bu kadar fazla boşlukla daha az sistem kurulabiliyorsa az sistem seçilir
  };
  /* ========================================================== */

  var R = document.getElementById("magaza-hesap");
  if (!R || R.dataset.ok) return;
  R.dataset.ok = "1";
  var P = "#magaza-hesap";
  var css = [
    P + "{--a:#e2701f;--ink:#1b1b1b;--mut:#666;--ln:#e3e3e3;--bg:#f6f6f6;max-width:960px;margin:0 auto;color:var(--ink);font-family:inherit;font-size:15px;line-height:1.45;text-align:left}",
    P + " *{box-sizing:border-box}",
    P + " svg text{font-family:Arial,Helvetica,sans-serif}",
    P + " .mg-k{background:#fff;border:1px solid var(--ln);border-radius:12px;padding:16px;margin:0 0 14px}",
    P + " h3{font-size:17px;font-weight:700;margin:0 0 12px;padding:0;color:var(--ink)}",
    P + " h4{font-size:15px;font-weight:700;margin:0;padding:0;color:var(--ink)}",
    P + " .mg-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}",
    P + " label.mg-f{display:block;font-size:13px;color:var(--mut);margin:0}",
    P + " label.mg-f input," + P + " label.mg-f select{display:block;width:100%;height:46px;margin:6px 0 0;padding:0 12px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1px solid #cfcfcf;border-radius:8px}",
    P + " .mg-dg{border:1px solid var(--ln);border-radius:10px;padding:12px;margin-top:12px;background:#fcfcfc}",
    P + " .mg-dg h4{margin:0 0 8px}",
    P + " .mg-rk{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}",
    P + " .mg-rk label{display:flex;align-items:center;gap:6px;border:1px solid var(--ln);border-radius:999px;padding:6px 12px 6px 8px;cursor:pointer;font-size:14px;margin:0}",
    P + " .mg-rk label.on{border-color:var(--a);background:#fff5ee;font-weight:700}",
    P + " .mg-rk input{position:absolute;opacity:0;width:1px;height:1px}",
    P + " .mg-rk i{display:inline-block;width:20px;height:20px;border-radius:50%;border:1px solid #bbb}",
    P + " .mg-rk small{color:var(--mut);font-weight:400}",
    P + " .mg-ms{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}",
    P + " .mg-m{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid var(--ln);border-radius:12px;padding:10px;cursor:pointer;margin:0;text-align:center}",
    P + " .mg-m.on{border-color:var(--a);background:#fff5ee}",
    P + " .mg-m input{position:absolute;opacity:0;width:1px;height:1px}",
    P + " .mg-m svg{width:110px;height:84px;display:block}",
    P + " .mg-m b{font-size:14px}",
    P + " .mg-m span{font-size:12.5px;color:var(--mut)}",
    P + " .mg-plan{background:var(--bg);border-radius:10px;padding:10px;margin-top:14px}",
    P + " .mg-ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-top:8px}",
    P + " .mg-un{display:flex;flex-direction:column;gap:4px;border:1px solid var(--ln);border-radius:10px;padding:8px 10px;margin:0;font-size:13px;color:var(--mut)}",
    P + " .mg-un span{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--ink)}",
    P + " .mg-un i{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--a);color:#fff;font-style:normal;font-size:12px}",
    P + " .mg-pc{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:4px}",
    P + " .mg-pr{display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 2px;border-radius:8px;background:#f6f5f2}",
    P + " .mg-pr small{font-size:11px;font-weight:700;color:var(--mut)}",
    P + " .mg-pr b{font-size:15px;color:var(--ink);line-height:1}",
    P + " .mg-pr button{width:30px;height:26px;min-height:0;padding:0;margin:0;border:1px solid #cfcfcf;border-radius:6px;background:#fff;color:var(--ink);font-size:15px;line-height:1;cursor:pointer}",
    P + " .mg-pr button:disabled{opacity:.35;cursor:default}",
    P + " .mg-pr.mg-pk{opacity:.5}",
    P + " .mg-ps{grid-column:1/-1;margin:2px 0 0;padding:6px;border:0;background:none;color:var(--a);font-size:12.5px;font-weight:700;text-decoration:underline;cursor:pointer}",
    P + " .mg-oz{font-style:normal;font-size:11px;font-weight:700;color:var(--a);background:#fff5ee;border-radius:6px;padding:1px 6px}",
    P + " .mg-un select{width:100%;height:38px;padding:0 8px;font:inherit;font-size:14px;color:var(--ink);background:#fff;border:1px solid #cfcfcf;border-radius:8px;margin:0}",
    P + " .mg-hit{cursor:pointer}",
    P + " .mg-eg{border-top:1px dashed var(--ln);padding-top:10px;margin-top:10px}",
    P + " .mg-eg .mg-sil{margin-top:8px;color:#c0392b}",
    P + " .mg-ekle{margin-top:10px;font-weight:700;color:var(--a);border-color:var(--a);padding:8px 14px}",
    P + " .mg-cz svg{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}",
    P + " .mg-hit.mg-tas{fill-opacity:.28;cursor:grabbing}",
    P + " .mg-hit.mg-hedef{fill-opacity:.18;stroke:#e2701f;stroke-width:2;stroke-dasharray:6 4}",
    P + " .mg-hit:hover{fill-opacity:.12}",
    P + "{position:relative}",
    P + " .mg-pop{position:absolute;z-index:20;background:#fff;border:1px solid #cfcfcf;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.16);padding:6px;min-width:230px}",
    P + " .mg-pop b{display:block;font-size:13px;padding:6px 8px;color:var(--mut)}",
    P + " .mg-pop button{display:block;width:100%;text-align:left;border:0;border-radius:8px;padding:8px 10px;min-height:38px;font-size:14px}",
    P + " .mg-pop button:hover," + P + " .mg-pop button.on{background:#fff5ee;color:var(--a);font-weight:700}",
    P + " .mg-plan svg{display:block;width:100%;height:auto;max-height:460px}",
    P + " .mg-dv{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:14px}",
    P + " .mg-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:8px}",
    P + " .mg-dh span{font-size:14px;color:var(--mut)}",
    P + " .mg-cz{background:var(--bg);border-radius:8px;padding:8px}",
    P + " .mg-cz svg{display:block;width:100%;height:auto}",
    P + " .mg-n{font-size:13px;color:var(--mut);margin:8px 0 0}",
    P + " .mg-pb{font-size:13px;font-weight:700;margin:10px 0 0}",
    P + " .mg-u{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:6px}",
    P + " .mg-u>div{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--ln);border-radius:10px;padding:8px 10px}",
    P + " .mg-u .w{font-size:13px;color:var(--mut)}",
    P + " .mg-u .c{font-size:16px;font-weight:700}",
    P + " .mg-u .b{display:flex;gap:6px}",
    P + " .mg-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}",
    P + " .mg-st div{text-align:center;border:1px solid var(--ln);border-radius:10px;padding:8px 4px}",
    P + " .mg-st b{display:block;font-size:20px}",
    P + " .mg-st span{font-size:12px;color:var(--mut)}",
    P + " button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #cfcfcf;background:#fff;color:var(--ink);padding:4px 10px;min-height:36px;min-width:36px;margin:0;text-transform:none}",
    P + " button:hover{border-color:var(--a)}",
    P + " .mg-w{color:#c0392b;font-weight:600}",
    P + " table{width:100%;border-collapse:collapse;font-size:14px;margin:0;border:0}",
    P + " th{text-align:left;font-size:12px;font-weight:600;color:var(--mut);padding:8px 6px;border:0;border-bottom:1px solid var(--ln);background:none}",
    P + " td{padding:9px 6px;border:0;border-bottom:1px solid var(--ln);vertical-align:top;background:none}",
    P + " .r{text-align:right;white-space:nowrap}",
    P + " td small{color:var(--mut)}",
    P + " .mg-t{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding:14px;border-radius:10px;background:#fff5ee}",
    P + " .mg-t .big{font-size:28px;font-weight:800;line-height:1.1}",
    P + " .mg-t .lb{font-size:13px;color:var(--mut)}",
    P + " .mg-wa{background:#25d366;border-color:#25d366;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .mg-pdf{background:#2f3338;border-color:#2f3338;color:#fff;font-weight:700;padding:10px 18px}",
    P + " .mg-btn{display:flex;flex-wrap:wrap;gap:8px}",
    P + " .mg-3dc{border-radius:10px;overflow:hidden;background:#eef0f2;touch-action:none;min-height:200px}",
    P + " .mg-3dc canvas{display:block;width:100%;outline:none}",
    P + " .mg-o{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--ln);border-radius:10px;padding:12px;cursor:pointer;margin:0}",
    P + " .mg-o input{margin:3px 0 0;width:18px;height:18px;flex:0 0 auto;accent-color:var(--a)}",
    P + " .mg-o b{display:block;font-size:14px}",
    P + " .mg-o span{display:block;font-size:12.5px;color:var(--mut)}",
    P + " .mg-o span.ic{font-size:inherit;color:var(--ink)}",
    P + " .mg-o.on{border-color:var(--a);background:#fff5ee}",
    (window.AcarRafOrtak ? window.AcarRafOrtak.css(P, "mg") : ""),
    "@media (max-width:520px){" + P + " .mg-u{grid-template-columns:1fr}}",
    "@media (max-width:640px){" + P + " .mg-st{grid-template-columns:repeat(2,1fr)}" + P + " .hs{display:none}}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var DUZENLER = [
    { n: 1, ad: "Tek duvar" },
    { n: 2, ad: "L şeklinde (2 duvar)" },
    { n: 3, ad: "U şeklinde (3 duvar)" },
    { n: 4, ad: "Dört duvar (oda)" }
  ];
  var V = AYAR.varsayilan, O = AYAR.olcu, ORT = window.AcarRafOrtak;
  function yuksekli(t) { return t === "engel" || t === "esek" || t === "ayna"; }
  var KDV = AYAR.kdvDahil ? " (KDV dahil)" : " (KDV hariç)";

  R.innerHTML =
    '<div class="mg-k"><h3>1. Oda, duvarlar ve dikme sistemi</h3>' +
    '<div class="mg-g"><label class="mg-f">Sistem kaç duvara kurulacak?<select id="mg-dz">' +
    DUZENLER.map(function (d) { return '<option value="' + d.n + '">' + d.ad + "</option>"; }).join("") + '<option value="a">Ayrı ayrı tek duvarlar (birden fazla)</option></select></label>' +
    '<label class="mg-f" id="mg-anl" style="display:none">Kaç ayrı duvar?<input type="number" inputmode="numeric" min="1" max="8" id="mg-an" value="2"></label>' +
    '<label class="mg-f">Tavan yüksekliği (cm)<input type="number" inputmode="numeric" min="0" id="mg-tv" value="' + V.tavan + '"></label></div>' +
    '<div id="mg-dw"></div>' +
    '<div class="mg-plan"><svg id="mg-plan" role="img" aria-label="Mağaza planı (üstten görünüm)"></svg></div>' +
    '<p class="mg-n">Üstten görünüm. Kapı genişliği duvardan düşülür; sistemler kapının iki yanına ayrı dizilir.</p></div>' +
    '<div class="mg-k"><h3>2. Model seçin</h3><div class="mg-ms" id="mg-ms"></div><p class="mg-n">Seçtiğiniz model bütün duvarlardaki (F ve C dikmeli) ünitelere uygulanır. Sonra her duvarın ya da her ünitenin modelini ayrı ayrı değiştirebilirsiniz.</p></div>' +
    '<div class="mg-k"><h3>3. Sistem seçenekleri</h3><div class="mg-g">' +
    '<label class="mg-f">Raf<select id="mg-rf">' + Object.keys(AYAR.raflar).map(function (k) { return '<option value="' + k + '">' + AYAR.raflar[k].ad + "</option>"; }).join("") + "</select></label>" +
    '<label class="mg-f">Kapıdan boşluk (cm)<input type="number" inputmode="numeric" min="0" id="mg-ke" value="' + V.kenar + '"></label>' +
    '</div>' + DT().map(function (tp) {
      var A = AYAR.dikmeler[tp];
      return '<div class="mg-dg" id="mg-dk' + tp + '"><h4>' + A.ad + (A.taban ? " (yerden " + A.taban + " cm yüksekte)" : "") + '</h4><div class="mg-g">' +
        (A.kafes ? '<label class="mg-f">Kafes derinliği<select data-dk="' + tp + '|derinlik">' + A.derinlikler.map(function (dd) { return '<option value="' + dd + '">' + dd + " cm</option>"; }).join("") + "</select></label>"
          : '<label class="mg-f">' + (A.yerTavan ? "Askı / raf kullanım yüksekliği (cm)" : A.ad + " boyu (cm)") + '<input type="number" inputmode="numeric" min="0" data-dk="' + tp + '|boy" value="' + A.boy + '"></label>') +
        '<label class="mg-f">Profil<select data-dk="' + tp + '|profil">' + (A.profiller || AYAR.profiller).map(function (p) { return '<option value="' + p + '">' + profAd(tp, p) + "</option>"; }).join("") + "</select></label>" +
        '<label class="mg-f">' + (A.kafes ? "Kafesin duvara uzaklığı (cm)" : A.yerTavan || A.serbest ? "Dikmenin duvara uzaklığı (cm)" : A.bukumlu ? "Büküm: duvara uzaklık (cm)" : "Kulak: duvara uzaklık (cm)") + '<input type="number" inputmode="numeric" min="0" data-dk="' + tp + '|kulak" value="' + A.kulak + '"></label></div>' +
        (A.kafes ? '<p class="mg-n">Kafes sistem 40×40 profilden dikdörtgen kafeslerden oluşur (alt, üst, sağ ve sol). Her kafes 60 cm genişlikte ve 200 cm yüksekliktedir. Yan yana dizilince yan çerçeveler ortak kullanılır. Fiyat: kafes başına ' + A.kafesFiyat.toLocaleString("tr-TR") + " TL, her dizinin sonuna 1 kafes son ayak " + A.sonAyak.toLocaleString("tr-TR") + " TL (tek kafes " + (A.kafesFiyat + A.sonAyak).toLocaleString("tr-TR") + " TL).</p>" : "") +
        (A.serbest ? '<p class="mg-n">' + A.ad + " kendi ayağı üstünde durur; yere, tavana ya da duvara monte edilmez. Ayakta durması için yan yana dikmeler altta ve üstte bağlantı profiliyle birbirine bağlanır" + (A.ayakArka ? ". Ayak dikmenin hem önüne hem arkasına uzanır" : "") + ".</p>" : "") +
        (A.bukumlu ? '<p class="mg-n">Bükümlü F dikmenin alt ucu zemine basar, üst ucu bükülerek duvara monte edilir. Yuvarlak profildir.</p>' : "") +
        (A.yerTavan ? '<p class="mg-n">Yer-tavan dikmenin alt ucu zemine, üst ucu tavana sabitlenir; dikme boyu tavan yüksekliği kadardır. Duvara kulak takılmaz.</p>' : "") +
        (A.taban ? '<p class="mg-n">C dikmeli üniteler, altına dolap / çekmece konabilmesi için her zaman yerden ' + A.taban + " cm yüksekte kurulur.</p>" : "") + "</div>";
    }).join("") + '<div class="mg-dg"><h4>Ekstralar (bütün ünitelere eklenir)</h4><div class="mg-g">' +
    '<label class="mg-f">Ekstra baston (AB1 borulu her üniteye)<input type="number" inputmode="numeric" min="0" max="20" id="mg-eb" value="0"></label>' +
    '<label class="mg-f">Ekstra kanca (AB1 borulu her üniteye)<input type="number" inputmode="numeric" min="0" max="20" id="mg-ek" value="0"></label>' +
    '<label class="mg-f">En üste ekstra raf<select id="mg-ur"><option value="0">Yok</option><option value="1">Her üniteye 1 raf (2 raf kolu ile)</option></select></label>' +
    '<label class="mg-f">Arkaya çesan dekor<select id="mg-bd"><option value="yok">Yok</option>' +
    '<option value="baklava|hepsi">Baklava çesan · her ünite</option><option value="baklava|aralikli">Baklava çesan · aralıklı</option>' +
    '<option value="kare|hepsi">5x5 çesan · her ünite</option><option value="kare|aralikli">5x5 çesan · aralıklı</option></select></label>' +
    '<label class="mg-f">Üste kubbe dekor<select id="mg-kb"><option value="yok">Yok</option><option value="hepsi">Her üniteye</option><option value="aralikli">Aralıklı (bir dolu, bir boş)</option></select></label>' +
    '</div><p class="mg-n">Ekstra baston ve kancalar sadece AB1 borusu olan ünitelere eklenir. Ekstra raf, dikmelerin en üstüne takılır.</p></div>' +
    '<div class="mg-n" style="margin-top:12px">Metal aksam rengi (dikme, AB1, UB1, baston, kanca ve raf kolları)</div><div class="mg-rk" id="mg-kp"></div>' +
    '<div class="mg-n" style="margin-top:12px">Raf rengi</div><div class="mg-rk" id="mg-rr"></div>' +
    '<div class="mg-n" style="margin-top:12px">Dekor rengi (çesan ve kubbe)</div><div class="mg-rk" id="mg-dr"></div>' +
    '<p class="mg-n">Yan yana sistemler aradaki dikmeyi paylaşır: dikme sayısı, sistem sayısından 1 fazladır.</p></div>' +
    '<div class="mg-k"><h3>4. Yerleşim</h3>' +
    '<div class="mg-btn" style="margin-bottom:10px"><button type="button" class="mg-pdf" id="mg-3db">3D görünümü aç</button><button type="button" id="mg-3ds" style="display:none">Görünümü sıfırla</button></div>' +
    '<div id="mg-3d" style="display:none"><div class="mg-3dc" id="mg-3dc"></div><p class="mg-n" id="mg-3dn"></p></div>' +
    '<div id="mg-ws"></div><p class="mg-n">Şematik görünüm · Ölçüler cm · Sistem sayısını genişliklere göre +/− ile değiştirebilirsiniz.</p></div>' +
    '<div class="mg-k"><h3>5. Fiyat</h3>' +
    '<div class="mg-st"><div><b id="mg-s1"></b><span>Sistem</span></div><div><b id="mg-s2"></b><span>Dikme</span></div><div><b id="mg-s3"></b><span>Raf</span></div><div><b id="mg-s4"></b><span>Boru (AB1 + UB1)</span></div></div>' +
    '<table><thead><tr><th scope="col">Malzeme</th><th scope="col" class="r hs">Adet × Fiyat</th><th scope="col" class="r">Tutar</th></tr></thead><tbody id="mg-b"></tbody></table>' +
    '<div class="mg-t"><div><div class="lb">Toplam' + KDV + '</div><div class="big" id="mg-tt"></div><div class="lb">Montaj ve nakliye dahil değildir.</div></div>' +
    '<div class="mg-btn"><button type="button" class="mg-pdf" id="mg-pdf">PDF olarak indir</button>' +
    '<button type="button" class="mg-wa" id="mg-wa">WhatsApp ile sipariş ver</button></div></div></div>';
  // yerleşim çizimi: sayfa kaydırılınca yanda küçük, taşınabilir bir pencerede de görünür
  if (window.AcarRafOrtak && window.AcarRafOrtak.mini) window.AcarRafOrtak.mini(R, "mg-ws");

  function $(id) { return document.getElementById(id); }
  function cm(n) { return (Math.round(n * 10) / 10).toLocaleString("tr-TR"); }
  function tl(n) { return n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }); }

  var S = {
    duzen: 2, tavan: V.tavan, boy: V.boy, profil: V.profil, kulak: V.kulak, kenar: V.kenar,
    model: "rafli", raf: "sunta18", kaplama: "siyah", rafRenk: "dogal", dekorKaplama: "siyah",
    ekBaston: 0, ekKanca: 0, ustRaf: false,
    cesan: "yok", cesanYer: "hepsi", kubbe: "yok",   // dekorlar: cesan yok/baklava/kare, yer ve kubbe: hepsi/aralikli     // ekstralar: bütün ünitelere uygulanır
    kapi: { duvar: -1, x: 50, g: AYAR.kapiGenisligi },
    podyum: false,                             // kapının yanlarına manken podyumu (isteğe bağlı)
    ayri: false,                               // true: birbirinden bağımsız tek duvarlar (köşe yok)
    orta: [],                                  // orta alan: orta reyon ve eşek askılık
    engeller: [],                              // [{ duvar, tip, x: duvarın başından, g: genişlik, d: derinlik, h: yükseklik (diğer engel) }]
    duvarlar: [{ w: 400, tip: "F" }, { w: 300, tip: "F" }, { w: 400, tip: "F" }, { w: 300, tip: "F" }],
    dikme: (function () { var o = {}; Object.keys(AYAR.dikmeler).forEach(function (k) { var A = AYAR.dikmeler[k]; o[k] = { boy: A.boy, profil: A.profiller ? A.profiller[0] : V.profil, kulak: A.kulak }; if (A.derinlikler) o[k].derinlik = A.derinlikler[0]; }); return o; })(),
    taban: 0, tip: "F",
    yer: null                                  // [duvar][parça] -> [{ g: genişlik, m: model }] (soldan sağa üniteler)
  };
  function G() { return AYAR.genislikler; }
  // k: model adı ya da ünite ({ m: model, oz: elle değiştirilmiş parça sayıları }); raf kolu = 2 × raf, AB1 yoksa baston / kanca olmaz
  var PARCALAR = [["ab1", "AB1", 5], ["baston", "Baston", 30], ["kanca", "Kanca", 50], ["ub1", "UB1", 5], ["raf", "Raf", 6]];
  function MP(k) {
    if (k && typeof k === "object") {
      if (!k.oz) return MP(k.m);
      var o = { ab1: k.oz.ab1 || 0, baston: k.oz.baston || 0, kanca: k.oz.kanca || 0, ub1: k.oz.ub1 || 0, raf: k.oz.raf || 0 };
      if (!o.ab1) { o.baston = 0; o.kanca = 0; }
      o.rafKolu = o.raf * 2;
      return o;
    }
    var pc = AYAR.modeller[k || S.model].parca; return { ab1: pc.ab1 || 0, baston: pc.baston || 0, kanca: pc.kanca || 0, ub1: pc.ub1 || 0, raf: pc.raf || 0, rafKolu: pc.rafKolu || 0 }; }
  // ekstralar dahil ünite parçaları: AB1 borulu ünitelere ekstra baston / kanca, istenirse her üniteye en üste 1 raf + 2 raf kolu
  function UP(k) {
    var m = MP(k);
    if (m.ab1) { m.baston += S.ekBaston; m.kanca += S.ekKanca; }
    if (S.ustRaf) { m.raf += 1; m.rafKolu += 2; }
    return m;
  }
  // her AB1 borusundaki baston ve kanca sayısı (alttan üste); ekstralar en üstteki borudan başlayarak dağıtılır
  function abDagit(k, ekstra) {
    var b = MP(k), n = b.ab1, l = [], q;
    for (q = 0; q < n; q++) l.push({ b: Math.floor(b.baston / n) + (q < b.baston % n ? 1 : 0), k: Math.floor(b.kanca / n) + (q < b.kanca % n ? 1 : 0) });
    if (n && ekstra !== false) {
      for (q = 0; q < S.ekBaston; q++) l[n - 1 - q % n].b++;
      for (q = 0; q < S.ekKanca; q++) l[n - 1 - q % n].k++;
    }
    return l;
  }
  // bir borudaki baston ("b") ve kancaları ("k") boru boyunca eşit dağılacak sırayla dizer
  function diz(b, k) {
    var t = b + k, l = [];
    for (var q = 0; q < t; q++) l.push(Math.floor((q + 1) * b / t) > Math.floor(q * b / t) ? "b" : "k");
    return l;
  }
  // sira: duvardaki ünitenin sıfırdan başlayan sırası; aralıklıda 1., 3., 5. ... ünitelerin arkasına panel konur
  function aralik(yer, sira) { return yer === "hepsi" || (yer === "aralikli" && sira % 2 === 0); }
  function cesanVar(sira) { return S.cesan !== "yok" && aralik(S.cesanYer, sira); }
  function kubbeVar(sira) { return S.kubbe !== "yok" && aralik(S.kubbe, sira); }
  function yerAd(yer) { return yer === "aralikli" ? "aralıklı (bir ünite dolu, bir ünite boş)" : "her ünitede"; }
  // i. duvarın dikme sistemini etkin yapar: S.boy, S.profil, S.kulak, S.taban o duvarın değerlerini alır
  function aktif(i) {
    var tp = (S.duvarlar[i] && S.duvarlar[i].tip) || "F", d = S.dikme[tp];
    S.tip = tp; S.boy = d.boy; S.profil = d.profil; S.kulak = d.kulak; S.taban = AYAR.dikmeler[tp].taban;
  }
  function DT() { return Object.keys(AYAR.dikmeler); }
  function yt() { return !!AYAR.dikmeler[S.tip].yerTavan; }
  function kafes() { return !!AYAR.dikmeler[S.tip].kafes; }
  function kafesD() { return S.dikme.KF.derinlik; }
  function serbest() { return !!AYAR.dikmeler[S.tip].serbest; }
  function ayakUc() { var A = AYAR.dikmeler[S.tip]; return { arka: Math.max(0, S.kulak - Math.min(A.ayakArka || 0, S.kulak)), on: S.kulak + pf() + (A.ayakOn || 0) }; }
  function bf() { return !!AYAR.dikmeler[S.tip].bukumlu; }
  function bukumR() { return S.kulak + pf() / 2; }                 // bükümlü dikmenin büküm yarıçapı (dikme ekseninden duvara)
  function profAd(tp, p) { return p + "×" + p + " mm" + (AYAR.dikmeler[tp].bukumlu ? " yuvarlak" : ""); }
  function dkBoy() { return yt() ? S.tavan : S.boy; }               // dikmenin gerçek boyu (yer-tavanda tavana kadar)
  function kullanilan() { var l = []; for (var i = 0; i < S.duzen; i++) if (l.indexOf(S.duvarlar[i].tip) < 0) l.push(S.duvarlar[i].tip); return DT().filter(function (k) { return l.indexOf(k) >= 0; }); }
  function pf() { return S.profil / 10; }                         // dikme kalınlığı (cm)
  function onDerinlik() { return Math.max(O.ubKol, O.abKol + O.baston); }   // dikmeden öne en uzun çıkıntı
  function bos() { var z = {}; G().forEach(function (g) { z[g] = 0; }); return z; }

  function onceki(i) { if (S.ayri) return -1; if (i > 0) return i - 1; return S.duzen === 4 ? 3 : -1; }
  function sonraki(i) { if (S.ayri) return -1; if (i < S.duzen - 1) return i + 1; return S.duzen === 4 ? 0 : -1; }
  function duvarHazirla() { while (S.duvarlar.length < S.duzen) S.duvarlar.push({ w: 400, tip: "F" }); }
  function duzenAdi() { return S.ayri ? S.duzen + " ayrı tek duvar" : DUZENLER[S.duzen - 1].ad; }
  function geo() { return ORT.geometri(S.duvarlar.slice(0, S.duzen).map(function (d) { return d.w; }), S.ayri, AYAR.ayriDuvarAraligi); }
  function odaSinir() {
    var g = geo(), xs = [], ys = [];
    g.A.concat(g.B).forEach(function (q) { xs.push(q[0]); ys.push(q[1]); });
    var b = { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: 0, y1: Math.max.apply(null, ys) };
    if (b.y1 - b.y0 < 200) b.y1 = b.y0 + 300;
    return b;
  }
  // orta alan öğelerini duvar sistemlerine, kapıya ve birbirine binmeyecek şekilde yerleştirir
  function ortaYerlestir() {
    if (!ORT || !S.orta.length) return [];
    return ORT.ortaYerlestir(S.orta, {
      GE: geo(), n: S.duzen, kapali: S.duzen === 4 && !S.ayri,
      derin: function (k) { aktif(k); return podyumlu(k) ? AYAR.podyum.derinlik : Math.max(S.kulak + pf() + onDerinlik(), kafes() ? S.kulak + kafesD() : 0); },
      engeller: function (k) { return duvarEngelleri(k); },
      kapi: S.kapi,
      enAz: function (e) { return 60; }
    });
  }
  // kapı köşe payı alanına (komşu duvarın raflarının önüne) giremez; duvara sığmıyorsa uyarı döner
  var kapiYaziyor = false;
  function kapiDuzelt() {
    var i = S.kapi.duvar;
    if (i < 0 || i >= S.duzen) return [];
    var W = S.duvarlar[i].w, kb = (onceki(i) >= 0 ? kosePayi() : 0), ks = W - (sonraki(i) >= 0 ? kosePayi() : 0), u = [];
    if (S.kapi.g > ks - kb) u.push("Kapı " + (i + 1) + ". duvara köşe payları dışında sığmıyor; kapı genişliğini ya da duvar ölçüsünü kontrol edin.");
    else {
      var x = Math.round(Math.max(kb, Math.min(ks - S.kapi.g, S.kapi.x)));
      if (x !== S.kapi.x) { S.kapi.x = x; sifirla(); }
    }
    var el = $("mg-kx");
    if (el && !(kapiYaziyor && document.activeElement === el) && +el.value !== S.kapi.x) el.value = S.kapi.x;
    return u;
  }
  function OG() { return ORT ? ORT.ortaGecerli(S.orta) : []; }
  function podyumlu(i) { return S.podyum && S.kapi.duvar === i; }
  function kosePayi() { return AYAR.kosePayi; }

  // duvarın sistem kurulabilecek parçaları (köşe ve kapı boşlukları düşülmüş)
  // kapının olduğu duvar: raf sistemi kurulmaz (podyum alanı)
  function parcalar(i) { return podyumlu(i) ? [] : duvarParcalari(i); }
  // kapı duvarında kapının iki yanındaki podyum alanları
  function podyumlar(i) {
    if (!podyumlu(i)) return [];
    // baştaki köşe: önceki duvarın rafları köşeye kadar gelir ve bu duvarın önünde ~60 cm yer kaplar, podyum ondan sonra başlar.
    // sondaki köşe: sonraki duvar köşe payı (50 cm) kadar geriden başladığı için podyum (50 cm derin) köşeye kadar gidebilir.
    return duvarParcalari(i).map(function (q) {
      return { bas: Math.max(q.bas, onceki(i) >= 0 ? 60 : 0), son: q.son };
    }).filter(function (q) { return q.son - q.bas >= AYAR.podyum.enAz; });
  }
  // duvardaki kapılar: ana kapı (Kapı bölümü) + engel listesinden eklenen ek kapılar
  function kapilar(i) {
    var l = duvarEngelleri(i).filter(function (e) { return e.tip === "kapi"; }).map(function (e) { return { x: e.x, g: e.g }; });
    if (S.kapi.duvar === i) l.unshift({ x: S.kapi.x, g: S.kapi.g, ana: true });
    return l.filter(function (q) { return q.g > 0; });
  }
  function duvarEngelleri(i) {
    var W = S.duvarlar[i].w;
    return S.engeller.filter(function (e) { return e.duvar === i && e.g > 0; }).map(function (e) {
      var x = Math.max(0, Math.min(W, e.x));
      return { tip: e.tip, x: x, g: Math.min(e.g, W - x), d: e.d, h: e.h };
    }).filter(function (e) { return e.g > 0; });
  }
  function duvarParcalari(i) {
    var W = S.duvarlar[i].w, k = S.kenar;
    // köşede önceki duvar tam ölçü kullanır, bu duvar köşe payı kadar sonra başlar; kapıdan "kenar" kadar boşluk bırakılır
    var b = onceki(i) >= 0 ? kosePayi() : 0, l = W > b ? [{ bas: b, son: W, zk: 0 }] : [];
    function cikar(s, e) {           // [s, e] aralığına sistem kurulmaz
      var y = [];
      l.forEach(function (q) {
        if (e <= q.bas || s >= q.son) { y.push(q); return; }
        if (s > q.bas) y.push({ bas: q.bas, son: s, zk: q.zk, ad: q.ad });
        if (e < q.son) y.push({ bas: e, son: q.son, zk: q.zk, ad: q.ad });
      });
      l = y;
    }
    function bol(s, e, zk, ad) {     // [s, e] aralığı ayrı bölüm olur (girinti içi)
      var y = [];
      l.forEach(function (q) {
        if (e <= q.bas || s >= q.son) { y.push(q); return; }
        if (s > q.bas) y.push({ bas: q.bas, son: s, zk: q.zk });
        y.push({ bas: Math.max(s, q.bas), son: Math.min(e, q.son), zk: zk, ad: ad });
        if (e < q.son) y.push({ bas: e, son: q.son, zk: q.zk });
      });
      l = y;
    }
    kapilar(i).forEach(function (kp) {
      var x0 = Math.max(0, Math.min(W, kp.x)), x1 = Math.min(W, x0 + kp.g);
      cikar(x0 - k, x1 + k);
    });
    duvarEngelleri(i).forEach(function (e) {
      if (e.tip === "kapi") return;
      if (e.tip === "girinti") bol(e.x, e.x + e.g, -e.d, "Girinti içi"); else cikar(e.x, e.x + e.g);
    });
    return l.filter(function (p) { return p.son - p.bas > 0; });
  }

  function sistemSay(a) { return G().reduce(function (s, g) { return s + (a[g] || 0); }, 0); }
  function kaplanan(a) { var n = sistemSay(a); return n ? G().reduce(function (s, g) { return s + (a[g] || 0) * g; }, 0) + (n + 1) * pf() : 0; }

  // yerleşim: önce 60 cm üniteler dizilir; kalan boşluk yetiyorsa bazı 60 cm üniteler 90 cm üniteye çevrilir (her biri +30 cm)
  function yerlestir(L) {
    var p = pf(), a = bos(), kucuk = G()[0], buyuk = G()[1], fark = buyuk - kucuk;
    var n = Math.floor((L - p) / (kucuk + p));
    if (n < 1) return a;
    var kalan = L - p - n * (kucuk + p), k = Math.min(n, Math.floor(kalan / fark));
    if (kafes()) k = 0;                      // kafes sistem: hep 60 cm
    a[kucuk] = n - k; a[buyuk] = k;
    return a;
  }

  // sayılardan (ör. {60: 3, 90: 1}) ünite listesi: önce 60 cm, sonra 90 cm üniteler
  function uniteListesi(a, model) {
    var kucuk = G()[0], buyuk = G()[1], nk = a[kucuk] || 0, nb = a[buyuk] || 0, l = [], q;
    function ekle(g, adet) { for (q = 0; q < adet; q++) l.push({ g: g, m: model }); }
    // ör. 60-60-90-60-60: 60 cm üniteler iki yana eşit bölünebiliyorsa 90 cm üniteler ortada durur
    if (nb && nk && nk % 2 === 0) { ekle(kucuk, nk / 2); ekle(buyuk, nb); ekle(kucuk, nk / 2); }
    else { ekle(kucuk, nk); ekle(buyuk, nb); }   // ör. 60-60-60-90: ortalanamıyorsa 90 cm sonda
    return l;
  }
  function sayilar(u) { var a = bos(); u.forEach(function (x) { a[x.g] = (a[x.g] || 0) + 1; }); return a; }
  function tumYerlesim() {
    var y = [];
    for (var i = 0; i < S.duzen; i++) {
      aktif(i);
      y.push(parcalar(i).map(function (p, pi) {
        var u = S.yer && S.yer[i] && S.yer[i][pi] ? S.yer[i][pi] : uniteListesi(yerlestir(p.son - p.bas), S.model);
        return { bas: p.bas, son: p.son, zk: p.zk || 0, ad: p.ad, u: u, a: sayilar(u) };
      }));
    }
    return y;
  }
  // bir parçadaki ünite ve dikme konumları (soldan sağa)
  function konumlar(p) {
    var x = p.bas, dikmeler = [], sistemler = [];
    if (p.u.length) {
      dikmeler.push(x); x += pf();
      p.u.forEach(function (u, k) { sistemler.push({ x: x, g: u.g, m: u.m, oz: u.oz, k: k }); x += u.g; dikmeler.push(x); x += pf(); });
    }
    return { dikmeler: dikmeler, sistemler: sistemler };
  }

  function carpan() { return AYAR.kaplamalar[S.kaplama].carpan; }
  function toplam(yer) {
    var n = 0, dikme = 0, ad = { ab1: {}, ub1: {}, raf: {} }, baston = 0, kanca = 0, kol = 0, modelSay = {}, cesan = {}, kubbe = {};
    var kafesSay = 0, kafesDizi = 0, bag = {}, dkSay = {}; DT().forEach(function (k) { dkSay[k] = 0; });
    yer.forEach(function (d, di) {
      var sira = 0, tp = S.duvarlar[di].tip;
      d.forEach(function (p) {
        if (!p.u.length) return;
        n += p.u.length; dikme += p.u.length + 1; dkSay[tp] += p.u.length + 1;
        if (AYAR.dikmeler[tp].kafes) { kafesSay += p.u.length; kafesDizi++; }
        if (AYAR.dikmeler[tp].serbest) p.u.forEach(function (u) { bag[u.g] = (bag[u.g] || 0) + 2; });
        p.u.forEach(function (u) {
          var m = UP(u);
          // kafes sistemde modelin kendi parçaları kafes fiyatına dahildir; yalnızca seçilen ekstralar (ekstra baston / kanca / üst raf) ayrıca sayılır
          if (AYAR.dikmeler[tp].kafes) { var mb = MP(u.m); Object.keys(m).forEach(function (k) { m[k] = Math.max(0, m[k] - mb[k]); }); }
          if (cesanVar(sira)) cesan[u.g] = (cesan[u.g] || 0) + 1;
          if (kubbeVar(sira)) kubbe[u.g] = (kubbe[u.g] || 0) + 1;
          sira++;
          modelSay[u.m] = (modelSay[u.m] || 0) + 1;
          ["ab1", "ub1", "raf"].forEach(function (k) { if (m[k]) ad[k][u.g] = (ad[k][u.g] || 0) + m[k]; });
          baston += m.baston; kanca += m.kanca; kol += m.rafKolu;
        });
      });
    });
    var c = carpan(), kp = AYAR.kaplamalar[S.kaplama].ad, rf = AYAR.raflar[S.raf], F = AYAR.fiyat, satir = [];
    var dagilim = Object.keys(AYAR.modeller).filter(function (k) { return modelSay[k]; }).map(function (k) { return modelSay[k] + " × " + AYAR.modeller[k].ad; }).join(", ");
    if (kafesSay) {
      var KA = AYAR.dikmeler.KF;
      satir.push({ ad: "Kafes sistem", not: "60 × " + kafesD() + " × " + KA.boy + " cm, 40×40 mm profil, yan çerçeveler ortak; seçilen modelin borusu, rafı ve kolları dahil · " + kp, adet: kafesSay, fiyat: KA.kafesFiyat * c });
      satir.push({ ad: "Kafes son ayak", not: "her kafes dizisinin sonundaki yan çerçeve · " + kp, adet: kafesDizi, fiyat: KA.sonAyak * c });
    }
    DT().forEach(function (tp) {
      if (!dkSay[tp] || AYAR.dikmeler[tp].kafes) return;
      var A = AYAR.dikmeler[tp], d = S.dikme[tp];
      satir.push({ ad: A.ad, not: profAd(tp, d.profil) + ", " + (A.yerTavan ? "yerden tavana " + cm(S.tavan) + " cm, kullanım " + cm(d.boy) + " cm, duvara " + cm(d.kulak) + " cm" : cm(d.boy) + " cm boy, " + (A.bukumlu ? "büküm " : "kulak ") + cm(d.kulak) + " cm") + (A.taban ? ", yerden " + A.taban + " cm" : "") + (A.serbest ? ", ayak " + (A.ayakArka ? A.ayakArka + " cm arka + " : "") + A.ayakOn + " cm ön" : "") + " · " + kp, adet: dkSay[tp], fiyat: A.fiyat === null ? null : A.fiyat * c });
    });
    if (dagilim && satir.length) satir[0].not += "<br>Üniteler: " + dagilim;
    var olc = G().slice().sort(function (a, b) { return a - b; });
    olc.forEach(function (g) { if (bag[g]) satir.push({ ad: AYAR.baglanti.ad + " " + g + " cm", not: "L / T ayaklı dikmeleri altta ve üstte birbirine bağlar · " + kp, adet: bag[g], fiyat: AYAR.baglanti.fiyat === null ? null : AYAR.baglanti.fiyat * c }); });
    olc.forEach(function (g) { if (ad.ab1[g]) satir.push({ ad: "AB1 borusu " + g + " cm", not: kp, adet: ad.ab1[g], fiyat: F.ab1 * c }); });
    olc.forEach(function (g) { if (ad.ub1[g]) satir.push({ ad: "UB1 borusu " + g + " cm", not: kp, adet: ad.ub1[g], fiyat: F.ub1 * c }); });
    if (baston) satir.push({ ad: "Baston (düz, " + O.baston + " cm)", not: kp, adet: baston, fiyat: F.baston * c });
    if (kanca) satir.push({ ad: "Kanca (10x30 profil, AB1 için)", not: kp, adet: kanca, fiyat: F.kanca * c });
    if (kol) satir.push({ ad: "Raf kolu", not: "raf başına 2 adet · " + kp, adet: kol, fiyat: F.rafKolu * c });
    olc.forEach(function (g) { if (ad.raf[g]) satir.push({ ad: rf.ad + " " + g + " cm", not: AYAR.rafRenkleri[S.rafRenk].ad, adet: ad.raf[g], fiyat: rf.fiyat }); });
    var dkp = AYAR.kaplamalar[S.dekorKaplama];
    function dekorSatir(d, say, yer) {
      olc.forEach(function (g) { if (say[g]) satir.push({ ad: d.ad + " " + g + " cm", not: yerAd(yer) + " · " + dkp.ad, adet: say[g], fiyat: d.fiyat === null ? null : d.fiyat * dkp.carpan }); });
    }
    if (S.cesan !== "yok") dekorSatir(AYAR.cesanlar[S.cesan], cesan, S.cesanYer);
    if (S.kubbe !== "yok") dekorSatir(AYAR.kubbe, kubbe, S.kubbe);
    var ortaSay = { orta: 0, esek: 0 }, ortaUz = { orta: 0, esek: 0 };
    OG().forEach(function (e) { ortaSay[e.tip] = (ortaSay[e.tip] || 0) + 1; ortaUz[e.tip] = (ortaUz[e.tip] || 0) + (+e.l || 0); });
    if (ortaSay.orta) satir.push({ ad: "Orta reyon", not: "toplam " + cm(ortaUz.orta) + " cm uzunluk", adet: ortaSay.orta, fiyat: null });
    if (ortaSay.esek) satir.push({ ad: "Eşek askılık (orta alan)", not: "toplam " + cm(ortaUz.esek) + " cm uzunluk", adet: ortaSay.esek, fiyat: null });
    var esekD = S.engeller.filter(function (e) { return e.tip === "esek" && e.duvar < S.duzen; }).length, aynaD = S.engeller.filter(function (e) { return e.tip === "ayna" && e.duvar < S.duzen; }).length;
    if (esekD) satir.push({ ad: "Eşek askılık (duvar önü)", not: "", adet: esekD, fiyat: null });
    if (aynaD) satir.push({ ad: "Ayna (duvar önü)", not: "", adet: aynaD, fiyat: null });
    var rafT = 0, boruT = 0;
    olc.forEach(function (g) { rafT += ad.raf[g] || 0; boruT += (ad.ab1[g] || 0) + (ad.ub1[g] || 0); });
    return { satir: satir, n: n, dikme: dikme, raf: rafT, boru: boruT, dagilim: dagilim, modelSay: modelSay, ara: satir.reduce(function (s, x) { return s + x.adet * (x.fiyat || 0); }, 0), fiyatsiz: satir.some(function (x) { return x.fiyat === null; }) };
  }

  // ---- çizim yardımcıları
  function r1(n) { return Math.round(n * 10) / 10; }
  function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(Math.max(0, w)) + '" height="' + r1(Math.max(0, h)) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function line(x1, y1, x2, y2, c, w, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + c + '" stroke-width="' + w + '"' + (extra || "") + "/>"; }
  function yazi(x, y, t, fs, renk, ek) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + r1(fs) + '" fill="' + (renk || "#1b1b1b") + '"' + (ek || "") + ">" + t + "</text>"; }
  function MR() { return AYAR.kaplamalar[S.kaplama].r; }   // [ana, parlak, gölge, delik]
  function kenarCizgi() { return S.kaplama === "beyaz" ? ' stroke="#b9bfc5" stroke-width=".5"' : ""; }
  // dekor (çesan, kubbe) rengi metal aksamdan bağımsız
  function MRD() { return AYAR.kaplamalar[S.dekorKaplama].r; }
  function dekorKenar() { return S.dekorKaplama === "beyaz" ? ' stroke="#b9bfc5" stroke-width=".5"' : ""; }
  // seçilen raf tipi + raf rengi
  function RF() {
    var r = AYAR.raflar[S.raf], c = AYAR.rafRenkleri[S.rafRenk], o = {};
    Object.keys(r).forEach(function (k) { o[k] = r[k]; });
    if (c.renk) { o.renk = c.renk; o.kenar = c.kenar; }
    return o;
  }

  // ---- PLAN (üstten)
  function planCiz(yer) {
    var n = S.duzen, GE = geo(), yon = GE.D, pts = GE.A.concat([GE.B[n - 1]]), uclar = GE.A.concat(GE.B), mr = MR(), md = MRD(), rf = RF();
    var xs = uclar.map(function (q) { return q[0]; }), ys = uclar.map(function (q) { return q[1]; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs), minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    if (n <= 2 || S.ayri) maxY = Math.max(maxY, 100);
    if (ORT && OG().length) { var sn = ORT.ortaSinir(OG(), { minX: minX, maxX: maxX, minY: minY, maxY: maxY }); minX = sn.minX; maxX = sn.maxX; minY = sn.minY; maxY = sn.maxY + 10; }
    if (S.kapi.duvar === 0 && n === 1) maxY = Math.max(maxY, S.kapi.g + 20);
    var gMax = S.engeller.reduce(function (m, e) { return e.tip === "girinti" && e.duvar < n ? Math.max(m, e.d) : m; }, 0);
    var span = Math.max(maxX - minX, maxY - minY, 200), fs = span / 26, kal = 6, pad = fs * 3.2 + gMax, s = "", ust = "";
    var z0;
    if (n === 4 && !S.ayri) s += poly(pts.slice(0, 4), "#fbfaf7");
    for (var k = 0; k < n; k++) {
      aktif(k); z0 = S.kulak + pf();
      var dv = S.duvarlar[k], d = yon[k], nr = [-d[1], d[0]], A = GE.A[k], B = GE.B[k];
      var P2 = (function (A, d, nr) { return function (t, z) { return [A[0] + d[0] * t + nr[0] * z, A[1] + d[1] * t + nr[1] * z]; }; })(A, d, nr);
      s += poly([A, B, [B[0] - nr[0] * kal, B[1] - nr[1] * kal], [A[0] - nr[0] * kal, A[1] - nr[1] * kal]], "#4a4f55");
      var dsr = 0, P2d = P2;
      duvarEngelleri(k).forEach(function (e) {
        var a = e.x, b = e.x + e.g;
        if (e.tip === "kapi") return;        // kapılar aşağıda çizilir
        if (e.tip === "girinti") {   // duvar geriye çekilir: duvar kalınlığı oraya taşınır
          var zemin = n === 4 ? "#fbfaf7" : "#f6f6f6";
          s += poly([P2d(a, 0.5), P2d(b, 0.5), P2d(b, -kal - 0.5), P2d(a, -kal - 0.5)], zemin);
          s += poly([P2d(a, 0), P2d(b, 0), P2d(b, -e.d), P2d(a, -e.d)], zemin);
          s += poly([P2d(a - kal, -e.d), P2d(b + kal, -e.d), P2d(b + kal, -e.d - kal), P2d(a - kal, -e.d - kal)], "#4a4f55");
          s += poly([P2d(a - kal, 0), P2d(a, 0), P2d(a, -e.d), P2d(a - kal, -e.d)], "#4a4f55");
          s += poly([P2d(b, 0), P2d(b + kal, 0), P2d(b + kal, -e.d), P2d(b, -e.d)], "#4a4f55");
        } else {
          s += poly([P2d(a, 0), P2d(b, 0), P2d(b, e.d), P2d(a, e.d)], e.tip === "kolon" ? "#8d9399" : "#b9c6cc", ' stroke="#5b6167" stroke-width="1"');
        }
      });
      yer[k].forEach(function (p) {
        var P2 = function (t2, z) { return P2d(t2, z + (p.zk || 0)); };   // girinti içindeki sistemler geride
        var kz = konumlar(p);
        kz.sistemler.forEach(function (u) {
          var a0 = u.x, a1 = u.x + u.g;
          var m = UP(u);
          if (cesanVar(dsr++)) s += line(P2(a0, S.kulak - 2)[0], P2(a0, S.kulak - 2)[1], P2(a1, S.kulak - 2)[0], P2(a1, S.kulak - 2)[1], md[0], 2, ' stroke-dasharray="3 2"');
          if (m.raf) s += poly([P2(a0, z0), P2(a1, z0), P2(a1, z0 + O.rafDerinlik), P2(a0, z0 + O.rafDerinlik)], rf.renk, ' stroke="' + rf.kenar + '" stroke-width="1"');
          if (m.ub1) s += line(P2(a0, z0 + O.ubKol)[0], P2(a0, z0 + O.ubKol)[1], P2(a1, z0 + O.ubKol)[0], P2(a1, z0 + O.ubKol)[1], mr[0], 2.4);
          if (m.ab1) s += line(P2(a0, z0 + O.abKol)[0], P2(a0, z0 + O.abKol)[1], P2(a1, z0 + O.abKol)[0], P2(a1, z0 + O.abKol)[1], mr[0], 1.6);
          // üstten görünümde en çok parçası olan (en üstteki) AB1 borusunun baston ve kancaları
          var ad0 = abDagit(u), ust = ad0.length ? ad0[ad0.length - 1] : null, tip = ust ? diz(ust.b, ust.k) : [];
          tip.forEach(function (tp, bj) {
            var bx = a0 + (a1 - a0) * (bj + 1) / (tip.length + 1);
            var m0 = P2(bx, z0 + O.abKol), m1 = P2(bx, z0 + O.abKol + (tp === "b" ? O.baston : O.kanca));
            s += line(m0[0], m0[1], m1[0], m1[1], mr[0], tp === "b" ? 2.4 : 1.2);
          });
        });
        kz.dikmeler.forEach(function (x) {
          if (serbest()) { var au = ayakUc(); s += line(P2(x + pf() / 2, au.arka)[0], P2(x + pf() / 2, au.arka)[1], P2(x + pf() / 2, au.on)[0], P2(x + pf() / 2, au.on)[1], mr[0], 2.4); }
          else s += line(P2(x + pf() / 2, 0)[0], P2(x + pf() / 2, 0)[1], P2(x + pf() / 2, S.kulak)[0], P2(x + pf() / 2, S.kulak)[1], "#6b7178", 1.4);
          var q = [P2(x, S.kulak), P2(x + pf(), S.kulak), P2(x + pf(), z0), P2(x, z0)];
          s += poly(q, mr[0], kenarCizgi());
        });
      });
      podyumlar(k).forEach(function (q) {
        var PD = AYAR.podyum, a = q.bas, b = q.son;
        s += poly([P2(a, 2), P2(b, 2), P2(b, PD.derinlik), P2(a, PD.derinlik)], "#e4dfd6", ' stroke="#b7afa3" stroke-width="1.2"');
        var mn = Math.max(1, Math.floor((b - a) / PD.mankenAralik));
        for (var j = 0; j < mn; j++) {
          var mc = P2(a + (b - a) * (j + 0.5) / mn, PD.derinlik / 2 + 2);
          s += '<ellipse cx="' + r1(mc[0]) + '" cy="' + r1(mc[1]) + '" rx="' + (d[0] ? 20 : 11) + '" ry="' + (d[0] ? 11 : 20) + '" fill="#f1eee9" stroke="#a9a298" stroke-width="1"/>';
          s += '<circle cx="' + r1(mc[0]) + '" cy="' + r1(mc[1]) + '" r="7" fill="#f8f6f2" stroke="#a9a298" stroke-width="1"/>';
        }
      });
      kapilar(k).forEach(function (kp) {
        var x0 = Math.max(0, Math.min(dv.w, kp.x)), g = Math.min(kp.g, dv.w - x0);
        if (g <= 0) return;
        var k0 = [A[0] + d[0] * x0, A[1] + d[1] * x0], k1 = [A[0] + d[0] * (x0 + g), A[1] + d[1] * (x0 + g)];
        s += poly([k0, k1, [k1[0] - nr[0] * (kal + 1), k1[1] - nr[1] * (kal + 1)], [k0[0] - nr[0] * (kal + 1), k0[1] - nr[1] * (kal + 1)]], "#f6f6f6");
        var uc = [k0[0] + nr[0] * g, k0[1] + nr[1] * g], sw = (d[0] * nr[1] - d[1] * nr[0]) > 0 ? 1 : 0;
        ust += line(k0[0], k0[1], uc[0], uc[1], "#2b6cb0", 2.2);
        ust += '<path d="M' + r1(uc[0]) + " " + r1(uc[1]) + " A " + r1(g) + " " + r1(g) + " 0 0 " + (1 - sw) + " " + r1(k1[0]) + " " + r1(k1[1]) + '" fill="none" stroke="#2b6cb0" stroke-width="1.2" stroke-dasharray="5 4"/>';
        var km = [(k0[0] + k1[0]) / 2 + nr[0] * g * 0.35, (k0[1] + k1[1]) / 2 + nr[1] * g * 0.35];
        ust += yazi(km[0], km[1], "Kapı " + cm(g), fs * 0.75, "#2b6cb0", ' text-anchor="middle" font-weight="700"');
      });
      var gd = duvarEngelleri(k).reduce(function (m, e) { return e.tip === "girinti" ? Math.max(m, e.d + kal) : m; }, 0);
      var mx = (A[0] + B[0]) / 2 - nr[0] * (kal + gd + fs * 1.1), my = (A[1] + B[1]) / 2 - nr[1] * (kal + gd + fs * 1.1);
      var dondur = d[0] === 0 ? ' transform="rotate(' + (d[1] > 0 ? 90 : -90) + " " + r1(mx) + " " + r1(my) + ')"' : "";
      s += yazi(mx, my + fs * 0.35, (k + 1) + ". duvar · " + cm(dv.w) + " cm", fs, "#1b1b1b", ' text-anchor="middle" font-weight="700"' + dondur);
    }
    if (ORT && OG().length) s += ORT.ortaPlan(OG(), { fs: fs, renk: "#f7f6f3", etiket: "#9aa1a8" });
    s += ust;
    var svg = $("mg-plan");
    svg.setAttribute("viewBox", [r1(minX - pad), r1(minY - pad), r1(maxX - minX + 2 * pad), r1(maxY - minY + 2 * pad)].join(" "));
    svg.innerHTML = s;
  }

  // bir ünitedeki UB1, AB1 ve rafların dikme üzerindeki yükseklikleri (etkin duvarın dikme boyuna göre)
  function yukseklikHesap(m) {
    var hAB = Math.max(40, S.boy - 22), hUB = Math.round(S.boy * 0.42), hRaf = Math.min(hAB - 25, hUB + 32);
    // aynı parçadan birden çok varsa (5 UB1, 5 raf) dikme boyunca eşit aralıkla dizilir
    function seviyeler(adet, alt, ust) { var l = []; for (var q = 0; q < adet; q++) l.push(adet === 1 ? ust : alt + (ust - alt) * q / (adet - 1)); return l; }
    function boruSeviye(adet, tek) {
      if (!adet) return [];
      if (adet === 1) return [tek];
      if (adet === 2) return [hUB, hAB];                       // çift askı: alt ve üst
      return seviyeler(adet, Math.max(30, S.boy * 0.2), S.boy - 20);
    }
    return {
      // raflı askıda (1 raf + 1 UB1) UB1 borusu rafın hemen altına gelir
      ub: m.raf === 1 && m.ub1 === 1 ? [hRaf - 6] : boruSeviye(m.ub1, hUB),
      ab: boruSeviye(m.ab1, hAB),
      raf: !m.raf ? [] : m.raf === 1 ? [hRaf] : seviyeler(m.raf, 12, S.boy - 25)
    };
  }

  // ---- DUVAR ÇİZİMİ (önden, derinlikli): F dikme, AB1 + baston, UB1, raf
  function ciz(svg, y, i, id) {
    aktif(i);
    var W = S.duvarlar[i].w, H = Math.max(S.tavan, S.taban + S.boy + (S.kubbe !== "yok" ? 65 : 0)), p = pf(), z0 = S.kulak + p, D = Math.max(z0 + onDerinlik(), kafes() ? S.kulak + kafesD() + 3 : 0, podyumlu(i) ? AYAR.podyum.derinlik + 5 : 0, duvarEngelleri(i).reduce(function (m, e) { return e.tip === "girinti" ? m : Math.max(m, e.d + 5); }, 0));
    var kx = 0.55, ky = 0.38, fs = Math.max(10, Math.min(W, 700) / 28), mr = MR(), md = MRD(), kd = dekorKenar(), rf = RF(), kc = kenarCizgi();
    var L0 = fs * 2.8, T = D * ky + fs * 1.2, floor = T + H + D * ky * 0, s = "";
    // pr: dikmeye göre yükseklik (C dikmede yerden taban kadar yukarıda), pa: yerden mutlak yükseklik
    function pr(x, h, z) { return [L0 + x + (D - z) * kx, floor - h - S.taban - (D - z) * ky]; }
    function pa(x, h, z) { return [L0 + x + (D - z) * kx, floor - h - (D - z) * ky]; }
    var yukseklikler = yukseklikHesap;
    s += "<defs>" +
      '<linearGradient id="mg-gm' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + mr[0] + '"/><stop offset=".5" stop-color="' + mr[1] + '"/><stop offset="1" stop-color="' + mr[0] + '"/></linearGradient>' +
      '<linearGradient id="mg-gy' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mr[1] + '"/><stop offset="1" stop-color="' + mr[0] + '"/></linearGradient>' +
      "</defs>";
    s += rect(pa(0, H, 0)[0], pa(0, H, 0)[1], W, H, "#f7f7f7", ' stroke="#e2e2e2"');
    s += poly([pa(0, 0, D), pa(W, 0, D), pa(W, 0, 0), pa(0, 0, 0)], "#e9e5df");
    s += line(pa(0, S.tavan, 0)[0], pa(0, S.tavan, 0)[1], pa(W, S.tavan, 0)[0], pa(W, S.tavan, 0)[1], "#b9bfc5", 1.2, ' stroke-dasharray="6 4"');
    s += yazi(pa(W, S.tavan, 0)[0] - 4, pa(W, S.tavan, 0)[1] - 4, "tavan " + cm(S.tavan) + " cm", fs * 0.65, "#999", ' text-anchor="end"');
    // köşe payı: önceki duvar köşeye kadar tam kullanıldığı için bu duvarın başından düşülen alan
    if (onceki(i) >= 0 && !podyumlu(i)) {
      var kp = Math.min(W, kosePayi());
      s += poly([pr(0, 0, 0), pr(kp, 0, 0), pr(kp, S.boy, 0), pr(0, S.boy, 0)], "#eeeeee", ' stroke="#d6d6d6" stroke-dasharray="4 3"');
      var kpm = pr(kp / 2, S.boy / 2, 0);
      s += yazi(kpm[0], kpm[1], "köşe " + cm(kp) + " cm", fs * 0.7, "#999", ' text-anchor="middle" transform="rotate(-90 ' + r1(kpm[0]) + " " + r1(kpm[1]) + ')"');
    }
    kapilar(i).forEach(function (kp) {
      var kx0 = Math.max(0, Math.min(W, kp.x)), kg = Math.min(kp.g, W - kx0), kh = Math.min(S.tavan, 210);
      if (kg <= 0) return;
      s += poly([pa(kx0, 0, 0), pa(kx0 + kg, 0, 0), pa(kx0 + kg, kh, 0), pa(kx0, kh, 0)], "#dce8f5", ' stroke="#2b6cb0" stroke-width="1.5"');
      var km = pa(kx0 + kg / 2, kh * 0.8, 0);
      s += yazi(km[0], km[1], "KAPI", fs * 0.75, "#2b6cb0", ' text-anchor="middle" font-weight="700"') + yazi(km[0], km[1] + fs * 0.9, cm(kg) + " cm", fs * 0.7, "#2b6cb0", ' text-anchor="middle" font-weight="700"');
    });
    // kolon, girinti ve diğer engeller
    duvarEngelleri(i).forEach(function (e) {
      var a = e.x, b = e.x + e.g, yaziH;
      if (e.tip === "kapi") return;
      if (e.tip === "girinti") {
        s += poly([pa(a, 0, 0), pa(b, 0, 0), pa(b, H, 0), pa(a, H, 0)], "#e9e6e0", ' stroke="#bdb6ab" stroke-dasharray="5 4"');
        yaziH = Math.min(H, S.tavan) - 12;
        var g1 = pa((a + b) / 2, yaziH, 0);
        s += yazi(g1[0], g1[1], "girinti " + cm(e.g) + " × " + cm(e.d) + " cm", fs * 0.65, "#8a8378", ' text-anchor="middle"');
        return;
      }
      if (e.tip === "ayna" && ORT) { s += ORT.svgAyna(e, pa, fs, poly, yazi); return; }
      if (e.tip === "esek" && ORT) { s += ORT.svgEsek(e, pa, fs, yazi); return; }
      var hh = e.tip === "kolon" ? Math.min(H, S.tavan) : Math.max(1, e.h || 0), on = e.tip === "kolon" ? "#c9ced3" : "#d5dee2", yan = e.tip === "kolon" ? "#a9b0b6" : "#b8c5cb";
      s += poly([pa(b, 0, e.d), pa(b, 0, 0), pa(b, hh, 0), pa(b, hh, e.d)], yan);
      s += poly([pa(a, hh, 0), pa(b, hh, 0), pa(b, hh, e.d), pa(a, hh, e.d)], yan);
      s += poly([pa(a, 0, e.d), pa(b, 0, e.d), pa(b, hh, e.d), pa(a, hh, e.d)], on, ' stroke="#8d949a" stroke-width=".8"');
      var e1 = pa((a + b) / 2, e.tip === "kolon" ? hh - 15 : hh - 8, e.d);
      s += yazi(e1[0], e1[1], (e.tip === "kolon" ? "kolon " : "engel ") + cm(e.g) + " × " + cm(e.d), fs * 0.6, "#4d545a", ' text-anchor="middle"');
    });
    // kapı duvarı: kapının iki yanına podyum ve cansız manken (görsel)
    podyumlar(i).forEach(function (q) {
      var PD = AYAR.podyum, a = q.bas + 3, b = q.son - 3, ph = PD.yukseklik, zd = PD.derinlik;
      s += poly([pa(a, ph, 2), pa(b, ph, 2), pa(b, ph, zd), pa(a, ph, zd)], "#eae6df", ' stroke="#c3bcb1" stroke-width=".6"');
      s += poly([pa(b, 0, zd), pa(b, 0, 2), pa(b, ph, 2), pa(b, ph, zd)], "#cfc8bd");
      s += poly([pa(a, 0, zd), pa(b, 0, zd), pa(b, ph, zd), pa(a, ph, zd)], "#ddd7ce", ' stroke="#c3bcb1" stroke-width=".6"');
      var mn = Math.max(1, Math.floor((b - a) / PD.mankenAralik));
      for (var j = 0; j < mn; j++) s += manken(a + (b - a) * (j + 0.5) / mn, ph, zd / 2 + 2);
    });
    function manken(cx, taban, z) {
      function m(x, h) { return pa(cx + x, taban + h, z); }
      function ayna(l) { return l.map(function (q) { return [-q[0], q[1]]; }); }
      function sekil(l, ek) { return poly(l.map(function (q) { return m(q[0], q[1]); }), "#efece7", ' stroke="#ada69c" stroke-width=".8"' + (ek || "")); }
      var bacak = [[-12, 3], [-2, 3], [-1.5, 92], [-14, 92]], kol = [[-21, 146], [-26, 141], [-30, 98], [-25, 97], [-19, 132]];
      var o = "";
      var e = m(0, 1); o += '<ellipse cx="' + r1(e[0]) + '" cy="' + r1(e[1]) + '" rx="17" ry="4" fill="#9c968d"/>';
      o += sekil(bacak) + sekil(ayna(bacak));
      o += sekil([[-15, 90], [15, 90], [17, 118], [23, 147], [-23, 147], [-17, 118]]);
      o += sekil(kol) + sekil(ayna(kol));
      o += sekil([[-4, 146], [4, 146], [4, 155], [-4, 155]]);
      var hd = m(0, 166); o += '<ellipse cx="' + r1(hd[0]) + '" cy="' + r1(hd[1]) + '" rx="9" ry="11.5" fill="#f4f1ec" stroke="#ada69c" stroke-width=".8"/>';
      return o;
    }
    var sistemler = [], dikmeler = [], ciftler = [];
    var sira = 0;
    y.forEach(function (pp, pi) { var kz = konumlar(pp); kz.sistemler.forEach(function (u) { u.p = pi; u.no = ++sira; }); sistemler = sistemler.concat(kz.sistemler); dikmeler = dikmeler.concat(kz.dikmeler); for (var dj = 1; dj < kz.dikmeler.length; dj++) ciftler.push([kz.dikmeler[dj - 1], kz.dikmeler[dj]]); });
    // çesan arkalık paneller: dikmelerin arkasında, duvarın önünde; çerçeve + tel örgü (baklava ya da 5x5 kare)
    if (S.cesan !== "yok") {
      var dA = AYAR.cesanlar[S.cesan], dz = Math.max(1, S.kulak - 2), dH0 = dA.alt, dH1 = Math.max(dH0 + 20, S.boy - dA.ust), cr = dA.cerceve;
      s += '<defs><pattern id="mg-bk' + id + '" patternUnits="userSpaceOnUse" ' + (dA.desen === "kare"
        ? 'width="5" height="5"><path d="M0 0 H5 M0 0 V5" fill="none" stroke="' + md[0] + '" stroke-width=".55"/>'
        : 'width="7" height="14"><path d="M3.5 0 L7 7 L3.5 14 L0 7 Z" fill="none" stroke="' + md[0] + '" stroke-width=".9"/>') + "</pattern></defs>";
      sistemler.forEach(function (u) {
        if (!cesanVar(u.no - 1)) return;
        var q0 = pr(u.x, dH1, dz), q1 = pr(u.x + u.g, dH0, dz), w = q1[0] - q0[0], h = q1[1] - q0[1];
        s += rect(q0[0], q0[1], w, h, md[0], kd);
        s += rect(q0[0] + cr, q0[1] + cr, w - 2 * cr, h - 2 * cr, S.dekorKaplama === "beyaz" ? "#d9d6d0" : "#efece6");
        s += rect(q0[0] + cr, q0[1] + cr, w - 2 * cr, h - 2 * cr, "url(#mg-bk" + id + ")");
      });
    }
    // C dikmenin altındaki boş alan (dolap / çekmece için)
    if (S.taban && dikmeler.length) {
      var t0 = pa(dikmeler[0], S.taban, 0), t1 = pa(dikmeler[dikmeler.length - 1] + p, S.taban, 0);
      s += line(t0[0], t0[1], t1[0], t1[1], "#b9bfc5", 1, ' stroke-dasharray="5 4"');
      var tm = pa((dikmeler[0] + dikmeler[dikmeler.length - 1]) / 2, S.taban / 2, 0);
      s += yazi(tm[0], tm[1], "yerden " + S.taban + " cm · dolap / çekmece alanı", fs * 0.7, "#999", ' text-anchor="middle"');
    }
    // kulaklar (duvara bağlantı): F dikmede iki küçük kulak, C dikmede üst ve alt uçta duvara giden kollar
    if (kafes()) {   // kafes: arka alt-üst profiller, yan çerçevelerin alt-üst derinlik profilleri
      var zA = S.kulak, zF = S.kulak + kafesD();
      ciftler.forEach(function (c2) {
        [0, S.boy - p].forEach(function (h) {
          s += poly([pr(c2[0] + p, h + p, zA), pr(c2[1], h + p, zA), pr(c2[1], h + p, zA + p), pr(c2[0] + p, h + p, zA + p)], mr[1], kc);
          s += poly([pr(c2[0] + p, h + p, zA + p), pr(c2[1], h + p, zA + p), pr(c2[1], h, zA + p), pr(c2[0] + p, h, zA + p)], mr[0], kc);
        });
      });
      dikmeler.forEach(function (x) {
        [0, S.boy - p].forEach(function (h) {
          s += poly([pr(x, h + p, zA), pr(x + p, h + p, zA), pr(x + p, h + p, zF), pr(x, h + p, zF)], mr[1], kc);
          s += poly([pr(x + p, h + p, zA), pr(x + p, h + p, zF), pr(x + p, h, zF), pr(x + p, h, zA)], mr[2], kc);
        });
      });
    }
    if (serbest()) {   // L / T ayak: dikmeler arasında alt ve üst bağlantı profilleri (dikmenin arka yüzünde)
      var BG = AYAR.baglanti, bk = BG.kalinlik;
      ciftler.forEach(function (c2) {
        [BG.alt, S.boy - bk / 2 - 2].forEach(function (h) {
          var a = c2[0] + p, b = c2[1], zb = S.kulak + p * 0.3;
          s += poly([pr(a, h + bk / 2, zb), pr(b, h + bk / 2, zb), pr(b, h + bk / 2, zb + p * 0.4), pr(a, h + bk / 2, zb + p * 0.4)], mr[1], kc);
          s += poly([pr(a, h + bk / 2, zb + p * 0.4), pr(b, h + bk / 2, zb + p * 0.4), pr(b, h - bk / 2, zb + p * 0.4), pr(a, h - bk / 2, zb + p * 0.4)], mr[0], kc);
        });
      });
    }
    dikmeler.forEach(function (x) {
      if (serbest()) {   // ayak: zeminde dikmeden öne (T ayakta arkaya da) uzanan kutu profil
        var au = ayakUc(), ah = 4;
        s += poly([pr(x, ah, au.arka), pr(x + p, ah, au.arka), pr(x + p, ah, au.on), pr(x, ah, au.on)], mr[1], kc);
        s += poly([pr(x + p, ah, au.on), pr(x + p, ah, au.arka), pr(x + p, 0, au.arka), pr(x + p, 0, au.on)], mr[2], kc);
        s += poly([pr(x, ah, au.on), pr(x + p, ah, au.on), pr(x + p, 0, au.on), pr(x, 0, au.on)], mr[0], kc);
        [au.on - 4, au.arka + 4].forEach(function (zz, ii) { if (ii && !AYAR.dikmeler[S.tip].ayakArka) return; var ap = pr(x + p / 2, 0, zz); s += rect(ap[0] - 2.5, ap[1], 5, 1.8, "#2b2d30"); });
        return;
      }
      if (bf() || kafes()) return;   // bükümlü: duvar bağlantısı dikmenin kendi büküm ucunda (aşağıda)
      if (yt()) {   // yer-tavan: zemine ve tavana vidalanan taban plakaları
        var tv = S.tavan, pw = p + 4;
        s += poly([pa(x - 2, 0, z0 + 2), pa(x - 2 + pw, 0, z0 + 2), pa(x - 2 + pw, 0, S.kulak - 2), pa(x - 2, 0, S.kulak - 2)], mr[2], kc);
        s += poly([pa(x - 2, 1.2, z0 + 2), pa(x - 2 + pw, 1.2, z0 + 2), pa(x - 2 + pw, 0, z0 + 2), pa(x - 2, 0, z0 + 2)], mr[0], kc);
        s += poly([pa(x - 2, tv, z0 + 2), pa(x - 2 + pw, tv, z0 + 2), pa(x - 2 + pw, tv, S.kulak - 2), pa(x - 2, tv, S.kulak - 2)], mr[2], kc);
        s += poly([pa(x - 2, tv, z0 + 2), pa(x - 2 + pw, tv, z0 + 2), pa(x - 2 + pw, tv - 1.2, z0 + 2), pa(x - 2, tv - 1.2, z0 + 2)], mr[0], kc);
        return;
      }
      if (S.tip === "C") {
        [S.boy - p, 0].forEach(function (h) {
          s += poly([pr(x, h, z0), pr(x + p, h, z0), pr(x + p, h, 0), pr(x, h, 0)], mr[2]);
          s += poly([pr(x, h + p, z0 - p), pr(x + p, h + p, z0 - p), pr(x + p, h + p, 0), pr(x, h + p, 0)], mr[1], kc);
          s += poly([pr(x + p, h, z0 - p), pr(x + p, h + p, z0 - p), pr(x + p, h + p, 0), pr(x + p, h, 0)], mr[0], kc);
          var pl = pr(x + p / 2, h + p / 2 - 4, 0); s += rect(pl[0] - 4, pl[1] - 8, 8, 12, "#2b2d30", ' rx="1.5"');
        });
        return;
      }
      [S.boy - 4, Math.max(8, S.boy * 0.12)].forEach(function (h) {
        s += poly([pr(x, h, z0 - p), pr(x + p, h, z0 - p), pr(x + p, h, 0), pr(x, h, 0)], mr[2]);
        var pl = pr(x + p / 2, h + 3, 0); s += rect(pl[0] - 4, pl[1], 8, 8, "#2b2d30", ' rx="1.5"');
      });
    });
    // dikmeler (F ya da C: önden görünen dikey profil aynı)
    dikmeler.forEach(function (x) {
      if (bf()) {   // yuvarlak boru: zeminden yukarı, üstte çeyrek daire bükümle duvara
        var R = bukumR(), zc = S.kulak + p / 2, yol = [pr(x + p / 2, 0, zc)], t;
        for (t = 0; t <= 16; t++) { var aa = t / 16 * Math.PI / 2; yol.push(pr(x + p / 2, S.boy - R + R * Math.sin(aa), R * Math.cos(aa))); }
        var dd = "M" + yol.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join(" L");
        s += '<path d="' + dd + '" fill="none" stroke="' + mr[2] + '" stroke-width="' + r1(p) + '" stroke-linejoin="round"/>';
        s += '<path d="' + dd + '" fill="none" stroke="' + mr[0] + '" stroke-width="' + r1(p * 0.7) + '" stroke-linejoin="round"/>';
        s += '<path d="' + dd + '" fill="none" stroke="' + mr[1] + '" stroke-width="' + r1(p * 0.22) + '" stroke-linejoin="round" opacity=".8"/>';
        var fl = pr(x + p / 2, S.boy, 0); s += '<ellipse cx="' + r1(fl[0]) + '" cy="' + r1(fl[1]) + '" rx="' + r1(p * 0.9) + '" ry="' + r1(p * 0.9) + '" fill="' + mr[0] + '" stroke="' + mr[2] + '" stroke-width=".6"/>';
        var ay = pr(x + p / 2, 0, zc); s += '<ellipse cx="' + r1(ay[0]) + '" cy="' + r1(ay[1]) + '" rx="' + r1(p * 0.75) + '" ry="' + r1(p * 0.3) + '" fill="#2b2d30"/>';
        return;
      }
      var db = dkBoy();
      s += poly([pr(x + p, 0, z0), pr(x + p, 0, S.kulak), pr(x + p, db, S.kulak), pr(x + p, db, z0)], mr[2]);
      s += poly([pr(x, 0, z0), pr(x + p, 0, z0), pr(x + p, db, z0), pr(x, db, z0)], "url(#mg-gm" + id + ")", kc);
      for (var h = 6; h < db - 4; h += 5) {
        var hp = pr(x, h, z0);
        s += rect(hp[0] + p * 0.2, hp[1] - 2.6, Math.max(0.6, p * 0.18), 2.6, mr[3], ' rx=".3"');
        s += rect(hp[0] + p * 0.62, hp[1] - 2.6, Math.max(0.6, p * 0.18), 2.6, mr[3], ' rx=".3"');
      }
    });
    function boru(x0, x1, h, kol) {   // kollar dikmeden öne, boru kolların ucunda (10x30 profil)
      var zf = z0 + kol, ust = h + 1.5, alt = h - 1.5;
      [x0, x1 - 1].forEach(function (x) {
        s += poly([pr(x, ust, z0), pr(x, ust, zf), pr(x, alt, zf), pr(x, alt, z0)], mr[2]);
        s += poly([pr(x, ust, z0), pr(x + 1, ust, z0), pr(x + 1, ust, zf), pr(x, ust, zf)], mr[1]);
      });
      s += poly([pr(x0, ust, zf), pr(x1, ust, zf), pr(x1, ust, zf - 1), pr(x0, ust, zf - 1)], mr[1]);
      s += poly([pr(x0, ust, zf), pr(x1, ust, zf), pr(x1, alt, zf), pr(x0, alt, zf)], "url(#mg-gy" + id + ")", kc);
    }
    sistemler.forEach(function (u) {
      var x0 = u.x, x1 = u.x + u.g, m = MP(u), yk = yukseklikler(m), rafH = yk.raf.slice(), ubH = yk.ub;
      if (S.ustRaf) { rafH.push(S.boy - 3); m.raf += 1; }        // isteğe bağlı: dikmelerin en üstüne ekstra raf
      // raf kolları ve raflar
      // üstten bakışlı çizimde yukarıdaki parça alttakini örter: UB1 ve raflar aşağıdan yukarı sırayla çizilir
      var katlar = [];
      if (m.raf) rafH.forEach(function (h) { katlar.push({ h: h + 0.5, raf: true }); });
      if (m.ub1) ubH.forEach(function (h) { katlar.push({ h: h, raf: false }); });
      katlar.sort(function (a, b) { return a.h - b.h; });
      katlar.forEach(function (kt) {
        if (!kt.raf) { boru(x0, x1, kt.h, O.ubKol); return; }
        var hR = kt.h - 0.5;
        [x0 + 2, x1 - 3].forEach(function (x) {
          s += poly([pr(x, hR, z0), pr(x, hR, z0 + O.rafDerinlik - 3), pr(x, hR - 2, z0 + O.rafDerinlik - 3), pr(x, hR - 12, z0)], mr[0], kc);
        });
        var rk = rf.kalinlik;
        s += poly([pr(x0, hR + rk, z0), pr(x1, hR + rk, z0), pr(x1, hR + rk, z0 + O.rafDerinlik), pr(x0, hR + rk, z0 + O.rafDerinlik)], rf.renk, ' stroke="' + rf.kenar + '" stroke-width=".5"');
        s += poly([pr(x0, hR + rk, z0 + O.rafDerinlik), pr(x1, hR + rk, z0 + O.rafDerinlik), pr(x1, hR, z0 + O.rafDerinlik), pr(x0, hR, z0 + O.rafDerinlik)], rf.kenar);
        if (rf.siper) {        // siper: rafın ön kenarında yukarı kalkık şerit
          var zs = z0 + O.rafDerinlik, hs = hR + rk + rf.siper;
          s += poly([pr(x0, hs, zs - 1), pr(x1, hs, zs - 1), pr(x1, hs, zs), pr(x0, hs, zs)], rf.renk, ' stroke="' + rf.kenar + '" stroke-width=".4"');
          s += poly([pr(x0, hs, zs), pr(x1, hs, zs), pr(x1, hR + rk, zs), pr(x0, hR + rk, zs)], rf.kenar);
        }
      });
      // AB1 (kısa kollu, üstte)
      // AB1 boruları ve üzerlerindeki bastonlar (AB1 boyunca eşit aralıkla öne doğru)
      var dag = abDagit(u);
      yk.ab.forEach(function (hA, ai) {
        boru(x0, x1, hA, O.abKol);
        var tip = diz(dag[ai].b, dag[ai].k), za = z0 + O.abKol;
        tip.forEach(function (tp, bj) {
          var xm = x0 + (x1 - x0) * (bj + 1) / (tip.length + 1) - 1.5;
          if (tp === "b") {        // baston: düz, 35 cm, ucunda topuz
            var zb = za + O.baston;
            s += poly([pr(xm, hA + 1.5, za), pr(xm, hA + 1.5, zb), pr(xm, hA - 1.5, zb), pr(xm, hA - 1.5, za)], mr[2]);
            s += poly([pr(xm, hA + 1.5, za), pr(xm + 1, hA + 1.5, za), pr(xm + 1, hA + 1.5, zb), pr(xm, hA + 1.5, zb)], mr[1]);
            var uc = pr(xm, hA + 3, zb); s += rect(uc[0] - 0.6, uc[1], 2.2, 6, mr[0], kc);
          } else {                 // kanca: AB1 profilini üstten saran U kelepçe + öne uzanan ince tel, ucu yukarı kıvrık
            var xk = xm, kg = 3, zk = za + O.kanca, dus = 3;
            // kelepçe: profilin üstü ve önü (profil 3 cm yüksek, kelepçe biraz daha geniş)
            s += poly([pr(xk, hA + 2, za - 2.5), pr(xk + kg, hA + 2, za - 2.5), pr(xk + kg, hA + 2, za + 0.6), pr(xk, hA + 2, za + 0.6)], mr[1], kc);
            s += poly([pr(xk, hA + 2, za + 0.6), pr(xk + kg, hA + 2, za + 0.6), pr(xk + kg, hA - 2.2, za + 0.6), pr(xk, hA - 2.2, za + 0.6)], mr[0], kc);
            // tel: kelepçenin önünden öne doğru hafif aşağı iner, uçta yukarı kıvrılır
            var t0 = pr(xk + kg / 2, hA - 0.6, za + 0.6), t1 = pr(xk + kg / 2, hA - 0.6 - dus, zk), t2 = pr(xk + kg / 2, hA - dus + 2.6, zk + 3);
            s += '<polyline points="' + [t0, t1, t2].map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="none" stroke="' + mr[0] + '" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>';
            s += line(t0[0], t0[1] - 0.3, t1[0], t1[1] - 0.3, mr[1], 0.35, ' stroke-linecap="round"');
          }
        });
      });
    });
    // kubbe: iki yanı dikmelerin üst ucuna takılan, ünite genişliğinde yassı lama kemer
    if (S.kubbe !== "yok") sistemler.forEach(function (u) {
      if (!kubbeVar(u.no - 1)) return;
      var yr = (u.g - 4) / 2, hb = S.boy - AYAR.kubbe.bacak, hm = S.boy - 5;
      var a = pr(u.x + 2, hb, z0 + 1), b = pr(u.x + 2, hm, z0 + 1), c2 = pr(u.x + u.g - 2, hm, z0 + 1), d2 = pr(u.x + u.g - 2, hb, z0 + 1);
      var yol = "M" + r1(a[0]) + " " + r1(a[1]) + " L" + r1(b[0]) + " " + r1(b[1]) + " A" + r1(yr) + " " + r1(yr) + " 0 0 1 " + r1(c2[0]) + " " + r1(c2[1]) + " L" + r1(d2[0]) + " " + r1(d2[1]);
      s += '<path d="' + yol + '" fill="none" stroke="' + md[2] + '" stroke-width="4.5"/>';
      s += '<path d="' + yol + '" fill="none" stroke="' + md[0] + '" stroke-width="3.2"' + "/>";
    });
    // ölçüler
    var dimY = floor + fs * 1.4;
    sistemler.forEach(function (u) { s += yazi(pr(u.x + u.g / 2, 0, D)[0], dimY, u.g, fs, "#1b1b1b", ' text-anchor="middle" font-weight="700"'); });
    // üniteye tıklayınca model menüsü açılır: her ünitenin üstüne görünmez bir alan
    sistemler.forEach(function (u) {
      var a0 = pr(u.x, S.boy, D), a1 = pr(u.x + u.g, 0, z0);
      s += '<rect class="mg-hit" data-i="' + i + '" data-p="' + u.p + '" data-u="' + u.k + '" x="' + r1(a0[0]) + '" y="' + r1(a0[1]) + '" width="' + r1(a1[0] - a0[0]) + '" height="' + r1(a1[1] - a0[1]) + '" fill="#e2701f" fill-opacity="0" rx="4"><title>' + u.g + " cm · " + AYAR.modeller[u.m].ad + " (değiştirmek için tıklayın)</title></rect>";
      var no = pr(u.x + u.g / 2, S.boy + (kubbeVar(u.no - 1) ? u.g / 2 + 6 : 6), z0);
      s += '<circle cx="' + r1(no[0]) + '" cy="' + r1(no[1] - fs * 0.35) + '" r="' + r1(fs * 0.55) + '" fill="#e2701f"/>' + yazi(no[0], no[1], u.no, fs * 0.65, "#fff", ' text-anchor="middle" font-weight="700"');
    });
    var dy2 = dimY + fs * 0.9, a = pr(0, 0, D)[0], b = pr(W, 0, D)[0];
    s += line(a, dy2, b, dy2, "#999", r1(fs / 14));
    s += yazi((a + b) / 2, dy2 + fs * 1.05, (i + 1) + ". duvar " + cm(W) + " cm", fs * 0.8, "#666", ' text-anchor="middle"');
    if (kafes()) {   // kafesin ön çerçevesi: ön dikmeler ve ön alt-üst profiller (ünitelerin önünde)
      var zF2 = S.kulak + kafesD();
      ciftler.forEach(function (c2) {
        [0, S.boy - p].forEach(function (h) {
          s += poly([pr(c2[0] + p, h + p, zF2 - p), pr(c2[1], h + p, zF2 - p), pr(c2[1], h + p, zF2), pr(c2[0] + p, h + p, zF2)], mr[1], kc);
          s += poly([pr(c2[0] + p, h + p, zF2), pr(c2[1], h + p, zF2), pr(c2[1], h, zF2), pr(c2[0] + p, h, zF2)], "url(#mg-gy" + id + ")", kc);
        });
      });
      dikmeler.forEach(function (x) {
        s += poly([pr(x + p, 0, zF2), pr(x + p, 0, zF2 - p), pr(x + p, S.boy, zF2 - p), pr(x + p, S.boy, zF2)], mr[2], kc);
        s += poly([pr(x, 0, zF2), pr(x + p, 0, zF2), pr(x + p, S.boy, zF2), pr(x, S.boy, zF2)], "url(#mg-gm" + id + ")", kc);
        s += poly([pr(x, S.boy, zF2 - p), pr(x + p, S.boy, zF2 - p), pr(x + p, S.boy, zF2), pr(x, S.boy, zF2)], mr[1], kc);
      });
    }
    if (dikmeler.length) {
      var hx = fs * 1.6, ht = pr(0, dkBoy(), D)[1], hb = pr(0, 0, D)[1];
      s += line(hx, ht, hx, hb, "#e2701f", r1(fs / 10));
      s += yazi(hx - fs * 0.35, (ht + hb) / 2, (yt() ? "yer-tavan dikme " + cm(dkBoy()) : AYAR.dikmeler[S.tip].ad + " " + cm(S.boy)) + " cm", fs * 0.8, "#e2701f", ' text-anchor="middle" font-weight="700" transform="rotate(-90 ' + r1(hx - fs * 0.35) + " " + r1((ht + hb) / 2) + ')"');
    }
    svg.setAttribute("viewBox", "0 0 " + r1(L0 + W + D * kx + fs * 2) + " " + r1(dy2 + fs * 1.6));
    svg.innerHTML = s;
  }

  // ---- giriş alanları
  function duvarKutulari() {
    var html = "";
    for (var i = 0; i < S.duzen; i++) {
      html += '<div class="mg-dg"><h4>' + (i + 1) + '. Duvar</h4><div class="mg-g">' +
        '<label class="mg-f">Duvar uzunluğu (cm)<input type="number" inputmode="numeric" min="0" data-dw="' + i + '" value="' + S.duvarlar[i].w + '"></label>' +
        '<label class="mg-f">Dikme sistemi<select data-dt="' + i + '">' + DT().map(function (tp) {
          var A = AYAR.dikmeler[tp];
          return '<option value="' + tp + '"' + (S.duvarlar[i].tip === tp ? " selected" : "") + ">" + A.ad + (A.taban ? " (yerden " + A.taban + " cm)" : "") + "</option>";
        }).join("") + "</select></label></div></div>";
    }
    var kapiOpt = '<option value="-1"' + (S.kapi.duvar < 0 ? " selected" : "") + ">Kapı yok / sistem olmayan tarafta</option>";
    for (var j = 0; j < S.duzen; j++) kapiOpt += '<option value="' + j + '"' + (S.kapi.duvar === j ? " selected" : "") + ">" + (j + 1) + ". duvarda</option>";
    html += '<div class="mg-dg"><h4>Kapı</h4><div class="mg-g">' +
      '<label class="mg-f">Kapı nerede?<select id="mg-kd">' + kapiOpt + "</select></label>" +
      '<label class="mg-f">Kapı genişliği (cm)<input type="number" inputmode="numeric" min="0" id="mg-kg" value="' + S.kapi.g + '"></label>' +
      '<label class="mg-f">Duvarın başından kapıya (cm)<input type="number" inputmode="numeric" min="0" id="mg-kx" value="' + S.kapi.x + '"></label>' +
      '</div><label class="mg-o' + (S.podyum ? " on" : "") + '" style="margin-top:10px"><input type="checkbox" id="mg-pd"' + (S.podyum ? " checked" : "") + '><span class="ic"><b>Kapının yanlarına manken podyumu</b><span>İsteğe bağlı. Seçilirse kapının olduğu duvara raf sistemi kurulmaz, kapının iki yanına podyum ve cansız manken konur.</span></span></label>' +
      '<p class="mg-n">Podyum seçilmezse sistemler kapının iki yanına dizilir (kapıdan bırakılan boşluk 3. adımda). Duvarın başı, plandaki ok yönüne göre duvarın ilk ucudur (1. duvarda sol uç).</p></div>';
    html += '<div class="mg-dg"><h4>Ek kapı, kolon, girinti ve engeller</h4>' + S.engeller.map(function (e, j) {
      var duvarOpt = "";
      for (var q = 0; q < S.duzen; q++) duvarOpt += '<option value="' + q + '"' + (e.duvar === q ? " selected" : "") + ">" + (q + 1) + ". duvar</option>";
      return '<div class="mg-eg"><div class="mg-g">' +
        '<label class="mg-f">Ne var?<select data-eg="' + j + '|tip">' + Object.keys(AYAR.engelTipleri).map(function (k) { return '<option value="' + k + '"' + (e.tip === k ? " selected" : "") + ">" + AYAR.engelTipleri[k].ad + "</option>"; }).join("") + "</select></label>" +
        '<label class="mg-f">Hangi duvarda?<select data-eg="' + j + '|duvar">' + duvarOpt + "</select></label>" +
        '<label class="mg-f">Duvarın başından (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + j + '|x" value="' + e.x + '"></label>' +
        '<label class="mg-f">Genişlik (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + j + '|g" value="' + e.g + '"></label>' +
        (e.tip === "kapi" ? "" : '<label class="mg-f">' + (e.tip === "girinti" ? "Derinlik: duvardan içeri (cm)" : "Derinlik: duvardan dışarı (cm)") + '<input type="number" inputmode="numeric" min="0" data-eg="' + j + '|d" value="' + e.d + '"></label>') +
        (yuksekli(e.tip) ? '<label class="mg-f">Yükseklik (cm)<input type="number" inputmode="numeric" min="0" data-eg="' + j + '|h" value="' + e.h + '"></label>' : "") +
        '</div><button type="button" class="mg-sil" data-egsil="' + j + '">Kaldır</button></div>';
    }).join("") +
      '<button type="button" class="mg-ekle" id="mg-egekle">+ Ek kapı, kolon, girinti, eşek askılık, ayna veya engel ekle</button>' +
      '<p class="mg-n">Aynı duvara ya da başka duvarlara ikinci bir kapı için "Ne var?" kısmından <b>Ek kapı</b> seçin; ek kapıların iki yanında da kapı boşluğu bırakılır. Kolon, engel, eşek askılık ve aynanın önüne sistem kurulmaz, sistemler iki yanına dizilir. Girintinin içine ayrı sistem kurulur.</p></div>';
    if (ORT) html += '<div class="mg-dg"><h4>Orta alan: orta reyon ve eşek askılık</h4>' + ORT.ortaForm("mg", S.orta) +
      '<p class="mg-n">Mağazanın ortasına konacak orta reyon ve eşek askılıklar. Konum, 1. duvarın başından ve 1. duvardan ölçülür (plandaki sol üst köşe). Fiyatlarını teklifte bildiririz.</p></div>';
    $("mg-dw").innerHTML = html;
  }
  function modelIkon(k) {
    var p = AYAR.modeller[k].parca, s = '<rect x="18" y="6" width="5" height="76" fill="#1f2023"/><rect x="87" y="6" width="5" height="76" fill="#1f2023"/>';
    var cizgi = function (y, c, h) { return '<rect x="23" y="' + y + '" width="64" height="' + h + '" fill="' + c + '"/>'; };
    if (p.ab1) {
      var abY = p.ab1 === 1 ? [14] : p.ab1 === 2 ? [14, 52] : [12, 27, 42, 57, 72], dg = abDagit(k, false);
      abY.forEach(function (y, ai) {
        s += cizgi(y, "#1f2023", 3);
        var tip = diz(dg[ai].b, dg[ai].k);
        tip.forEach(function (tp, b) {
          var x = Math.round(23 + 64 * (b + 1) / (tip.length + 1) - 1);
          s += tp === "b" ? '<rect x="' + x + '" y="' + y + '" width="3" height="' + (p.ab1 > 2 ? 7 : 10) + '" fill="#1f2023"/>'
            : '<rect x="' + (x + 1) + '" y="' + y + '" width="1.5" height="6" fill="#555"/>';
        });
      });
    }
    if (p.ub1 === 1) s += cizgi(52, "#1f2023", 3);
    if (p.ub1 === 2) s += cizgi(14, "#1f2023", 3) + cizgi(52, "#1f2023", 3);
    if (p.ub1 > 2) for (var i = 0; i < p.ub1; i++) s += cizgi(14 + i * 15, "#1f2023", 3);
    if (p.raf === 1) s += cizgi(38, "#d6c9b1", 4);
    if (p.raf > 1) for (var j = 0; j < p.raf; j++) s += cizgi(12 + j * 16, "#d6c9b1", 4);
    return '<svg viewBox="0 0 110 88" aria-hidden="true">' + s + "</svg>";
  }
  function modelSecimi() {
    $("mg-ms").innerHTML = Object.keys(AYAR.modeller).map(function (k, i) {
      var m = AYAR.modeller[k];
      return '<label class="mg-m' + (S.model === k ? " on" : "") + '"><input type="radio" name="mg-md" value="' + k + '"' + (S.model === k ? " checked" : "") + ">" + modelIkon(k) + "<b>" + (i + 1) + ". " + m.ad + "</b><span>2 dikme + " + m.ac + "</span></label>";
    }).join("");
  }
  function kaplamaCipleri(kutu, ad, secili) {
    $(kutu).innerHTML = Object.keys(AYAR.kaplamalar).map(function (k) {
      var kp = AYAR.kaplamalar[k], ek = kp.carpan > 1 ? " <small>+%" + Math.round((kp.carpan - 1) * 100) + "</small>" : "";
      return '<label class="' + (secili === k ? "on" : "") + '"><input type="radio" name="' + ad + '" value="' + k + '"' + (secili === k ? " checked" : "") + '><i style="background:linear-gradient(135deg,' + kp.r[0] + "," + kp.r[1] + "," + kp.r[0] + ')"></i>' + kp.ad + ek + "</label>";
    }).join("");
  }
  function kaplamaSecimi() {
    kaplamaCipleri("mg-kp", "mg-kp", S.kaplama);
    kaplamaCipleri("mg-dr", "mg-dkp", S.dekorKaplama);
    var rf = AYAR.raflar[S.raf];
    $("mg-rr").innerHTML = Object.keys(AYAR.rafRenkleri).map(function (k) {
      var c = AYAR.rafRenkleri[k], renk = c.renk || rf.renk, kenar = c.kenar || rf.kenar;
      return '<label class="' + (S.rafRenk === k ? "on" : "") + '"><input type="radio" name="mg-rr" value="' + k + '"' + (S.rafRenk === k ? " checked" : "") + '><i style="background:' + renk + ";border-color:" + kenar + '"></i>' + c.ad + (k === "dogal" ? " <small>(" + rf.ad + ")</small>" : "") + "</label>";
    }).join("");
  }

  function modelSec(i, pi, k, secili) {
    return '<select data-i="' + i + '" data-p="' + pi + '" data-u="' + k + '" aria-label="Ünite modeli">' + Object.keys(AYAR.modeller).map(function (m, j) {
      return '<option value="' + m + '"' + (m === secili ? " selected" : "") + ">" + (j + 1) + ". " + AYAR.modeller[m].ad + "</option>";
    }).join("") + "</select>";
  }
  function guncelle() {
    var kU = kapiDuzelt();
    var yer = tumYerlesim();
    if (!S.yer) S.yer = yer.map(function (d) { return d.map(function (p) { return p.u.map(function (u) { return u.oz ? { g: u.g, m: u.m, oz: u.oz } : { g: u.g, m: u.m }; }); }); });
    yer = tumYerlesim();
    var uyari = kU.concat(ortaYerlestir());
    planCiz(yer);
    kullanilan().forEach(function (tp) {
      if (S.dikme[tp].boy + AYAR.dikmeler[tp].taban > S.tavan - (AYAR.dikmeler[tp].yerTavan ? 10 : 0)) uyari.push(AYAR.dikmeler[tp].ad + (AYAR.dikmeler[tp].taban ? " (yerden " + AYAR.dikmeler[tp].taban + " cm ile birlikte)" : "") + " tavan yüksekliğini aşıyor.");
    });
    DT().forEach(function (tp) { $("mg-dk" + tp).style.display = kullanilan().indexOf(tp) >= 0 ? "" : "none"; });
    S.engeller.forEach(function (e, j) {
      if (e.duvar < S.duzen && e.x + e.g > S.duvarlar[e.duvar].w) uyari.push((j + 1) + ". engel (" + AYAR.engelTipleri[e.tip].ad + ") duvarın dışına taşıyor; konumunu ve genişliğini kontrol edin.");
    });
    if (S.kapi.duvar >= 0 && S.kapi.x + S.kapi.g > S.duvarlar[S.kapi.duvar].w) uyari.push("Kapı duvarın dışına taşıyor; kapı konumunu ve genişliğini kontrol edin.");
    var ws = $("mg-ws");
    ws.innerHTML = uyari.map(function (u) { return '<p class="mg-n mg-w">' + u + "</p>"; }).join("") + yer.map(function (d, i) {
      aktif(i);
      var n = d.reduce(function (s, p) { return s + sistemSay(p.a); }, 0);
      var html = '<div class="mg-dv"><div class="mg-dh"><h4>' + (i + 1) + ". Duvar · " + cm(S.duvarlar[i].w) + " cm · " + AYAR.dikmeler[S.duvarlar[i].tip].ad + kapilar(i).map(function (kp) { return " · kapı " + cm(kp.g) + " cm"; }).join("") + "</h4><span>" + n + " sistem</span></div>" +
        (n ? '<label class="mg-f" style="max-width:340px;margin-bottom:8px">Bu duvarın bütün üniteleri<select data-dm="' + i + '"><option value="">Model seçin...</option>' + Object.keys(AYAR.modeller).map(function (m, j) { return '<option value="' + m + '">' + (j + 1) + ". " + AYAR.modeller[m].ad + "</option>"; }).join("") + "</select></label>" : "") +
        '<div class="mg-cz"><svg data-svg="' + i + '" role="img" aria-label="' + (i + 1) + '. duvar mağaza sistemi yerleşimi"></svg></div>';
      if (podyumlu(i)) html += '<p class="mg-n">Kapının olduğu duvara raf sistemi kurulmaz. Kapının iki yanına podyum ve cansız manken konur (görsel amaçlı; fiyata dahil değildir).</p>';
      else if (!d.length) html += '<p class="mg-n mg-w">Bu duvarda sistem kurulacak alan kalmadı.</p>';
      else html += '<p class="mg-n">Bir ünitenin modelini değiştirmek için çizimde üniteye tıklayın ya da aşağıdaki listeden seçin. Ünitenin yerini değiştirmek için üzerine basılı tutup sürükleyin.</p>';
      var no = 0;
      d.forEach(function (p, pi) {
        var uz = p.son - p.bas, kul = kaplanan(p.a), kalan = uz - kul;
        if (d.length > 1 || p.ad) html += '<div class="mg-pb">' + (p.ad || "Bölüm " + (pi + 1)) + " · " + cm(uz) + " cm</div>";
        html += '<div class="mg-u">' + G().filter(function (g) { return !AYAR.dikmeler[S.duvarlar[i].tip].kafes || g === G()[0]; }).map(function (g) {
          return '<div><div><div class="w">' + g + ' cm sistem</div><div class="c">' + (p.a[g] || 0) + ' adet</div></div><div class="b"><button type="button" data-i="' + i + '" data-p="' + pi + '" data-g="' + g + '" data-d="-1" aria-label="' + g + ' cm sistem azalt">−</button><button type="button" data-i="' + i + '" data-p="' + pi + '" data-g="' + g + '" data-d="1" aria-label="' + g + ' cm sistem ekle">+</button></div></div>';
        }).join("") + "</div>" +
          (p.u.length ? '<div class="mg-ul">' + p.u.map(function (u, k) {
            no++;
            var mp = MP(u), anah = i + "|" + pi + "|" + k;
            return '<div class="mg-un"><span><i>' + no + "</i>" + u.g + " cm" + (u.oz ? ' <em class="mg-oz">özel</em>' : "") + "</span>" + modelSec(i, pi, k, u.m) +
              '<div class="mg-pc">' + PARCALAR.map(function (q) {
                var kapali = (q[0] === "baston" || q[0] === "kanca") && !mp.ab1;
                return '<div class="mg-pr' + (kapali ? " mg-pk" : "") + '"><small>' + q[1] + '</small><button type="button" data-pu="' + anah + "|" + q[0] + '" data-pd="-1" aria-label="' + no + ". ünite " + q[1] + ' azalt"' + (mp[q[0]] <= 0 || kapali ? " disabled" : "") + '>−</button><b>' + mp[q[0]] +
                  '</b><button type="button" data-pu="' + anah + "|" + q[0] + '" data-pd="1" aria-label="' + no + ". ünite " + q[1] + ' ekle"' + (mp[q[0]] >= q[2] || kapali ? " disabled" : "") + ">+</button></div>";
              }).join("") + (u.oz ? '<button type="button" class="mg-ps" data-ps="' + anah + '">Modelin parçalarına dön</button>' : "") + "</div></div>";
          }).join("") + "</div>" : "") +
          '<p class="mg-n">Kullanılabilir: <b>' + cm(uz) + " cm</b> · Kurulum: <b>" + cm(kul) + " cm</b> (dikmeler dahil) · " +
          (kalan >= 0 ? "Boşluk: <b>" + cm(kalan) + " cm</b>" : '<span class="mg-w">' + cm(-kalan) + " cm taşıyor!</span>") + "</p>";
      });
      return html + "</div>";
    }).join("");
    yer.forEach(function (d, i) { ciz(ws.querySelector('[data-svg="' + i + '"]'), d, i, i); });

    var t = toplam(yer);
    $("mg-s1").textContent = t.n; $("mg-s2").textContent = t.dikme; $("mg-s3").textContent = t.raf; $("mg-s4").textContent = t.boru;
    var rows = t.satir.map(function (x) {
      if (x.fiyat === null) return "<tr><td>" + x.ad + (x.not ? "<br><small>" + x.not + "</small>" : "") + '</td><td class="r hs">' + x.adet + ' adet</td><td class="r">Fiyat sorunuz<br><small>' + x.adet + " adet</small></td></tr>";
      return "<tr><td>" + x.ad + (x.not ? "<br><small>" + x.not + "</small>" : "") + '</td><td class="r hs">' + x.adet + " × " + tl(x.fiyat) + '</td><td class="r">' + tl(x.adet * x.fiyat) + "<br><small>" + x.adet + " adet</small></td></tr>";
    }).join("");
    rows += "<tr><td><b>Toplam" + KDV + (t.fiyatsiz ? "</b><br><small>fiyatı sorulacak kalemler hariç</small><b>" : "") + '</b></td><td class="hs"></td><td class="r"><b>' + tl(t.ara) + "</b></td></tr>";
    if (!t.n && !OG().length) rows = '<tr><td colspan="3">Duvarlara sistem sığmıyor. Duvar ölçülerini kontrol edin.</td></tr>';
    $("mg-b").innerHTML = rows;
    $("mg-tt").textContent = tl(t.ara) + (t.fiyatsiz ? " + fiyatı sorulacaklar" : "");
    uc3Guncelle();
  }

  function mesaj() {
    var yer = tumYerlesim(), t = toplam(yer);
    var satirlar = ["Merhaba, mağaza sistemleri hesaplama sayfasından yazıyorum.",
      "Üniteler: " + (t.dagilim || "-"),
      "Düzen: " + duzenAdi() + " · Tavan: " + cm(S.tavan) + " cm",
      kullanilan().map(function (tp) { var d = S.dikme[tp], A = AYAR.dikmeler[tp]; return A.ad + ": " + (A.yerTavan ? "yerden tavana " + cm(S.tavan) + " cm, kullanım " + cm(d.boy) + " cm" : cm(d.boy) + " cm boy") + ", " + profAd(tp, d.profil) + " profil, kulak " + cm(d.kulak) + " cm" + (A.taban ? ", yerden " + A.taban + " cm" : ""); }).join(" · "),
      "Metal aksam rengi: " + AYAR.kaplamalar[S.kaplama].ad + " · Raf: " + AYAR.raflar[S.raf].ad + " (" + AYAR.rafRenkleri[S.rafRenk].ad + ")" +
        (S.cesan !== "yok" || S.kubbe !== "yok" ? " · Dekor rengi: " + AYAR.kaplamalar[S.dekorKaplama].ad : "")];
    if (S.kapi.duvar >= 0 && S.kapi.duvar < S.duzen && S.podyum) satirlar.push("Kapı duvarı (" + (S.kapi.duvar + 1) + ". duvar): raf sistemi yok, podyum ve cansız manken alanı");
    OG().forEach(function (e) { satirlar.push("Orta alan · " + ORT.ortaYazi(e)); });
    var ek = [];
    if (S.ekBaston) ek.push("AB1 borulu her üniteye +" + S.ekBaston + " baston");
    if (S.ekKanca) ek.push("AB1 borulu her üniteye +" + S.ekKanca + " kanca");
    if (S.ustRaf) ek.push("her ünitenin en üstüne 1 raf");
    if (S.cesan !== "yok") ek.push(AYAR.cesanlar[S.cesan].ad + " (" + (S.cesanYer === "aralikli" ? "aralıklı" : "her ünite") + ")");
    if (S.kubbe !== "yok") ek.push("kubbe (" + (S.kubbe === "aralikli" ? "aralıklı" : "her ünite") + ")");
    if (ek.length) satirlar.push("Ekstralar: " + ek.join(", "));
    S.engeller.forEach(function (e) {
      if (e.duvar < S.duzen) satirlar.push(AYAR.engelTipleri[e.tip].ad + ": " + (e.duvar + 1) + ". duvarda, başından " + cm(e.x) + " cm, genişlik " + cm(e.g) + " cm" + (e.tip === "kapi" ? "" : ", derinlik " + cm(e.d) + " cm") + (e.tip === "engel" ? ", yükseklik " + cm(e.h) + " cm" : ""));
    });
    if (S.kapi.duvar >= 0) satirlar.push("Kapı: " + (S.kapi.duvar + 1) + ". duvarda, başından " + cm(S.kapi.x) + " cm, genişlik " + cm(S.kapi.g) + " cm");
    yer.forEach(function (d, i) {
      var u = [];
      d.forEach(function (p) { p.u.forEach(function (x) { var q = MP(x); u.push(x.g + " cm " + (x.oz ? "özel (" + PARCALAR.filter(function (z) { return q[z[0]]; }).map(function (z) { return q[z[0]] + " " + z[1]; }).join(", ") + ")" : AYAR.modeller[x.m].ad)); }); });
      satirlar.push((i + 1) + ". duvar (" + cm(S.duvarlar[i].w) + " cm, " + AYAR.dikmeler[S.duvarlar[i].tip].ad + "): " + (u.join(", ") || "-"));
    });
    t.satir.forEach(function (x) { satirlar.push("• " + x.ad + ": " + x.adet + " adet"); });
    satirlar.push("Toplam: " + tl(t.ara) + KDV + (t.fiyatsiz ? " (dekor fiyatı hariç)" : ""));
    return satirlar.join("\n");
  }

  // ---- 3D GÖRÜNÜM: three.js yalnızca düğmeye basılınca yüklenir. Ölçüler cm; plandaki x/y, 3D'de x/z olur, y yukarı.
  var U3 = { acik: false };
  var UC3_KUTUPHANE = ["https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js", "https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"];
  function betikYukle(src) {
    return new Promise(function (tamam, hata) { var s = document.createElement("script"); s.src = src; s.onload = tamam; s.onerror = hata; document.head.appendChild(s); });
  }
  function uc3Kutuphane() {
    if (window.THREE && window.THREE.OrbitControls) return Promise.resolve();
    return (window.THREE ? Promise.resolve() : betikYukle(UC3_KUTUPHANE[0])).then(function () { return window.THREE.OrbitControls ? null : betikYukle(UC3_KUTUPHANE[1]); });
  }
  var UC3_IPUCU = "Döndürmek için sürükleyin · yakınlaştırmak için fare tekerleği ya da iki parmak · kaydırmak için sağ tık ya da iki parmakla sürükleyin.";
  function uc3Ac() {
    var kap = $("mg-3d"), d = $("mg-3db");
    if (U3.acik) { U3.acik = false; kap.style.display = "none"; $("mg-3ds").style.display = "none"; d.textContent = "3D görünümü aç"; return; }
    U3.acik = true; kap.style.display = ""; $("mg-3ds").style.display = ""; d.textContent = "3D görünümü kapat";
    if (U3.renderer) { U3.boyut(); uc3Kur(); return; }
    $("mg-3dn").textContent = "3D görünüm yükleniyor...";
    uc3Kutuphane().then(function () {
      uc3Baslat(); uc3Kur(); $("mg-3dn").textContent = UC3_IPUCU;
    }).catch(function () {
      $("mg-3dn").textContent = "3D görünüm yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.";
      U3.acik = false; d.textContent = "3D görünümü aç";
    });
  }
  function uc3Baslat() {
    var T = window.THREE, kap = $("mg-3dc");
    var rn = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    rn.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    kap.appendChild(rn.domElement);
    var sahne = new T.Scene();
    sahne.background = new T.Color("#eef0f2");
    var kamera = new T.PerspectiveCamera(45, 1, 5, 30000);
    var kontrol = new T.OrbitControls(kamera, rn.domElement);
    kontrol.enableDamping = true; kontrol.dampingFactor = 0.12; kontrol.maxPolarAngle = Math.PI * 0.49;
    sahne.add(new T.HemisphereLight(0xffffff, 0xb5b0a8, 0.8));
    var gunes = new T.DirectionalLight(0xffffff, 0.55); gunes.position.set(400, 900, 700); sahne.add(gunes);
    var gunes2 = new T.DirectionalLight(0xffffff, 0.25); gunes2.position.set(-600, 500, -300); sahne.add(gunes2);
    U3.renderer = rn; U3.sahne = sahne; U3.kamera = kamera; U3.kontrol = kontrol;
    U3.kutu = new T.BoxGeometry(1, 1, 1);
    U3.boyut = function () {
      var w = kap.clientWidth || 600, h = Math.max(300, Math.min(560, Math.round(w * 0.62)));
      rn.setSize(w, h); kamera.aspect = w / h; kamera.updateProjectionMatrix();
    };
    U3.boyut();
    window.addEventListener("resize", function () { if (U3.acik) U3.boyut(); });
    (function dongu() {
      requestAnimationFrame(dongu);
      if (!U3.acik) return;
      kontrol.update();
      // maket evi görünümü: kameranın bulunduğu taraftaki duvarlar gizlenir, içerisi görünür
      (U3.duvarlar || []).forEach(function (dw) {
        var gor = kamera.position.clone().sub(dw.c).dot(dw.n) <= 0;
        dw.m.forEach(function (o) { o.visible = gor; });
      });
      rn.render(sahne, kamera);
    })();
  }
  var uc3Zaman;
  function uc3Guncelle() { if (!U3.acik || !U3.renderer) return; clearTimeout(uc3Zaman); uc3Zaman = setTimeout(uc3Kur, 150); }
  // baklava / 5x5 çesan deseni: saydam zemin üzerine tel örgü
  function cesanDokusu(desen, renk, gen, yuk) {
    var T = window.THREE, c = document.createElement("canvas"), kare = desen === "kare";
    c.width = 64; c.height = kare ? 64 : 128;
    var x = c.getContext("2d");
    x.strokeStyle = renk; x.lineWidth = kare ? 5 : 7;
    x.beginPath();
    if (kare) { x.moveTo(0, 2); x.lineTo(64, 2); x.moveTo(2, 0); x.lineTo(2, 64); }
    else { x.moveTo(32, 0); x.lineTo(64, 64); x.lineTo(32, 128); x.lineTo(0, 64); x.closePath(); }
    x.stroke();
    var tx = new T.CanvasTexture(c);
    tx.wrapS = tx.wrapT = T.RepeatWrapping;
    tx.repeat.set(gen / (kare ? 5 : 7), yuk / (kare ? 5 : 14));
    return tx;
  }
  function uc3Kur() {
    var T = window.THREE;
    if (U3.grup) {
      U3.sahne.remove(U3.grup);
      U3.grup.traverse(function (o) { if (o.geometry && o.geometry !== U3.kutu) o.geometry.dispose(); });
      (U3.mats || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
    }
    var g = new T.Group(), mats = {}, KUTU = U3.kutu;
    U3.grup = g; U3.mats = []; U3.duvarlar = []; U3.sahne.add(g);
    function mat(renk, metal, ek) {
      var k = renk + "|" + (metal ? 1 : 0);
      if (!ek && mats[k]) return mats[k];
      var o = { color: renk, roughness: metal ? 0.45 : 0.85, metalness: metal ? 0.35 : 0.02 };
      if (ek) Object.keys(ek).forEach(function (a) { o[a] = ek[a]; });
      var m = new T.MeshStandardMaterial(o);
      U3.mats.push(m);
      if (!ek) mats[k] = m;
      return m;
    }
    var n = S.duzen, GE = geo(), yon = GE.D, pts = GE.A, uclar = GE.A.concat(GE.B);
    var yer = tumYerlesim(), md = MRD(), rf = RF(), kal = 10, H = S.tavan;
    var xs = uclar.map(function (q) { return q[0]; }), zs = uclar.map(function (q) { return q[1]; });
    var sn = ORT.ortaSinir(OG(), { minX: Math.min.apply(null, xs), maxX: Math.max.apply(null, xs), minY: Math.min.apply(null, zs), maxY: Math.max.apply(null, zs) });
    var minX = sn.minX, maxX = sn.maxX, minZ = sn.minY, maxZ = sn.maxY;
    if (n <= 2 || S.ayri) maxZ = Math.max(maxZ, minZ + 250);
    var zeminM = mat("#d9d3c9"), duvarM = mat("#f1efeb"), dekorM = mat(md[0], true), rafM = mat(rf.renk);
    // zemin
    var zm = new T.Mesh(KUTU, zeminM);
    zm.scale.set(maxX - minX + 2 * kal + 40, 2, maxZ - minZ + 2 * kal + 40);
    zm.position.set((minX + maxX) / 2, -1, (minZ + maxZ) / 2);
    g.add(zm);
    function boru3(a, b, r, m) {   // iki nokta arasında yuvarlak boru
      var dv = b.clone().sub(a), L = dv.length();
      if (L < 0.01) return;
      var o = new T.Mesh(new T.CylinderGeometry(r, r, L + r * 0.6, 12), m);
      o.position.copy(a).add(b).multiplyScalar(0.5);
      o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dv.normalize());
      g.add(o);
    }
    function duvarAraci(k, A0, d0) {
      var A = A0 || pts[k], d = d0 || yon[k], nr = [-d[1], d[0]], aci = -Math.atan2(d[1], d[0]);
      function nokta(t2, z, h) { return new T.Vector3(A[0] + d[0] * t2 + nr[0] * z, h, A[1] + d[1] * t2 + nr[1] * z); }
      return {
        aci: aci, nokta: nokta,
        kutu: function (t0, t1, z0, z1, h0, h1, m) {
          if (t1 - t0 <= 0.01 || z1 - z0 <= 0.01 || h1 - h0 <= 0.01) return null;
          var o = new T.Mesh(KUTU, m);
          o.scale.set(t1 - t0, h1 - h0, z1 - z0);
          o.position.copy(nokta((t0 + t1) / 2, (z0 + z1) / 2, (h0 + h1) / 2));
          o.rotation.y = aci;
          g.add(o);
          return o;
        }
      };
    }
    function manken(D3, t2, z, taban) {
      var mg = new T.Group(), mm = mat("#efece7"), ayak = mat("#9c968d", true);
      function silindir(r0, r1, h, x, y, z2, m, sx) {
        var o = new T.Mesh(new T.CylinderGeometry(r0, r1, h, 16), m || mm);
        o.position.set(x, y + h / 2, z2); if (sx) o.scale.z = sx; mg.add(o); return o;
      }
      silindir(17, 17, 2, 0, 0, 0, ayak);
      silindir(5.5, 4.5, 90, -7, 2, 0); silindir(5.5, 4.5, 90, 7, 2, 0);
      silindir(21, 15, 58, 0, 90, 0, null, 0.55);
      [-1, 1].forEach(function (y2) { var kol = silindir(3.5, 3, 52, 25 * y2, 96, 0); kol.rotation.z = 0.12 * y2; });
      silindir(4, 4, 9, 0, 148, 0);
      var bas = new T.Mesh(new T.SphereGeometry(10, 16, 12), mm); bas.scale.y = 1.2; bas.position.set(0, 168, 0); mg.add(bas);
      mg.position.copy(D3.nokta(t2, z, taban)); mg.rotation.y = D3.aci;
      g.add(mg);
    }
    for (var k = 0; k < n; k++) {
      aktif(k);
      var D3 = duvarAraci(k), W = S.duvarlar[k].w, p = pf(), z0 = S.kulak + p, tb = S.taban, mr = MR();
      var metalM = mat(mr[0], true), koyuM = mat(mr[2], true);
      // bu duvarın parçaları: dış yöne bakan normal ile birlikte saklanır (kamera dışarıdaysa gizlenir)
      var dwK = { m: [], c: D3.nokta(W / 2, 0, 0), n: new T.Vector3(yon[k][1], 0, -yon[k][0]) };
      U3.duvarlar.push(dwK);
      function dkutu(t0, t1, z0b, z1b, h0, h1, m) { var o = D3.kutu(t0, t1, z0b, z1b, h0, h1, m); if (o) dwK.m.push(o); return o; }
      // duvar: kapı ve girintilerde kesilir
      var kes = [];
      kapilar(k).forEach(function (kp) { var kx0 = Math.max(0, Math.min(W, kp.x)); kes.push({ a: kx0, b: Math.min(W, kx0 + kp.g), tip: "kapi" }); });
      var eng = duvarEngelleri(k);
      eng.forEach(function (e) { if (e.tip === "girinti") kes.push({ a: e.x, b: e.x + e.g, tip: "girinti", d: e.d }); });
      kes.sort(function (a, b) { return a.a - b.a; });
      var bas0 = -kal;
      kes.forEach(function (c) {
        dkutu(bas0, c.a, -kal, 0, 0, H, duvarM);
        if (c.tip === "kapi") {
          var kh = Math.min(H, 210);
          dkutu(c.a, c.b, -kal, 0, kh, H, duvarM);
          dkutu(c.a, c.b, -kal - 1, -kal + 2, 0, kh, mat("#b9cde3", false, { transparent: true, opacity: 0.45 }));
        } else {
          dkutu(c.a - kal, c.b + kal, -c.d - kal, -c.d, 0, H, duvarM);
          dkutu(c.a - kal, c.a, -c.d, 0, 0, H, duvarM);
          dkutu(c.b, c.b + kal, -c.d, 0, 0, H, duvarM);
        }
        bas0 = Math.max(bas0, c.b);
      });
      dkutu(bas0, W + kal, -kal, 0, 0, H, duvarM);
      // kolon ve diğer engeller
      eng.forEach(function (e) {
        if (e.tip === "kolon") dkutu(e.x, e.x + e.g, 0, e.d, 0, H, mat("#d3d6d9"));
        else if (e.tip === "engel") D3.kutu(e.x, e.x + e.g, 0, e.d, 0, Math.max(1, e.h || 0), mat("#c9d5da"));
        else if (e.tip === "esek") ORT.esek3D({ mat: mat }, D3, e.x, e.x + e.g, 0, Math.max(20, e.d), Math.max(60, e.h || 160));
        else if (e.tip === "ayna") ORT.ayna3D({ mat: mat }, D3, e.x, e.x + e.g, e.d, Math.max(40, e.h || 180));
      });
      // kapı duvarı: podyum ve cansız mankenler
      podyumlar(k).forEach(function (q) {
        var PD = AYAR.podyum, a = q.bas + 3, b = q.son - 3;
        D3.kutu(a, b, 2, PD.derinlik, 0, PD.yukseklik, mat("#e2ddd4"));
        var mn = Math.max(1, Math.floor((b - a) / PD.mankenAralik));
        for (var j = 0; j < mn; j++) manken(D3, a + (b - a) * (j + 0.5) / mn, PD.derinlik / 2 + 2, PD.yukseklik);
      });
      // sistemler
      var sira = 0;
      yer[k].forEach(function (pp) {
        var zk = pp.zk || 0, kz = konumlar(pp), Z0 = z0 + zk;
        kz.dikmeler.forEach(function (x) {
          if (bf()) {
            var R3 = bukumR(), zc3 = S.kulak + p / 2 + zk, onc = D3.nokta(x + p / 2, zc3, 0), t3;
            boru3(onc, D3.nokta(x + p / 2, zc3, S.boy - R3), p / 2, metalM);
            for (t3 = 0; t3 < 8; t3++) {
              var a0 = t3 / 8 * Math.PI / 2, a1 = (t3 + 1) / 8 * Math.PI / 2;
              boru3(D3.nokta(x + p / 2, zk + R3 * Math.cos(a0), S.boy - R3 + R3 * Math.sin(a0)), D3.nokta(x + p / 2, zk + R3 * Math.cos(a1), S.boy - R3 + R3 * Math.sin(a1)), p / 2, metalM);
            }
            return;
          }
          D3.kutu(x, x + p, S.kulak + zk, Z0, tb, tb + dkBoy(), metalM);
          if (kafes()) {
            var zA3 = S.kulak + zk, zF3 = S.kulak + kafesD() + zk, xn3 = kz.dikmeler[kz.dikmeler.indexOf(x) + 1];
            D3.kutu(x, x + p, zF3 - p, zF3, 0, S.boy, metalM);
            [0, S.boy - p].forEach(function (h) {
              D3.kutu(x, x + p, zA3 + p, zF3 - p, h, h + p, metalM);
              if (xn3 !== undefined) { D3.kutu(x + p, xn3, zA3, zA3 + p, h, h + p, metalM); D3.kutu(x + p, xn3, zF3 - p, zF3, h, h + p, metalM); }
            });
          } else if (serbest()) {
            var au3 = ayakUc(), xi = kz.dikmeler.indexOf(x), xn = kz.dikmeler[xi + 1], BG3 = AYAR.baglanti;
            D3.kutu(x, x + p, au3.arka + zk, au3.on + zk, 0, 4, metalM);
            if (xn !== undefined) [BG3.alt, S.boy - BG3.kalinlik / 2 - 2].forEach(function (h) { D3.kutu(x + p, xn, S.kulak + zk + p * 0.3, S.kulak + zk + p * 0.7, h - BG3.kalinlik / 2, h + BG3.kalinlik / 2, metalM); });
          } else if (yt()) {
            D3.kutu(x - 2, x + p + 2, S.kulak + zk - 2, Z0 + 2, 0, 1.2, metalM);
            D3.kutu(x - 2, x + p + 2, S.kulak + zk - 2, Z0 + 2, S.tavan - 1.2, S.tavan, metalM);
          } else if (S.tip === "C") {
            D3.kutu(x, x + p, zk, S.kulak + zk, tb + S.boy - p, tb + S.boy, metalM);
            D3.kutu(x, x + p, zk, S.kulak + zk, tb, tb + p, metalM);
          } else {
            [S.boy - 4, Math.max(8, S.boy * 0.12)].forEach(function (h) { D3.kutu(x + p * 0.2, x + p * 0.8, zk, S.kulak + zk, tb + h - 3, tb + h + 3, koyuM); });
          }
        });
        kz.sistemler.forEach(function (u) {
          var x0 = u.x, x1 = u.x + u.g, m = MP(u), yk = yukseklikHesap(m), rafH = yk.raf.slice(), no = sira++;
          if (S.ustRaf) rafH.push(S.boy - 3);
          rafH.forEach(function (hR) {
            var rk = rf.kalinlik;
            D3.kutu(x0, x1, Z0, Z0 + O.rafDerinlik, tb + hR, tb + hR + rk, rafM);
            if (rf.siper) D3.kutu(x0, x1, Z0 + O.rafDerinlik - 1, Z0 + O.rafDerinlik, tb + hR + rk, tb + hR + rk + rf.siper, rafM);
            D3.kutu(x0 + 1, x0 + 2.5, Z0, Z0 + O.rafDerinlik - 3, tb + hR - 3, tb + hR, metalM);
            D3.kutu(x1 - 2.5, x1 - 1, Z0, Z0 + O.rafDerinlik - 3, tb + hR - 3, tb + hR, metalM);
          });
          function boru(h, kol) {
            D3.kutu(x0, x0 + 1, Z0, Z0 + kol, tb + h - 1.5, tb + h + 1.5, metalM);
            D3.kutu(x1 - 1, x1, Z0, Z0 + kol, tb + h - 1.5, tb + h + 1.5, metalM);
            D3.kutu(x0, x1, Z0 + kol - 1, Z0 + kol, tb + h - 1.5, tb + h + 1.5, metalM);
          }
          yk.ub.forEach(function (hU) { boru(hU, O.ubKol); });
          var dag = abDagit(u);
          yk.ab.forEach(function (hA, ai) {
            boru(hA, O.abKol);
            var tip = diz(dag[ai].b, dag[ai].k), za = Z0 + O.abKol, hh = tb + hA;
            tip.forEach(function (tp, bj) {
              var xm = x0 + (x1 - x0) * (bj + 1) / (tip.length + 1);
              if (tp === "b") {
                D3.kutu(xm - 0.75, xm + 0.75, za, za + O.baston, hh - 1, hh + 1, metalM);
                D3.kutu(xm - 1, xm + 1, za + O.baston - 1.5, za + O.baston, hh, hh + 4, metalM);
              } else {
                D3.kutu(xm - 1.5, xm + 1.5, za - 3.5, za + 0.6, hh + 1.5, hh + 2.2, metalM);
                D3.kutu(xm - 0.35, xm + 0.35, za, za + O.kanca, hh - 1.6, hh - 0.9, metalM);
                D3.kutu(xm - 0.35, xm + 0.35, za + O.kanca - 0.7, za + O.kanca, hh - 1.6, hh + 2, metalM);
              }
            });
          });
          if (cesanVar(no)) {
            var dA = AYAR.cesanlar[S.cesan], dz = Math.max(1, S.kulak - 2) + zk, h0 = tb + dA.alt, h1 = tb + Math.max(dA.alt + 20, S.boy - dA.ust), cr = dA.cerceve;
            D3.kutu(x0 + cr, x1 - cr, dz - 0.4, dz, h0 + cr, h1 - cr, mat("#ffffff", false, { map: cesanDokusu(dA.desen, md[0], x1 - x0 - 2 * cr, h1 - h0 - 2 * cr), transparent: true, alphaTest: 0.35 }));
            D3.kutu(x0, x1, dz - 1, dz, h1 - cr, h1, dekorM); D3.kutu(x0, x1, dz - 1, dz, h0, h0 + cr, dekorM);
            D3.kutu(x0, x0 + cr, dz - 1, dz, h0, h1, dekorM); D3.kutu(x1 - cr, x1, dz - 1, dz, h0, h1, dekorM);
          }
          if (kubbeVar(no)) {
            var yr = (u.g - 4) / 2, hb = tb + S.boy - AYAR.kubbe.bacak, hm = tb + S.boy - 5;
            D3.kutu(x0 + 1.2, x0 + 2.8, Z0 + 0.2, Z0 + 1.4, hb, hm, dekorM);
            D3.kutu(x1 - 2.8, x1 - 1.2, Z0 + 0.2, Z0 + 1.4, hb, hm, dekorM);
            var kb = new T.Mesh(new T.TorusGeometry(yr, 0.9, 6, 36, Math.PI), dekorM);
            kb.position.copy(D3.nokta((x0 + x1) / 2, Z0 + 0.8, hm)); kb.rotation.y = D3.aci;
            g.add(kb);
          }
        });
      });
    }
    // orta alan: orta reyon ve eşek askılık
    var c3 = { mat: mat, duvar: function (A0, d0) { return duvarAraci(-1, A0, d0); } };
    OG().forEach(function (e) {
      var C3 = ORT.orta3DCerceve(c3, e);
      if (e.tip === "esek") ORT.esek3D(c3, C3, 0, +e.l || 120, 0, Math.max(20, +e.d || 50), 160);
      else ORT.ortaStand3D(c3, C3, e, "#f2f2f0");
    });
    // ilk açılışta kamera odanın önünden, yukarıdan bakar
    if (!U3.kameraTamam) {
      var cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2, span = Math.max(maxX - minX, maxZ - minZ, 300);
      U3.kamera.position.set(cx + span * 0.15, Math.max(H, 260) + span * 0.35, maxZ + span * 0.95);
      U3.kontrol.target.set(cx, 110, cz);
      U3.kontrol.update();
      U3.kameraTamam = true;
    }
  }

  // ---- olaylar
  function sayi(v) { v = parseFloat(String(v).replace(",", ".")); return isNaN(v) ? 0 : Math.min(3000, Math.max(0, v)); }
  function sifirla() { S.yer = null; }
  $("mg-dz").value = S.duzen;
  function duzenDegisti() {
    if (S.kapi.duvar >= S.duzen) S.kapi.duvar = -1;
    duvarHazirla(); sifirla(); duvarKutulari(); guncelle();
  }
  $("mg-an").addEventListener("input", function (e) {
    var v = Math.round(sayi(e.target.value));
    if (!S.ayri || v < 1 || v > 8) return;
    S.duzen = v; duzenDegisti();
  });
  $("mg-dz").addEventListener("change", function (e) {
    S.ayri = e.target.value === "a";
    $("mg-anl").style.display = S.ayri ? "" : "none";
    S.duzen = S.ayri ? Math.min(8, Math.max(1, Math.round(sayi($("mg-an").value)) || 2)) : +e.target.value;
    duzenDegisti();
  });
  function ortaOlay(e) {
    if (!ORT) return false;
    var so = ORT.ortaOlay(e, S.orta, odaSinir());
    if (!so) return false;
    if (so.esitlendi) return true;
    if (so.yenidenCiz) duvarKutulari();
    guncelle(); return true;
  }
  [["mg-tv", "tavan"], ["mg-ke", "kenar"]].forEach(function (a) {
    $(a[0]).addEventListener("input", function (e) { S[a[1]] = sayi(e.target.value); if (a[1] !== "tavan") sifirla(); guncelle(); });
  });
  // F / C dikme seçenekleri (boy, profil, kulak)
  function dikmeAyar(e) {
    var k = e.target.dataset.dk;
    if (!k) return;
    k = k.split("|");
    S.dikme[k[0]][k[1]] = sayi(e.target.value);
    if (k[1] !== "boy") sifirla();
    guncelle();
  }
  R.addEventListener("input", dikmeAyar);
  R.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") dikmeAyar(e); });
  $("mg-eb").addEventListener("input", function (e) { S.ekBaston = Math.min(20, Math.round(sayi(e.target.value))); guncelle(); });
  $("mg-ek").addEventListener("input", function (e) { S.ekKanca = Math.min(20, Math.round(sayi(e.target.value))); guncelle(); });
  $("mg-ur").addEventListener("change", function (e) { S.ustRaf = e.target.value === "1"; guncelle(); });
  $("mg-bd").addEventListener("change", function (e) { var v = e.target.value.split("|"); S.cesan = v[0]; S.cesanYer = v[1] || "hepsi"; guncelle(); });
  $("mg-kb").addEventListener("change", function (e) { S.kubbe = e.target.value; guncelle(); });
  $("mg-rf").addEventListener("change", function (e) { S.raf = e.target.value; kaplamaSecimi(); guncelle(); });
  function engelAyar(e) {
    var k = e.target.dataset.eg;
    if (!k) return false;
    k = k.split("|");
    var en = S.engeller[+k[0]];
    if (k[1] === "tip") {
      var T = AYAR.engelTipleri[e.target.value];
      en.tip = e.target.value; en.g = T.g; en.d = T.d; en.h = T.h || 0;
      sifirla(); duvarKutulari(); guncelle(); return true;
    }
    en[k[1]] = k[1] === "duvar" ? +e.target.value : sayi(e.target.value);
    sifirla(); guncelle(); return true;
  }
  $("mg-dw").addEventListener("click", function (e) {
    if (ortaOlay(e)) return;
    if (e.target.id === "mg-egekle") {
      var T = AYAR.engelTipleri.kolon, dv = S.kapi.duvar === 0 && S.duzen > 1 ? 1 : 0;
      S.engeller.push({ duvar: dv, tip: "kolon", x: Math.max(0, Math.round((S.duvarlar[dv].w - T.g) / 2)), g: T.g, d: T.d, h: 0 });
      sifirla(); duvarKutulari(); guncelle();
    }
    if (e.target.dataset.egsil !== undefined) { S.engeller.splice(+e.target.dataset.egsil, 1); sifirla(); duvarKutulari(); guncelle(); }
  });
  $("mg-dw").addEventListener("input", function (e) {
    if (ortaOlay(e)) return;
    var t = e.target;
    if (t.dataset.eg && t.tagName === "INPUT") { engelAyar(e); return; }
    if (t.dataset.dw !== undefined) { S.duvarlar[+t.dataset.dw].w = sayi(t.value); sifirla(); guncelle(); }
    if (t.id === "mg-kg") { S.kapi.g = sayi(t.value); sifirla(); guncelle(); }
    if (t.id === "mg-kx") { kapiYaziyor = true; S.kapi.x = sayi(t.value); sifirla(); guncelle(); }
  });
  $("mg-dw").addEventListener("change", function (e) {
    if (ortaOlay(e)) return;
    if (e.target.id === "mg-kx") { kapiYaziyor = false; e.target.value = S.kapi.x; return; }
    if (e.target.id === "mg-pd") { S.podyum = e.target.checked; e.target.closest(".mg-o").classList.toggle("on", S.podyum); sifirla(); guncelle(); return; }
    if (e.target.dataset.eg && e.target.tagName === "SELECT") { engelAyar(e); return; }
    if (e.target.dataset.dt !== undefined) { S.duvarlar[+e.target.dataset.dt].tip = e.target.value; sifirla(); guncelle(); return; }
    if (e.target.id !== "mg-kd") return;
    S.kapi.duvar = +e.target.value;
    if (S.kapi.duvar >= 0) {
      var dw = S.duvarlar[S.kapi.duvar].w;
      S.kapi.x = Math.max(0, Math.round((dw - S.kapi.g) / 2));
      $("mg-kx").value = S.kapi.x;
    }
    sifirla(); guncelle();
  });
  R.addEventListener("change", function (e) {
    if (e.target.name === "mg-kp") { S.kaplama = e.target.value; kaplamaSecimi(); guncelle(); }
    if (e.target.name === "mg-dkp") { S.dekorKaplama = e.target.value; kaplamaSecimi(); guncelle(); }
    if (e.target.name === "mg-rr") { S.rafRenk = e.target.value; kaplamaSecimi(); guncelle(); }
    if (e.target.name === "mg-md") {
      S.model = e.target.value; modelSecimi();
      if (S.yer) S.yer.forEach(function (d) { d.forEach(function (u) { u.forEach(function (x) { x.m = S.model; delete x.oz; }); }); });
      guncelle();
    }
    if (e.target.tagName === "SELECT" && e.target.dataset.dm !== undefined && e.target.value) {
      S.yer[+e.target.dataset.dm].forEach(function (u) { u.forEach(function (x) { x.m = e.target.value; delete x.oz; }); }); guncelle();
    }
    if (e.target.tagName === "SELECT" && e.target.dataset.u !== undefined) {
      var su = S.yer[+e.target.dataset.i][+e.target.dataset.p][+e.target.dataset.u]; su.m = e.target.value; delete su.oz; guncelle();
    }
  });
  function menuKapat() { var m = R.querySelector(".mg-pop"); if (m) m.remove(); }
  // ---- basılı tut + sürükle: ünite aynı duvar bölümünde başka bir sıraya taşınır
  var SR = null, sonSurukleme = 0;
  function srTemizle() {
    if (!SR) return;
    clearTimeout(SR.zaman);
    R.querySelectorAll(".mg-tas, .mg-hedef").forEach(function (x) { x.classList.remove("mg-tas"); x.classList.remove("mg-hedef"); });
    SR = null;
  }
  function hedefBul(e) {
    var el = document.elementFromPoint(e.clientX, e.clientY), h = el && el.closest ? el.closest(".mg-hit") : null;
    if (!h || h.dataset.i !== SR.h.dataset.i || h.dataset.p !== SR.h.dataset.p) return null;
    return h;
  }
  R.addEventListener("pointerdown", function (e) {
    var h = e.target.closest(".mg-hit");
    if (!h || (e.pointerType === "mouse" && e.button !== 0)) return;
    srTemizle();
    SR = { h: h, x: e.clientX, y: e.clientY, aktif: false, hedef: null };
    SR.zaman = setTimeout(function () {
      if (!SR) return;
      SR.aktif = true; menuKapat();
      h.classList.add("mg-tas");
      if (navigator.vibrate) try { navigator.vibrate(30); } catch (x) {}
    }, 350);
  });
  R.addEventListener("pointermove", function (e) {
    if (!SR) return;
    if (!SR.aktif) {   // basılı tutma süresi dolmadan parmak kaydıysa sayfa kaydırılıyordur: sürükleme iptal
      if (Math.abs(e.clientX - SR.x) + Math.abs(e.clientY - SR.y) > 10) srTemizle();
      return;
    }
    e.preventDefault();
    var h = hedefBul(e);
    if (SR.hedef && SR.hedef !== h) SR.hedef.classList.remove("mg-hedef");
    if (h && h !== SR.h) h.classList.add("mg-hedef");
    SR.hedef = h && h !== SR.h ? h : null;
  });
  // dokunmatik ekranda sürüklerken sayfa kaymasın
  R.addEventListener("touchmove", function (e) { if (SR && SR.aktif) e.preventDefault(); }, { passive: false });
  R.addEventListener("contextmenu", function (e) { if (e.target.closest(".mg-hit")) e.preventDefault(); });
  function srBitir(e) {
    if (!SR) return;
    if (SR.aktif) {
      sonSurukleme = Date.now();
      var h = SR.hedef || (e && e.type === "pointerup" ? hedefBul(e) : null);
      if (h && h !== SR.h) {
        var l = S.yer[+SR.h.dataset.i][+SR.h.dataset.p], u = l.splice(+SR.h.dataset.u, 1)[0];
        l.splice(+h.dataset.u, 0, u);
        srTemizle(); guncelle(); return;
      }
    }
    srTemizle();
  }
  R.addEventListener("pointerup", srBitir);
  R.addEventListener("pointercancel", srBitir);
  R.addEventListener("click", function (e) {
    if (Date.now() - sonSurukleme < 500) return;   // sürükleme bittiğinde model menüsü açılmasın
    var hit = e.target.closest(".mg-hit"), sec = e.target.closest(".mg-pop button");
    if (sec) {
      var pop = sec.closest(".mg-pop");
      var pu = S.yer[+pop.dataset.i][+pop.dataset.p][+pop.dataset.u]; pu.m = sec.dataset.m; delete pu.oz;
      menuKapat(); guncelle(); return;
    }
    menuKapat();
    if (hit) {
      var u = S.yer[+hit.dataset.i][+hit.dataset.p][+hit.dataset.u], kr = R.getBoundingClientRect();
      var m = document.createElement("div");
      m.className = "mg-pop";
      m.dataset.i = hit.dataset.i; m.dataset.p = hit.dataset.p; m.dataset.u = hit.dataset.u;
      m.innerHTML = "<b>" + u.g + " cm ünite · model seçin</b>" + Object.keys(AYAR.modeller).map(function (k, j) {
        return '<button type="button" data-m="' + k + '"' + (k === u.m ? ' class="on"' : "") + ">" + (j + 1) + ". " + AYAR.modeller[k].ad + "</button>";
      }).join("");
      R.appendChild(m);
      var x = e.clientX - kr.left, y = e.clientY - kr.top;
      m.style.left = Math.max(0, Math.min(x, R.clientWidth - m.offsetWidth)) + "px";
      m.style.top = y + 8 + "px";
      return;
    }
    var pb = e.target.closest("button[data-pu],button[data-ps]");
    if (pb && R.contains(pb)) {   // ünite başına parça ekle / çıkar
      var a = (pb.dataset.pu || pb.dataset.ps).split("|"), uu = S.yer[+a[0]] && S.yer[+a[0]][+a[1]] && S.yer[+a[0]][+a[1]][+a[2]];
      if (!uu) return;
      if (pb.dataset.ps) delete uu.oz;
      else {
        var mm = MP(uu), lim = PARCALAR.filter(function (q) { return q[0] === a[3]; })[0][2];
        uu.oz = { ab1: mm.ab1, baston: mm.baston, kanca: mm.kanca, ub1: mm.ub1, raf: mm.raf };
        uu.oz[a[3]] = Math.max(0, Math.min(lim, uu.oz[a[3]] + (+pb.dataset.pd)));
        var md = MP(uu.m);
        if (PARCALAR.every(function (q) { return uu.oz[q[0]] === md[q[0]]; })) delete uu.oz;   // modelle aynıysa özel değil
      }
      guncelle();
      var geri = R.querySelector('button[data-pu="' + (pb.dataset.pu || "") + '"][data-pd="' + (pb.dataset.pd || "") + '"]');
      if (geri && !geri.disabled) geri.focus();
      return;
    }
    var bt = e.target.closest("button[data-g]");
    if (!bt || !R.contains(bt)) return;
    var u = S.yer[+bt.dataset.i][+bt.dataset.p], g = +bt.dataset.g, son = -1;
    if (AYAR.dikmeler[S.duvarlar[+bt.dataset.i].tip].kafes && g !== G()[0]) return;
    u.forEach(function (x, k) { if (x.g === g) son = k; });
    if (+bt.dataset.d > 0) {
      var yer = son >= 0 ? son + 1 : (g === G()[0] ? 0 : u.length);   // büyükler başta kalsın
      u.splice(yer, 0, { g: g, m: S.model });
    } else if (son >= 0) u.splice(son, 1);
    // adet değişince dizilim yeniden simetrik kurulur (90 cm ortalanabiliyorsa ortada); ünitelerin modelleri korunur
    var sira = {}; u.forEach(function (x) { (sira[x.g] = sira[x.g] || []).push(x.m); });
    var yeni = uniteListesi(sayilar(u), S.model);
    yeni.forEach(function (x) { if (sira[x.g] && sira[x.g].length) x.m = sira[x.g].shift(); });
    u.length = 0; yeni.forEach(function (x) { u.push(x); });
    guncelle();
  });
  $("mg-pdf").addEventListener("click", function () {
    if (!window.AcarRafTeklifTopla) { alert("PDF özelliği bu sayfada yüklenemedi."); return; }
    window.AcarRafTeklifTopla(R, "Mağaza Sistemleri", mesaj(), { duvar: ".mg-dv", toplam: "#mg-tt", plan: "#mg-plan", etiket: "Toplam" + KDV });
  });
  $("mg-wa").addEventListener("click", function () { window.open("https://wa.me/" + AYAR.whatsapp + "?text=" + encodeURIComponent(mesaj()), "_blank"); });

  $("mg-3db").addEventListener("click", uc3Ac);
  $("mg-3ds").addEventListener("click", function () { U3.kameraTamam = false; uc3Kur(); });
  duvarKutulari();
  modelSecimi();
  kaplamaSecimi();
  guncelle();
})();


(function () {
  var K = document.getElementById("raf-secim");
  if (!K || K.dataset.ok) return;
  K.dataset.ok = "1";
  var st = document.createElement("style");
  st.textContent =
    "#raf-secim{--rs-tur:#e2701f;--rs-ant:#1f2321;--rs-gri:#6f6a63;--rs-zem:#f5f3ef;--rs-gen:min(92vw,1600px);position:relative;box-sizing:border-box;width:var(--rs-gen);max-width:none;margin:0 0 0 calc(50% - var(--rs-gen)/2);padding:52px 0 64px;font-family:inherit;color:var(--rs-ant);text-align:left;background:var(--rs-zem);box-shadow:0 0 0 100vmax var(--rs-zem);clip-path:inset(0 -100vmax)}" +
    "#raf-secim .rs-etiket{display:flex;align-items:center;justify-content:center;gap:16px;margin:0 0 14px;padding:0;color:var(--rs-tur);font-size:13px;font-weight:700;line-height:1.4;letter-spacing:.32em;text-transform:uppercase}" +
    "#raf-secim .rs-etiket:before,#raf-secim .rs-etiket:after{content:'';width:56px;height:1px;background:currentColor;opacity:.55}" +
    "#raf-secim .rs-bas{margin:0;padding:0;font-size:clamp(28px,2.8vw,40px);font-weight:700;line-height:1.12;letter-spacing:-.02em;text-align:center;color:var(--rs-ant)}" +
    "#raf-secim .rs-alt{max-width:760px;margin:12px auto 0;padding:0;font-size:clamp(16px,1.25vw,18px);font-weight:400;line-height:1.55;color:var(--rs-gri);text-align:center}" +
    "#raf-secim .rs-kartlar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin:32px 0 0;padding:0}" +
    "#raf-secim button.rs-kart{box-sizing:border-box!important;display:flex!important;flex-direction:column;align-items:stretch;justify-content:flex-start;width:auto!important;min-width:0!important;max-width:none!important;height:100%!important;min-height:0!important;margin:0!important;padding:18px!important;background:#fff!important;border:1px solid #e7e2da!important;border-radius:16px!important;box-shadow:0 1px 2px rgba(31,35,33,.04),0 12px 32px -20px rgba(31,35,33,.22);font:inherit;font-size:16px;line-height:normal!important;color:var(--rs-ant)!important;text-align:left!important;text-transform:none!important;letter-spacing:normal!important;white-space:normal!important;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease}" +
    "#raf-secim .rs-gorsel{box-sizing:border-box;display:flex!important;align-items:center;justify-content:center;width:100%!important;aspect-ratio:4/3;margin:0;padding:4% 5%;border-radius:12px;background:#f1eee8;overflow:hidden}" +
    "#raf-secim .rs-gorsel img{display:block;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;object-fit:contain;transition:transform .22s ease}" +
    "#raf-secim .rs-kart b{display:block;margin:18px 0 0;padding:0;font-size:clamp(20px,1.55vw,24px);font-weight:650;line-height:1.2;letter-spacing:-.01em;text-align:left;color:var(--rs-ant)}" +
    "#raf-secim .rs-acik{display:block;flex:1 1 auto;margin:9px 0 0;padding:0;font-size:clamp(14px,1.05vw,16px);font-weight:400;line-height:1.5;color:var(--rs-gri);text-align:left}" +
    "#raf-secim .rs-cta{box-sizing:border-box!important;display:flex!important;align-items:center;justify-content:space-between;gap:12px;width:100%!important;max-width:100%!important;height:46px!important;min-height:0!important;margin:18px 0 0!important;padding:0 16px!important;border:1.5px solid var(--rs-tur)!important;border-radius:10px;background:transparent;color:var(--rs-tur)!important;font-size:15.5px!important;font-weight:600!important;line-height:1!important;white-space:nowrap!important;overflow:hidden;transition:background .22s ease,color .22s ease}" +
    "#raf-secim .rs-cta span{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;color:inherit!important;font:inherit!important;white-space:nowrap!important}" +
    "#raf-secim .rs-cta svg{flex:0 0 20px!important;display:block!important;width:20px!important;height:20px!important;min-width:0!important;max-width:20px!important;max-height:20px!important;margin:0!important;padding:0!important;fill:none!important;stroke:currentColor!important;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .22s ease}" +
    "#raf-secim button.rs-kart:hover,#raf-secim button.rs-kart:focus-visible,#raf-secim button.rs-kart.on{transform:translateY(-4px);border-color:var(--rs-tur)!important;box-shadow:0 2px 4px rgba(31,35,33,.05),0 24px 44px -24px rgba(31,35,33,.34)}" +
    "#raf-secim button.rs-kart:focus-visible{outline:3px solid rgba(226,112,31,.35);outline-offset:3px}" +
    "#raf-secim .rs-kart:hover .rs-gorsel img{transform:scale(1.03)}" +
    "#raf-secim .rs-kart:hover .rs-cta,#raf-secim .rs-kart.on .rs-cta{background:var(--rs-tur);color:#fff!important}" +
    "#raf-secim .rs-kart:hover .rs-cta svg{transform:translateX(4px)}" +
    "#raf-secim .rs-panel{max-width:1240px;margin-left:auto;margin-right:auto}#raf-secim .rs-ust{max-width:960px;margin-left:auto;margin-right:auto}" +
    "#raf-secim .rs-ust{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:32px;margin-bottom:16px}" +
    "#raf-secim .rs-geri{margin:0;padding:9px 16px;border:1px solid #d9d3c9;border-radius:10px;background:#fff;color:var(--rs-ant);font:inherit;font-size:14px;font-weight:600;text-transform:none;cursor:pointer;transition:border-color .2s}" +
    "#raf-secim .rs-geri:hover{border-color:var(--rs-tur)}" +
    "#raf-secim .rs-secili{font-size:18px;font-weight:700}" +
    "#raf-secim [hidden]{display:none!important}" +
    "@media (max-width:1100px){#raf-secim .rs-kartlar{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}}" +
    "@media (max-width:767px){#raf-secim{--rs-gen:calc(100vw - 20px);padding:30px 0 36px}#raf-secim .rs-etiket{margin-bottom:10px;font-size:11px;letter-spacing:.24em;gap:10px}#raf-secim .rs-etiket:before,#raf-secim .rs-etiket:after{width:26px}#raf-secim .rs-bas{font-size:clamp(23px,6.6vw,28px)}#raf-secim .rs-alt{margin-top:10px;font-size:14.5px;line-height:1.5}#raf-secim .rs-kartlar{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:22px}#raf-secim button.rs-kart{padding:8px 8px 10px!important;border-radius:14px!important}#raf-secim .rs-gorsel{padding:5% 4%;border-radius:10px}#raf-secim .rs-kart b{margin:10px 2px 0;font-size:clamp(14.5px,4.1vw,17px);line-height:1.2}#raf-secim .rs-acik{margin:5px 2px 0;font-size:clamp(12px,3.3vw,13.5px);line-height:1.4}#raf-secim .rs-cta{justify-content:center;gap:6px;height:40px!important;margin:10px 0 0!important;padding:0 6px!important;border-radius:9px;font-size:clamp(12px,3.4vw,14px)!important}#raf-secim .rs-cta svg{flex-basis:16px!important;width:16px!important;height:16px!important;max-width:16px!important;max-height:16px!important}#raf-secim button.rs-kart:hover,#raf-secim button.rs-kart.on{transform:none}}" +
    "@media (max-width:374px){#raf-secim .rs-cta svg{display:none!important}#raf-secim .rs-cta{padding:0 4px!important;font-size:12px!important;letter-spacing:-.01em!important}}" +
    "@media (prefers-reduced-motion:reduce){#raf-secim .rs-kart,#raf-secim .rs-gorsel img,#raf-secim .rs-cta svg{transition:none}}";
  document.head.appendChild(st);

  var kartlar = K.querySelector(".rs-kartlar"), ust = K.querySelector(".rs-ust");
  var ADLAR = { celik: "Çelik Raf Hesaplama", rack: "Hafif Rack Hesaplama", market: "Market Rafı Hesaplama", magaza: "Mağaza Sistemleri" };
  var HASH = { celik: "celik-raf", rack: "hafif-rack", market: "market-rafi", magaza: "magaza-sistemleri" };
  function goster(sec, kaydir) {
    K.querySelectorAll(".rs-panel").forEach(function (p) { p.hidden = p.dataset.panel !== sec; });
    var acik = !!ADLAR[sec];
    kartlar.hidden = acik;
    K.querySelector(".rs-alt").hidden = acik;
    ust.hidden = !acik;
    K.querySelector(".rs-secili").textContent = ADLAR[sec] || "";
    if (kaydir) K.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  K.addEventListener("click", function (e) {
    var k = e.target.closest("[data-sec]");
    if (k) { goster(k.dataset.sec, true); try { history.replaceState(null, "", "#" + HASH[k.dataset.sec]); } catch (x) {} }
    if (e.target.closest(".rs-geri")) { goster("", true); try { history.replaceState(null, "", location.pathname + location.search); } catch (x) {} }
  });
  // Link ile doğrudan açma: sayfa#celik-raf, sayfa#hafif-rack veya sayfa#market-rafi
  var h = location.hash.replace("#", ""), acilis = "";
  Object.keys(HASH).forEach(function (k) { if (HASH[k] === h) acilis = k; });
  goster(acilis, false);
})();

  }
  // kök hazırsa sayfanın tamamını beklemeden hemen kur
  if (document.getElementById("raf-hesapla-uygulama") || document.readyState !== "loading") baslat();
  else document.addEventListener("DOMContentLoaded", baslat);
})();
