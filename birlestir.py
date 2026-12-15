"""Seçim ekranı + çelik raf + hafif rack + market rafı kodlarını tek dosyada birleştirir.

Çalıştırma:  python3 birlestir.py
Çıktılar:    kendi-rafini-hesapla.txt  (Ticimax sayfasına yapıştırılacak kod)
             kendi-rafini-hesapla.html (tarayıcıda tek başına açılan deneme sayfası)
"""
from pathlib import Path

d = Path(__file__).parent
kod = (d / "secim-ekrani.html").read_text(encoding="utf-8")
kod = kod.replace("<!--CELIK-->", (d / "raf-hesaplama-kodu.html").read_text(encoding="utf-8").strip())
kod = kod.replace("<!--RACK-->", (d / "hafif-rack-kodu.html").read_text(encoding="utf-8").strip())
kod = kod.replace("<!--MARKET-->", (d / "market-rafi-kodu.html").read_text(encoding="utf-8").strip())
kod = kod.replace("<!--MAGAZA-->", (d / "magaza-kodu.html").read_text(encoding="utf-8").strip())
kod = kod.replace("<!--PDF-->", (d / "pdf-teklif-kodu.html").read_text(encoding="utf-8").strip())
kod = kod.replace("<!--ORTAK-->", (d / "ortak-engel-3d-kodu.html").read_text(encoding="utf-8").strip())
import re


def guvenli_betik(m):
    # Betik içindeki "</" dizileri HTML denetleyicilerinde ve sayfa editörlerinde hata sayılır;
    # JavaScript'te aynı anlama gelen "<\/" ile yazılır.
    return "<script>" + m.group(1).replace("</", "<\\/") + "</script>"


# Not: "</" -> "<\\/" dönüşümü kapalı. HTML5'te betik içindeki "</div>" geçerlidir ve sitede sorunsuz
# kaydedilen sürümde bu dönüşüm yoktu; çok sayıda "<\\/" güvenlik duvarına gizlenmiş kod gibi görünebilir.
# kod = re.sub(r"<script>([\s\S]*?)</script>", guvenli_betik, kod)
assert "<!--" not in kod, "birleşik kodda HTML yorumu kaldı"
# Rakamdan hemen sonra gelen kesme işareti (ör. 97'lik) site güvenlik duvarlarınca SQL saldırısı sanılıp
# kaydetme isteğini engelleyebilir; bu kalıp kodda olmamalı.
riskli = re.findall(r"[0-9]'", kod)
assert not riskli, f"kodda rakam + kesme işareti var ({len(riskli)} adet); metni kesme işaretsiz yazın"
(d / "kendi-rafini-hesapla.txt").write_text(kod, encoding="utf-8")
(d / "kendi-rafini-hesapla.html").write_text(
    '<!doctype html>\n<html lang="tr"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width, initial-scale=1">'
    "<title>Kendi Rafını Kendin Hesapla</title>"
    '<style>body{margin:0;padding:16px;background:#f4f4f4;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}</style>'
    "</head><body>\n" + kod + "\n</body></html>\n",
    encoding="utf-8",
)
print("kendi-rafini-hesapla.txt ve .html oluşturuldu")

# Sözdizimi kontrolü: her <script> bloğu node --check ile denetlenir (node yoksa atlanır).
import shutil
import subprocess
import tempfile

if shutil.which("node"):
    for i, js in enumerate(re.findall(r"<script>([\s\S]*?)</script>", kod)):
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
            f.write(js)
        sonuc = subprocess.run(["node", "--check", f.name], capture_output=True, text=True)
        if sonuc.returncode != 0:
            raise SystemExit(f"{i + 1}. betikte sözdizimi hatası:\n{sonuc.stderr}")
    print("sözdizimi kontrolü: tüm betikler hatasız")

# ---- Tek dosyalık JavaScript sürümü (raf-hesapla.js) ----
# Ticimax panelinden uzun kod göndermek güvenlik duvarına takıldığı için, hesaplayıcının tamamı
# tek bir .js dosyasında toplanır. Sayfaya yalnızca bir <div> ve bu dosyayı çağıran <script src> konur.
import json

