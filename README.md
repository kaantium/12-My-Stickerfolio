<a name="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/hero-dark.svg">
  <img alt="MyStickerFolio — Eksiğini gör, fazlanı takasla. React 18 · Vite 8 · localStorage · Vercel" src=".github/readme/assets/hero-light.svg" width="100%">
</picture>

<p align="center">
<a href="#genel"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/nav-genel-dark.svg"><img alt="01 Genel Bakış" src=".github/readme/assets/nav-genel-light.svg"></picture></a>
<a href="#nasil"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/nav-nasil-dark.svg"><img alt="02 Nasıl Çalışır" src=".github/readme/assets/nav-nasil-light.svg"></picture></a>
<a href="#kurulum"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/nav-kurulum-dark.svg"><img alt="03 Kurulum" src=".github/readme/assets/nav-kurulum-light.svg"></picture></a>
<a href="#takas"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/nav-takas-dark.svg"><img alt="04 Paylaşım ve Takas" src=".github/readme/assets/nav-takas-light.svg"></picture></a>
<a href="#gelistirme"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/nav-gelistirme-dark.svg"><img alt="05 Geliştirme" src=".github/readme/assets/nav-gelistirme-light.svg"></picture></a>
</p>

<a href="pics/fig01-isaretle-say-tamamla.jpg"><img alt="MyStickerFolio albüm ekranı: üstte toplam, elimde var, eksik ve fazla sayaçları, tamamlanma çubuğu; altta takım kartlarında renkli sticker kutucukları" src="pics/fig01-isaretle-say-tamamla.jpg" width="100%"></a>
<p align="right"><sub><code>FIG. 01</code> &nbsp;İŞARETLE · SAY · TAMAMLA &nbsp;·&nbsp; örnek koleksiyonla</sub></p>

<br>

<a name="genel"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/sec-genel-dark.svg">
  <img alt="01 — Genel Bakış" src=".github/readme/assets/sec-genel-light.svg" width="100%">
</picture>

**MyStickerFolio**, FIFA World Cup 2026 Panini sticker albümünü takip etmek için yazılmış ücretsiz bir web uygulaması. Albümdeki her sticker için üç durum var: eksik, var, fazla. Bir kutucuğa dokunarak durumunu değiştirirsin. Uygulama tamamlanma oranını, eksikleri ve fazlaları anlık olarak hesaplar.

Üyelik ya da sunucu yok. Koleksiyon tarayıcının yerel belleğinde durur. Paylaşmak istediğinde koleksiyonun tamamı tek bir linkin içine gömülür. Bir arkadaşının linkini yapıştırdığında uygulama, iki koleksiyon arasında hangi stickerları takas edebileceğinizi bulur.

