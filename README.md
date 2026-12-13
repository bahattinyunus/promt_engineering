# 🚀 Yapay Zeka İletişim Sanatında Ustalaşın

Bu depo, farklı yapay zeka dil modellerinden (ChatGPT, Claude, Gemini, Midjourney vb.) en yüksek verimi alabilmeniz amacıyla hazırlanmış **Prompt Engineering (İstem Mühendisliği)** şablonlarını ve yönetim araçlarını barındırır.

[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PR'lar Bekleniyor](https://img.shields.io/badge/PR'lar-bekleniyor-brightgreen.svg)](CONTRIBUTING.md)
[![Bakım Durumu](https://img.shields.io/badge/Bak%C4%B1m-evet-green.svg)](https://github.com/bahattinyunus/prompt-engineering/graphs/commit-activity)

---

## 📌 İçindekiler
- [Prompt Mühendisliği Nedir?](#-prompt-mühendisliği-nedir)
- [Prompt Kategorileri](#-prompt-kategorileri)
- [Temel Prensipler](#-temel-prensipler)
- [Gelişmiş Prompt Yöneticisi (CLI Araçları)](#-gelişmiş-prompt-yöneticisi-cli-araçları)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

---

## 🤖 Prompt Mühendisliği Nedir?

Prompt Mühendisliği, yapay zeka modellerinden en iyi çıktıları almak için girdileri (prompt'ları) tasarlama sanatıdır. Bu sadece soru sormak değil; modelin nasıl "düşündüğünü" anlamak ve onu bağlam, kısıtlamalar ve örneklerle yönlendirmektir.

> **"Cevabın kalitesi, sorunun kalitesine bağlıdır."**

### Neden Öğrenmelisiniz?
- **Verimlilik**: İlk denemede doğru cevabı alın.
- **Yaratıcılık**: Yapay zekanın bilmediğiniz yeteneklerini keşfedin.
- **Otomasyon**: Güçlü iş akışları ve uygulamalar oluşturun.

---

## 📂 Prompt Kategorileri

Kategorilere ayrılmış prompt koleksiyonumuzu keşfedin:

| Kategori | Açıklama | İçerik |
| :--- | :--- | :--- |
| **[💻 Kodlama](./prompts/coding/)** | Yazılım geliştirme, hata ayıklama, mimari ve testler. | Python Uzmanı, React Oluşturucu, Test Yazıcı, Kod Refaktörü |
| **[✍️ Yazarlık](./prompts/writing/)** | Yaratıcı yazarlık, SEO makaleleri ve içerik üretimi. | Hikaye Anlatıcısı, SEO Makale Yazarı |
| **[🎨 Görsel](./prompts/images/)** | Midjourney ve DALL-E için detaylı görsel oluşturma formülleri. | Midjourney Fotogerçekçi, DALL-E Modern Logo |
| **[🚀 Üretkenlik](./prompts/productivity/)** | Toplantı özetleri, planlama ve dil öğrenme arkadaşları. | Toplantı Özetleyici, İngilizce Öğrenme Arkadaşı |

---

## 💡 Temel Prensipler

### 1. Netlik ve Belirginlik
Kesin olun. "Bir hikaye yaz" yerine şunu deneyin:
> "2050 yılında Mars'ta geçen ve yeni bir bitki türünü keşfeden bir botanikçiye odaklanan bir bilim kurgu kısa öyküsü yaz."

### 2. Bağlam Kraldır (Context)
Yapay zekaya bir rol (Persona) verin.
> "Kıdemli bir Python Geliştiricisi gibi davran. Aşağıdaki kodu performans optimizasyonu açısından incele..."

### 3. İterasyon (Tekrarlama)
İlk prompt nadiren mükemmeldir. Çıktıya göre prompt'unuzu geliştirin ve tekrar deneyin.

### 4. Zero-Shot ve Few-Shot
- **Zero-Shot (Sıfır Atış)**: Örnek vermeden istemek.
- **Few-Shot (Az Örnekli)**: Modeli yönlendirmek için girdi/çıktı örnekleri sağlamak.

### 5. Prompt Geliştirme Akışı (Görsel Rehber)
İyi bir prompt bir kerede yazılmaz, inşa edilir. Aşağıdaki akış, ideal prompt geliştirme sürecini göstermektedir:

```mermaid
graph TD
    A[Fikir / İhtiyaç] --> B(Taslak Prompt Yaz);
    B --> C{Model Çıktısı Nasıl?};
    C -- Kötü / Hatalı --> D[Bağlam Ekle & Kısıtlamaları Belirt];
    C -- Ortalama --> E[Few-Shot Örnekleri Ekle];
    C -- İyi --> F[Optimize Et Token Tasarrufu];
    D --> B;
    E --> B;
    F --> G[🏆 Mükemmel Prompt];
    
    style G fill:#f9f,stroke:#333,stroke-width:2px
    style A fill:#bbf,stroke:#333,stroke-width:2px
```

---

## 🛠️ Gelişmiş Prompt Yöneticisi (CLI Araçları)

Bu depoda promptlarınızı kolayca yönetmenizi, yeni şablonlar eklemenizi ve değişken doldurarak kopyalamanızı / kaydetmenizi sağlayacak gelişmiş bir terminal aracı bulunur.

### `tools/prompt_manager.py` Özellikleri
- **Kategorize Listeleme**: Tüm prompt şablonlarını düzenli bir şekilde listeler.
- **Detaylı Arama**: Başlık, açıklama ve hatta prompt içeriği içinde kelime bazlı arama yapma imkanı sağlar.
- **Dinamik Değişken Doldurma (Variable Replacement)**: Prompt içindeki `[DEĞİŞKENLERİ]` tespit eder ve sizden değerlerini ister, yerlerine yazıp nihai promptu hazırlar.
- **İnteraktif Prompt Oluşturucu (`--create`)**: Terminal üzerinden adım adım yeni bir prompt şablonu oluşturup otomatik olarak doğru kategorinin altına `.md` dosyası olarak yazar.
- **Web Dashboard Derleyicisi (`--build-web`)**: Depodaki tüm promptları ve meta verilerini tek bir JSON yapısına derleyerek Web Kontrol Paneline aktarır.
- **Dışa Aktarma (`--export <indeks>`)**: Değişkenlerini doldurduğunuz promptu doğrudan bir metin dosyası olarak diske kaydeder.
- **Sıfır Bağımlılıkla Panoya Kopyalama**: Hiçbir harici kütüphane (`pyperclip` vb.) kurmanıza gerek kalmadan promptları doğrudan sistem panonuza kopyalar (Windows, macOS ve Linux uyumlu).
- **Zengin Terminal Deneyimi**: ANSI kodları ile renkli ve kolay takip edilebilir arayüz sunar.
- **CLI Argüman Desteği**: Hızlı işlemler için komut satırı parametrelerini destekler.

### Nasıl Kullanılır?

1. Python'un yüklü olduğundan emin olun.
2. Terminal üzerinden projeyi çalıştırın:

```bash
# İnteraktif Menü
python tools/prompt_manager.py

# CLI Argümanları ile Hızlı Listeleme
python tools/prompt_manager.py --list

# Arama Yapma
python tools/prompt_manager.py --search "python"

# Belirli bir indeksteki promptu görüntüleme (örn: 3. prompt)
python tools/prompt_manager.py --info 3

# İnteraktif Yeni Prompt Oluşturma
python tools/prompt_manager.py --create

# Değişkenleri doldurup dışa aktarma (örn: 5. prompt)
python tools/prompt_manager.py --export 5

# Web Dashboard verilerini güncelleme (Derleme)
python tools/prompt_manager.py --build-web
```

---

## 🌐 Web Kontrol Paneli (Web Dashboard)

Promptlarınızı tarayıcı üzerinden görsel ve interaktif olarak yönetmek, filtrelemek ve anında kullanmak için geliştirilmiş modern bir **Web Kontrol Paneli** bulunmaktadır.

### Özellikler
- **Modern Arayüz**: Glassmorphism efektleri ve neon renk geçişleriyle tasarlanmış modern koyu/açık tema desteği.
- **Dinamik Form Oluşturucu**: Seçilen prompttaki `[DEĞİŞKENLERİ]` otomatik okuyarak form girdilerine dönüştürür. Girdileri doldurdukça prompt çıktısını **canlı olarak** günceller.
- **Tek Tıkla Kopyalama & İndirme**: Oluşan nihai promptu anında panoya kopyalayabilir veya `.txt` dosyası olarak indirebilirsiniz.
- **Kategori ve Arama Filtreleri**: Kelime bazlı canlı arama ve kategorilere göre hızlı filtreleme.
- **Sıfır Sunucu Gereksinimi**: Tamamen statik çalışır, yerel olarak `web/index.html` dosyasını tarayıcınızda açmanız yeterlidir.

> [!TIP]
> Depoya yeni promptlar eklediğinizde web arayüzünün güncellenmesi için `python tools/prompt_manager.py --build-web` komutunu çalıştırmanız yeterlidir.

---

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! İster kodlama için harika bir prompt'unuz olsun, ister güzel bir görsel oluşturma tarifiniz, lütfen paylaşın.

Prompt'larınızı nasıl göndereceğinizle ilgili detaylar için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

## 📄 Lisans

Bu proje MIT Lisansı ile lisanslanmıştır - detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

<!-- ARAT-DYNAMICS-BRAND -->
<div align="center">

<h3>🚀 Yapay Zeka İletişim Sanatında Ustalaşın — YAZILIM MİMARİSİ</h3>

<p>
  <i>Sağlam, ölçeklenebilir ve geleceğe hazır yazılım mimarisi için geliştirildi.</i>
</p>

<p>
  <a href="https://github.com/ARAT-DYNAMICS">
    <img src="https://img.shields.io/badge/ARAT_DYNAMICS-ENGINEERING-0B1F3A?style=for-the-badge" alt="Arat Dynamics Engineering" />
  </a>
  <a href="https://github.com/bahattinyunus/promt_engineering#readme">
    <img src="https://img.shields.io/badge/PROJECT%20FOCUS-YAZILIM%20M%C4%B0MAR%C4%B0S%C4%B0-C8102E?style=for-the-badge" alt="PROJECT FOCUS: YAZILIM MİMARİSİ" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/OPEN_SOURCE-ARAT_DYNAMICS-1E293B?style=for-the-badge" alt="Open source by Arat Dynamics" />
  </a>
</p>

<p>
  <strong>Building What Comes Next</strong><br/>
  <sub>Tasarım &amp; Mühendislik: <a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a> &nbsp;·&nbsp; <a href="https://github.com/bahattinyunus"><strong>Bahattin Yunus ÇETİN</strong></a></sub>
</p>

<p>
  <sub><a href="https://github.com/bahattinyunus/promt_engineering#readme">↑ Başa Dön</a></sub>
</p>

</div>
<!-- /ARAT-DYNAMICS-BRAND -->