statik = re.sub(r"<script>[\s\S]*?</script>", "", kod).strip()
betikler = re.findall(r"<script>([\s\S]*?)</script>", kod)
# Sürüm damgası: içerik değiştiğinde artar. Sayfadaki sabit içerik (data-v) bundan yeni ise
# önbellekteki eski uygulama sayfayı ezmez; sabit içerik en yeni uygulamayı ?v=damga ile yükler.
import hashlib, time
_ozet = hashlib.sha1((statik + "".join(betikler)).encode("utf-8")).hexdigest()
_sf = d / "surum.json"
try: _kayit = json.loads(_sf.read_text(encoding="utf-8"))
except Exception: _kayit = {}
if _kayit.get("ozet") != _ozet:
    _kayit = {"ozet": _ozet, "damga": int(time.time() // 60)}
    _sf.write_text(json.dumps(_kayit) + "\n", encoding="utf-8")
DAMGA = _kayit["damga"]
paket = (
    "/* Kendi Rafını Kendin Hesapla - acarraf.com (birlestir.py ile üretilir, elle düzenlemeyin) */\n"
    "(function () {\n"
    "  function baslat() {\n"
    "    var kok = document.getElementById(\"raf-hesapla-uygulama\");\n"
    "    if (!kok) return;\n"
    "    var ok = kok.dataset.ok;\n"
    "    if (ok && ok !== \"s\") return;\n"
    "    if (ok === \"s\" && +kok.dataset.v > " + str(DAMGA) + ") return; // sayfa daha yeni: eski uygulama dokunmaz\n"
    "    kok.dataset.ok = \"1\";\n"
    "    kok.dataset.v = \"" + str(DAMGA) + "\";\n"
    "    kok.innerHTML = " + json.dumps(statik, ensure_ascii=False) + ";\n"
    + "\n".join(betikler) +
    "\n  }\n"
    "  // kök hazırsa sayfanın tamamını beklemeden hemen kur\n"
    "  if (document.getElementById(\"raf-hesapla-uygulama\") || document.readyState !== \"loading\") baslat();\n"
    "  else document.addEventListener(\"DOMContentLoaded\", baslat);\n"
    "})();\n"
)
(d / "raf-hesapla-uygulama.js").write_text(paket, encoding="utf-8")

# ---- raf-hesapla.js: sabit küçük yükleyici ----
# jsDelivr dal adresini (@dal) uç sunucularında saatlerce eski sürümle önbelleğe alabiliyor. Bu yüzden sitenin
# çağırdığı raf-hesapla.js hiç değişmeyen küçük bir dosyadır: GitHub'dan dalın son kayıt numarasını (commit) öğrenir
# ve uygulamayı o kayda sabitlenmiş adresten (@<sha>) yükler; bu adres her zaman doğru sürümü verir.
# GitHub'a ulaşılamazsa dal adresinden yükler.
yukleyici = """/* Kendi Rafını Kendin Hesapla - acarraf.com yükleyicisi (birlestir.py ile üretilir, elle düzenlemeyin) */
(function () {
  if (window.AcarRafYukleyici) return;
  window.AcarRafYukleyici = 1;
  var DEPO = "kinatawo00/D-KKAN", DAL = "ccr-0392e0ab-f5pjug", DOSYA = "raf-hesapla-uygulama.js", ANAHTAR = "acarRafSurum";
  var yuklendi = false, zaman;
  function yukle(surum) {
    if (yuklendi) return;
    yuklendi = true;
    clearTimeout(zaman);
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/gh/" + DEPO + "@" + surum + "/" + DOSYA + (surum === DAL ? "?v=" + Math.floor(Date.now() / 600000) : "");
    document.head.appendChild(s);
  }
  try {
    var k = JSON.parse(localStorage.getItem(ANAHTAR) || "null");
    if (k && /^[0-9a-f]{40}$/.test(k.s) && Date.now() - k.t < 300000) return yukle(k.s);
  } catch (e) {}
  zaman = setTimeout(function () { yukle(DAL); }, 4000);
  if (!window.fetch) return yukle(DAL);
  fetch("https://api.github.com/repos/" + DEPO + "/commits/" + DAL, { headers: { Accept: "application/vnd.github.sha" } })
    .then(function (r) { if (!r.ok) throw new Error("durum " + r.status); return r.text(); })
    .then(function (sha) {
      sha = sha.trim();
      if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error("geçersiz");
      try { localStorage.setItem(ANAHTAR, JSON.stringify({ s: sha, t: Date.now() })); } catch (e) {}
      yukle(sha);
    })
    .catch(function () { yukle(DAL); });
})();
"""
(d / "raf-hesapla.js").write_text(yukleyici, encoding="utf-8")
# raf-yukle.js: aynı yükleyici yeni adla (Script Yönetimi bunu çağırır; eski adın jsDelivr önbelleği takılı kalmıştı)
(d / "raf-yukle.js").write_text(yukleyici, encoding="utf-8")
if shutil.which("node"):
    for ad in ["raf-hesapla-uygulama.js", "raf-hesapla.js"]:
        sonuc = subprocess.run(["node", "--check", str(d / ad)], capture_output=True, text=True)
        if sonuc.returncode != 0:
            raise SystemExit(ad + " sözdizimi hatası:\n" + sonuc.stderr)
# ---- site-geneli.js: tüm sayfalarda çalışan eklentiler (vitrin ürünlerinde fiyat yerine teklif kutusu)
sg = (d / "site-geneli-kodu.js").read_text(encoding="utf-8")
assert not re.findall(r"[0-9]'", sg), "site-geneli-kodu.js içinde rakam + kesme işareti var"
(d / "site-geneli.js").write_text(sg, encoding="utf-8")
if shutil.which("node"):
    sonuc = subprocess.run(["node", "--check", str(d / "site-geneli.js")], capture_output=True, text=True)
    if sonuc.returncode != 0:
        raise SystemExit("site-geneli.js sözdizimi hatası:\n" + sonuc.stderr)
print("raf-hesapla-uygulama.js oluşturuldu (" + str(len(paket.encode("utf-8"))) + " bayt) ve raf-hesapla.js yükleyicisi yazıldı")


# ---- /raf-hesaplama sayfa içeriği (Ticimax > Sayfa Yönetimi) ----
# Seçim kartları ve stilleri sayfanın HTML'inde hazır gelir (anında görünür); hesaplayıcı arka planda yüklenir.
# Yüklenmeden tıklanan kart adres çubuğuna (#celik-raf gibi) yazılır, hesaplayıcı gelince doğrudan o bölümü açar.
_secim = (d / "secim-ekrani.html").read_text(encoding="utf-8")
_kartlar = _secim[_secim.index('<div id="raf-secim">'):_secim.index('  <div class="rs-ust"')].rstrip() + "\n</div>"
_css_blok = _secim[_secim.index("st.textContent ="):_secim.index("document.head.appendChild(st)")]
_css = "".join(re.findall(r'"((?:[^"\\]|\\.)*)"', _css_blok))
sayfa_icerik = (
    '<div id="raf-hesapla-uygulama" data-ok="s" data-v="' + str(DAMGA) + '">\n<style>' + _css + "</style>\n" + _kartlar + "\n</div>\n"
    "<script>\n"
    "(function () {\n"
    '  var kok = document.getElementById("raf-hesapla-uygulama");\n'
    '  if (!kok.dataset.ok) { kok.dataset.ok = "s"; kok.dataset.v = "' + str(DAMGA) + '"; }\n'
    '  var H = { celik: "celik-raf", rack: "hafif-rack", market: "market-rafi", magaza: "magaza-sistemleri" };\n'
    '  kok.addEventListener("click", function (e) {\n'
    '    if (kok.dataset.ok !== "s") return;\n'
    '    var k = e.target.closest && e.target.closest("[data-sec]");\n'
    "    if (!k) return;\n"
    '    try { history.replaceState(null, "", "#" + H[k.getAttribute("data-sec")]); } catch (x) {}\n'
    '    [].forEach.call(kok.querySelectorAll(".rs-kart"), function (b) { b.classList.toggle("on", b === k); });\n'
    '    var s = k.querySelector(".rs-cta span"); if (s) s.textContent = "Hazırlanıyor…";\n'
    "  });\n"
    '  var b = document.createElement("script");\n'
    '  b.src = "https://cdn.jsdelivr.net/gh/kinatawo00/D-KKAN@ccr-0392e0ab-f5pjug/raf-hesapla-uygulama.js?v=' + str(DAMGA) + '";\n'
    "  document.head.appendChild(b);\n"
    "})();\n"
    "</script>\n"
)
assert not re.findall(r"[0-9]'", sayfa_icerik), "sayfa içeriğinde rakam + kesme işareti var"
(d / "panel-kodlari" / "raf-hesaplama-sayfa-icerigi.txt").write_text(sayfa_icerik, encoding="utf-8")
print("panel-kodlari/raf-hesaplama-sayfa-icerigi.txt yazıldı (%d bayt)" % len(sayfa_icerik.encode("utf-8")))