Uygulama [mystickerfolio.com](https://www.mystickerfolio.com/) adresinde yayında.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/stats-dark.svg">
  <img alt="1014 sticker, 48 takım ve 3 özel bölüm · 10 arayüz dili · linkte sticker başına 2 bit · sunucu yok" src=".github/readme/assets/stats-light.svg" width="100%">
</picture>

<div align="right"><sub><a href="#top">↑ BAŞA DÖN</a></sub></div>

<a name="nasil"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/sec-nasil-dark.svg">
  <img alt="02 — Nasıl Çalışır" src=".github/readme/assets/sec-nasil-light.svg" width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/flow-dark.svg">
  <img alt="Veri akışı: Paket → Hızlı Ekle → Koleksiyon → Tarayıcı (localStorage) → Paylaş; Koleksiyon ↔ Albüm; Paylaş ↔ Takas analizi" src=".github/readme/assets/flow-light.svg" width="100%">
</picture>

<table>
<tr>
<td width="50%" valign="top">

**Sekmeler**

| Sekme | İşlev |
|:--|:--|
| <kbd>Albüm</kbd> | Tüm takımlar, sayaçlar, arama ve Eksikler / Fazlalar süzgeci |
| <kbd>Fazlalar</kbd> | 2 ve üzeri adetli stickerlar, adet <kbd>−</kbd> <kbd>+</kbd> ile düzenlenir |
| <kbd>Hızlı İşlem</kbd> | Takım kodu ve numarayla arama ya da ekleme |
| <kbd>Ayarlar</kbd> | Tema, dil, yedekle / yükle, sıfırla, SSS |

</td>
<td width="50%" valign="top">

**Sticker durumu**

| Hareket | Sonuç |
|:--|:--|
| <kbd>kutucuğa tıkla</kbd> | Eksik → Var → Fazla → Eksik |
| <kbd>takım kartına tıkla</kbd> | Albüm sayfası açılır, oyuncu adları ve adet sayacıyla |
| <kbd>···</kbd> menüsü | Bölümdeki eksikleri tamamla ya da bölümü sıfırla |
| <kbd>fazla</kbd> rozeti | Kutucuğun köşesinde fazla adedi, ör. `2x` |

</td>
</tr>
</table>

<a href="pics/fig02-hizli-ekle.jpg"><img alt="Hızlı Ekle ekranı: BRA ve 10 yazılmış kutular, Brezilya takım bilgisi, BRA10 için Fazla ×2 durumu ve +1 Fazla Ekle butonu" src="pics/fig02-hizli-ekle.jpg" width="100%"></a>
<p align="right"><sub><code>FIG. 02</code> &nbsp;HIZLI EKLE &nbsp;·&nbsp; paket açarken kod yaz, ekle, sıradaki</sub></p>

<details>
<summary><code>02.1</code> <b>Albüm bölümleri</b> <sub>· 51 bölüm · 1014 sticker</sub></summary>
<br>

| Bölüm | Kod | Sticker |
|:--|:--|:--:|
| World Cup Özel | `00`, `FWC1`–`FWC19` | 20 |
| 48 milli takım | `MEX1`–`MEX20`, `TUR1`–`TUR20` … | 48 × 20 |
| Coca-Cola | `CC1`–`CC14` | 14 |
| Yıldız Sticker | `ES_ARG`, `ES_BRA` … | 20 |

Takım listesi ve sticker kodları `src/App.jsx` içindeki `TEAMS` nesnesinde, albüm sayfasındaki oyuncu adları `STICKER_NAMES` nesnesinde tanımlı.

</details>

<details>
<summary><code>02.2</code> <b>Hızlı İşlem</b> <sub>· kod kutuları · 2 mod</sub></summary>
<br>

Beş kutuya önce takım kodu, sonra numara yazılır: <kbd>B</kbd> <kbd>R</kbd> <kbd>A</kbd> · <kbd>1</kbd> <kbd>0</kbd>. İmleç kutular arasında kendiliğinden ilerler. İki harfli bölümlerde (`CC`, `ES`) üçüncü kutu atlanır. `FWC` için `00` yazmak `00` numaralı stickerı bulur.

| Mod | Ne yapar |
|:--|:--|
| <kbd>Hızlı Ara</kbd> | Stickerın durumunu gösterir, koleksiyonda hiçbir şey değişmez |
| <kbd>Hızlı Ekle</kbd> | Sticker bulununca <kbd>Ekle</kbd> butonu çıkar. Basınca kayıt yapılır, kutular temizlenir, imleç başa döner |

</details>

<details>
<summary><code>02.3</code> <b>Arayüz dilleri</b> <sub>· 10 dil · tarayıcıda hatırlanır</sub></summary>
<br>

Türkçe · English · Français · Deutsch · Español · Português · Italiano · 日本語 · 한국어 · العربية

Arapça seçilince sayfa sağdan sola dizilir. Japonca ve Korece için sistem yazı tipi kullanılır. Seçilen dil `msf_lang` anahtarıyla saklanır. Yeni dil eklemek için bkz. `05.2`.

</details>

<div align="right"><sub><a href="#top">↑ BAŞA DÖN</a></sub></div>

<a name="kurulum"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/sec-kurulum-dark.svg">
  <img alt="03 — Kurulum" src=".github/readme/assets/sec-kurulum-light.svg" width="100%">
</picture>

<table>
<tr>
<td width="33%" valign="top">

**`1` Gereksinimler**

Node.js **20.19+** ya da **22.12+** ve npm.<br>
Vite 8 daha eski Node sürümlerinde çalışmaz.

</td>
<td width="33%" valign="top">

**`2` Kur**

```bash
npm install
```

Bağımlılık yalnızca React ve Vite.

</td>
<td width="33%" valign="top">

**`3` Çalıştır**

```bash
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Albümü doldurmaya başla.

</td>
</tr>
</table>

<details>
<summary><code>03.1</code> <b>Yayına alma</b> <sub>· statik site · Vercel</sub></summary>
<br>

```bash
npm run build     # dist/ klasörüne üretir
npm run preview   # üretilen siteyi yerelde dener
```

`dist/` klasörü düz HTML, JS ve görsellerden oluşur, herhangi bir statik barındırma hizmetine konabilir. Canlı site Vercel'de. Sunucu tarafı kod ya da ortam değişkeni yok.

</details>

<details>
<summary><code>03.2</code> <b>Sorun giderme</b> <sub>· 4 yaygın durum</sub></summary>
<br>

| Belirti | Kontrol et |
|:--|:--|
| `npm run dev` Node sürümü hatası veriyor | `node -v` ile sürümü kontrol et. Vite 8, Node 20.19+ ya da 22.12+ ister. |
| Koleksiyon kayboldu | Tarayıcı verileri ya da gizli sekme temizlenmiş olabilir. **Ayarlar → Yükle** ile son yedeği geri al. |
| Sayfa "View only" yazıyor, düzenlenmiyor | Adres çubuğunda `#share=` ile biten bir paylaşım linki açık. `#` sonrasını silip sayfayı yenile. |
| Görsel indirilmiyor | Mobilde paylaşım menüsü açılır, indirme olmaz. Masaüstünde tarayıcının indirme izinlerini kontrol et. |

</details>

<div align="right"><sub><a href="#top">↑ BAŞA DÖN</a></sub></div>

<a name="takas"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/sec-takas-dark.svg">
  <img alt="04 — Paylaşım ve Takas" src=".github/readme/assets/sec-takas-light.svg" width="100%">
</picture>

Koleksiyonu paylaşmanın iki yolu var: bir link ya da bir görsel. Link karşı tarafta görüntüleme modunda açılır ve takas analizi için kullanılır. Görsel, eksikleri ve fazlaları tek bir PNG'de toplar, sohbet gruplarına atmak içindir.

| Yol | Nasıl |
|:--|:--|
| <kbd>Paylaş → Linki Kopyala</kbd> | `mystickerfolio.com/#share=…` linki. Açan kişi koleksiyonu görür, değiştiremez. |
| <kbd>Paylaş → Görsel Oluştur</kbd> | Eksikler ve fazlalar, isteğe bağlı koleksiyon sahibi adıyla. 2160 px genişlik, yükseklik içeriğe göre. |
| <kbd>Takas → Analiz Et</kbd> | Karşı tarafın linkini yapıştır. Bende fazla olup onda eksik olanlar ve tersi listelenir. |

<table>
<tr>
<td width="50%" valign="top">

<a href="pics/fig03-takas-analizi.jpg"><img alt="Takas Analizi penceresi: Ben verebilirim listesinde 74, O verebilir listesinde 49 sticker" src="pics/fig03-takas-analizi.jpg" width="100%"></a>
<p align="right"><sub><code>FIG. 03</code> &nbsp;TAKAS ANALİZİ</sub></p>

</td>
<td width="50%" valign="top">

<a href="pics/fig04-paylasim-gorseli.jpg"><img alt="Paylaşım görseli: üstte özet sayaçlar, solda takım takım eksikler, sağda fazlalar" src="pics/fig04-paylasim-gorseli.jpg" width="100%"></a>
<p align="right"><sub><code>FIG. 04</code> &nbsp;PAYLAŞIM GÖRSELİ</sub></p>

</td>
</tr>
</table>

<details>
<summary><code>04.1</code> <b>Link biçimi</b> <sub>· sticker başına 2 bit · base64url</sub></summary>
<br>

Her stickerın adedi 0–3 aralığına sıkıştırılır ve 2 bitle yazılır. Dört sticker bir bayt eder, bayt dizisi URL'de güvenli base64 ile kodlanır. Sıra, `TEAMS` nesnesindeki sırayla aynıdır.

```
1014 sticker × 2 bit = 254 bayt → 339 karakter
https://mystickerfolio.com/#share=UxQEFExgQFBURXBV…
```

| Değer | Anlamı |
|:--:|:--|
| `0` | Eksik |
| `1` | Var |
| `2` | Var + 1 fazla |
| `3` | Var + 2 ya da daha fazla |

Veri `#` işaretinden sonra durduğu için tarayıcı onu sunucuya hiç göndermez. Linkte bir sticker için en çok 2 fazla görünür. Tam adetler yalnızca yerel bellekte ve yedek dosyasında korunur.

</details>

<details>
<summary><code>04.2</code> <b>Takas eşleşmesi</b> <sub>· iki koleksiyon · iki liste</sub></summary>
<br>

```
Ben verebilirim = bende adet ≥ 2  ve  onda adet = 0
O verebilir     = onda adet ≥ 2   ve  bende adet = 0
```

İki tarafta da tek adet olan ya da iki tarafta da eksik olan stickerlar listelere girmez.

</details>

<details>
<summary><code>04.3</code> <b>Veri ve gizlilik</b> <sub>· tarayıcıda kalır</sub></summary>
<br>

| Anahtar | İçerik |
|:--|:--|
| `msf2` | Koleksiyon, `{ "BRA10": 2, "TUR7": 1 }` biçiminde. Eksik stickerlar yazılmaz. |
| `msf_lang` | Arayüz dili |
| `msf_dark` | Tema tercihi. İlk açılışta sistem teması kullanılır. |

**Ayarlar → Yedekle**, `msf2` içeriğini `mystickerfolio-backup-YYYY-MM-DD.json` dosyası olarak indirir. **Yükle** aynı dosyayı geri alır. Koleksiyonu başka bir cihazda düzenlemek için bu yol kullanılır. Paylaşım linki yalnızca görüntüleme içindir.

Sayfa, ziyaret istatistikleri için `index.html` içinde Google Analytics yükler. Uygulama koda özel bir analitik olayı göndermez.

</details>

<div align="right"><sub><a href="#top">↑ BAŞA DÖN</a></sub></div>

<a name="gelistirme"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/sec-gelistirme-dark.svg">
  <img alt="05 — Geliştirme" src=".github/readme/assets/sec-gelistirme-light.svg" width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/specs-dark.svg">
  <img alt="Teknik özellikler: React 18.3, Vite 8, JavaScript JSX, localStorage, URL hash ile paylaşım, sunucu gerekmez, Vercel, 10 arayüz dili, açık ve koyu tema, 1014 sticker" src=".github/readme/assets/specs-light.svg" width="100%">
</picture>

<details>
<summary><code>05.1</code> <b>Proje yapısı</b></summary>
<br>

```
MyStickerFolio
├── src/
│   ├── main.jsx        giriş noktası
│   └── App.jsx         tüm uygulama: tema, çeviriler, takımlar, sayfalar
├── public/
│   └── logo.png        uygulama logosu
├── index.html          sayfa iskeleti · meta etiketleri · Google Analytics
├── vite.config.js
├── pics/               ekran görüntüleri (FIG. 01–04)
└── .github/readme/     README içeriği (project.json) · görseller kaantium/kaantium_template kit ile üretilir
```

`App.jsx` içinde sırasıyla tema renkleri (`LIGHT`, `DARK`), çeviriler (`T`), takımlar (`TEAMS`), link kodlama (`encode`, `decode`), oyuncu adları (`STICKER_NAMES`) ve sayfa bileşenleri yer alır.

</details>

<details>
<summary><code>05.2</code> <b>Yeni dil ekle</b> <sub>· 3 adım</sub></summary>
<br>

1. **Çevir.** `T` nesnesine yeni bir dil bloğu ekle. En kolayı `en` bloğunu kopyalayıp çevirmek. `faq` dizisi ve `names` takım adları da bu blokta.
2. **Listele.** `LANG_OPTIONS` dizisine `{ code: "nl", label: "Nederlands (Dutch)" }` gibi bir satır ekle.
3. **Kontrol et.** Ayarlar → Dil menüsünden yeni dili seç, dört sekmeyi ve paylaşım penceresini gez.

</details>

<details>
<summary><code>05.3</code> <b>Sticker listesini değiştir</b> <sub>· link uyumluluğu</sub></summary>
<br>

Paylaşım linkleri `TEAMS` sırasına bağlıdır. Bir sticker eklemek, silmek ya da sırasını değiştirmek, daha önce paylaşılmış bütün linklerin yanlış okunmasına yol açar. Yerel koleksiyonlar ve yedek dosyaları sticker koduyla saklandığı için etkilenmez.

Liste değişecekse yeni stickerları yalnızca sona ekle ya da link biçimine bir sürüm öneki koy.

</details>

<details>
<summary><code>05.4</code> <b>Sürüm notları</b></summary>
<br>

**v1 · 2026**

- [x] 51 bölüm, 1014 sticker ve oyuncu adlı albüm sayfaları
- [x] Eksik → Var → Fazla işaretleme, fazla adet sayacı
- [x] Hızlı Ara ve Hızlı Ekle
- [x] Linkle paylaşım, görüntüleme modu ve takas analizi
- [x] Eksikler ve fazlalar için paylaşım görseli
- [x] 10 dil, açık / koyu tema, JSON yedekleme
- [x] Vite 8'e geçiş, kullanılmayan kod temizliği

</details>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/assets/footer-dark.svg">
  <img alt="KAANTIUM — Her proje bir element." src=".github/readme/assets/footer-light.svg" width="100%">
</picture>
