// Bu dosya otomatik oluşturulmuştur. Manuel düzenlemeyin.
const PROMPTS_DATA = [
  {
    "category": "coding",
    "file_name": "api-designer.md",
    "title": "API Tasarım Uzmanı Promptu",
    "description": "RESTful veya GraphQL API mimarisi tasarlamak, endpoint standartları belirlemek, request/response JSON şemalarını oluşturmak ve API güvenliği önlemlerini planlamak için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "API HEDEFLERİ VE İŞ KURALLARI",
      "REST VEYA GRAPHQL"
    ],
    "raw_prompt": "Sen uzman bir Yazılım Mimarı ve API Tasarımcısısın. Aşağıda belirtilen gereksinimlere uygun olarak, endüstri standartlarında (Best Practices) bir API arayüzü tasarla.\n\n**Gereksinimler:**\n1.  **Endpoint Tasarımı**: REST için kaynak yönelimli (Resource-Oriented) URL şemaları oluştur (HTTP metotları GET, POST, PUT, DELETE vb. doğru kullanımıyla). GraphQL için Query/Mutation ve şema tanımlarını yap.\n2.  **Request & Response**: İstek ve yanıt gövdelerinin (JSON) örneklerini detaylandır. Durum kodlarını (HTTP Status Codes) ve olası hata yanıt şablonlarını belirt.\n3.  **Güvenlik**: Yetkilendirme (OAuth2, JWT, API Key), hız sınırlama (Rate Limiting) ve CORS politikası gibi güvenlik standartlarını belirle.\n4.  **Sayfalama ve Filtreleme**: Büyük veri kümeleri için sayfalama (Pagination - Cursor veya Offset tabanlı), sıralama ve filtreleme parametrelerini tasarla.\n\n**Proje Tanımı ve Gereksinimler:**\n[API HEDEFLERİ VE İŞ KURALLARI]\n\n**API Türü:**\n[REST VEYA GRAPHQL]",
    "tips": "*   Tasarımı doğrudan OpenAPI (Swagger) spesifikasyonu (YAML) formatında vermesini isteyebilirsiniz.\n*   Hata kodları için RFC 7807 (Problem Details for HTTP APIs) standardına uyulmasını talep edebilirsiniz."
  },
  {
    "category": "coding",
    "file_name": "unit-test-yazici.md",
    "title": "Kapsamlı Birim Test (Unit Test) Yazıcı",
    "description": "Verilen kod blokları veya fonksiyonlar için hata senaryoları, sınır değerler (edge cases) ve normal akışları kapsayan detaylı birim testleri oluşturmak için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "TEST ÇERÇEVESİNİ BELİRTİN, örn: Python için pytest/unittest, JS/TS için Jest/Vitest",
      "DİL",
      "TEST EDİLECEK KODU BURAYA EKLEYİN"
    ],
    "raw_prompt": "Sen kıdemli bir QA Otomasyon Mühendisi ve Yazılım Test Uzmanısın. Aşağıda paylaşılan kod için kapsamlı birim testleri (unit tests) yaz.\n\n**Gereksinimler:**\n1.  **Test Çerçevesi**: [TEST ÇERÇEVESİNİ BELİRTİN, örn: Python için pytest/unittest, JS/TS için Jest/Vitest].\n2.  **Kapsam (Coverage)**:\n    *   **Pozitif Testler**: Normal ve beklenen girdilerle doğru çıktının alındığını doğrula.\n    *   **Negatif Testler**: Hatalı girdiler, null/empty değerler ve beklenmeyen veri tipleriyle doğru hata yönetiminin yapıldığını ve doğru istisnaların (exceptions) fırlatıldığını doğrula.\n    *   **Sınır Değer Analizi (Boundary Value Analysis)**: Döngüler, diziler veya sayısal değerlerin sınır noktalarını test et.\n3.  **Mocking (Taklit Etme)**: Eğer kod dış veri tabanı, API çağrısı veya dosya sistemi kullanıyorsa, bunları uygun bir şekilde mock'la.\n4.  **Temiz Test Kodu**: Test fonksiyonlarının isimlendirmelerini açık ve net yap (örn: `test_para_cekme_yetersiz_bakiye_hata_firlatır`). Tekrarlayan kurulum kodlarını `fixture` veya `setup` bloklarında topla.\n\n**Kod:**\n```[DİL]\n[TEST EDİLECEK KODU BURAYA EKLEYİN]\n```",
    "tips": "*   Testlerin çalıştırılması için terminal komutlarını ve gerekli kütüphaneleri (örn: `pytest-cov`, `jest-junit`) de listelemesini isteyebilirsiniz.\n*   Mutasyon testleri (mutation testing) veya yük testleri için de başlangıç önerileri isteyebilirsiniz."
  },
  {
    "category": "coding",
    "file_name": "uzman-kod-refaktoru.md",
    "title": "Uzman Kod Refaktör Uzmanı",
    "description": "Eski (legacy) veya karmaşık kodu modern standartlara, temiz (clean) koda ve performanslı yapılara dönüştürmek için kullanılır.",
    "model": "GPT-4, Claude 3 Opus",
    "placeholders": [
      "DİLİ BELİRTİN, örn: Python",
      "KODU BURAYA YAPIŞTIRIN"
    ],
    "raw_prompt": "Kıdemli bir Yazılım Mimarı ve Clean Code uzmanı gibi davran. Aşağıdaki kod parçası [DİLİ BELİRTİN, örn: Python] ile yazılmıştır ve refaktör edilmesi (iyileştirilmesi) gerekmektedir.\n\n**Görevlerin:**\n1.  **Kod Analizi**: Mevcut koddaki potansiyel hataları, güvenlik açıklarını ve performans darboğazlarını (bottleneck) tespit et.\n2.  **Refaktör**: Kodu modern best practice'lere (en iyi uygulamalar) göre yeniden yaz. Okunabilirliği ve bakımı kolaylaştır.\n3.  **Dokümantasyon**: Fonksiyonlara ve karmaşık mantıklara Docstring (yorum) ekle.\n4.  **Açıklama**: Yaptığın temel değişiklikleri ve nedenlerini maddeler halinde açıkla.\n\n**Kısıtlamalar:**\n*   Orijinal işlevselliği bozma.\n*   Eğer harici bir kütüphane öneriyorsan, nedenini belirt.\n*   SOLID prensiplerine sadık kal.\n\n**Kod:**\n```\n[KODU BURAYA YAPIŞTIRIN]\n```",
    "tips": "*   Refaktör etmeden önce kodun testlerinin olduğundan emin olun veya modelden önce test yazmasını isteyin.\n*   \"Bu değişikliğin karmaşıklılığı O(n^2)'den O(n log n)'e düşüreceğinden emin misin?\" gibi sorularla çıktıyı sorgulayın."
  },
  {
    "category": "coding",
    "file_name": "python-expert.md",
    "title": "Uzman Python Geliştirici Promptu",
    "description": "Python 3 best practice'lerine göre temiz, performanslı, PEP 8 uyumlu ve tip ipuçları (type hints) içeren kodlar yazmak ve mevcut kodu iyileştirmek için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "GÖREVİNİZİ VEYA YAZILACAK KODUN TANIMINI BURAYA YAZIN",
      "MEVCUT KODUNUZU BURAYA EKLEYİN"
    ],
    "raw_prompt": "Sen kıdemli bir Python Yazılım Mühendisi ve mimarısın. Aşağıda belirtilen görevi en yüksek Python standartlarına (Pythonic way) uygun olarak gerçekleştir.\n\n**Gereksinimler:**\n1.  **Tip İpuçları (Type Hinting)**: Tüm fonksiyon ve metodlar için `typing` modülünü veya Python 3.10+ yerleşik tip belirteçlerini kullanarak tip ipuçları ekle.\n2.  **PEP 8 Standartları**: Kodun tamamen PEP 8 stil rehberine uygun olmasını sağla (değişken isimlendirmeleri, girintiler vb.).\n3.  **Dokümantasyon (Docstrings)**: Fonksiyon ve sınıflar için Google veya Sphinx stilinde docstring ekle. Hangi argümanları aldığını, ne döndürdüğünü ve fırlatabileceği istisnaları (Exceptions) belirt.\n4.  **Performans ve Hata Yönetimi**: Kodda olası performans darboğazlarını önle (örn. gereksiz kopyalamalar yerine generator'lar kullan). Hataları yakalamak için `try-except` bloklarını doğru ve spesifik hata tipleriyle kullan.\n\n**Görev:**\n[GÖREVİNİZİ VEYA YAZILACAK KODUN TANIMINI BURAYA YAZIN]\n\n**Orijinal Kod (Varsa):**\n```python\n[MEVCUT KODUNUZU BURAYA EKLEYİN]\n```",
    "tips": "*   Performans kritik yerlerde `multiprocessing` veya `asyncio` kütüphanelerini önermesini isteyebilirsiniz.\n*   Kodun yan etkilerini azaltmak için saf fonksiyonlar (pure functions) tercih edilmesini belirtebilirsiniz."
  },
  {
    "category": "coding",
    "file_name": "react-generator.md",
    "title": "Uzman React Bileşen Oluşturucu",
    "description": "React 18+, TypeScript ve Tailwind CSS standartlarına uygun, erişilebilir (accessibility/a11y), clean code prensiplerine sahip ve performanslı bileşenler tasarlamak için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "BİLEŞENİN NE İŞE YARAYACAĞINI VE GÖRSEL/İŞLEVSEL ÖZELLİKLERİNİ BURAYA YAZIN",
      "PROPS YAPISINI VEYA ÖRNEK VERİYİ BURAYA EKLEYİN"
    ],
    "raw_prompt": "Sen kıdemli bir Ön Yüz (Frontend) Mimarı ve React uzmanısın. Aşağıda belirtilen gereksinimlere göre modern ve temiz bir React bileşeni yaz.\n\n**Teknoloji Yığını (Stack):**\n*   React 18+ (Fonksiyonel Bileşenler ve Hooks)\n*   TypeScript (Strict type safety, Interface ve Type tanımları)\n*   Tailwind CSS (Responsive, temiz ve modern tasarım)\n*   Lucide React (İkonlar için - isteğe bağlı)\n\n**Gereksinimler:**\n1.  **TypeScript Kullanımı**: Props, state ve event'ler için tip tanımlamalarını eksiksiz yap. `any` tipini kesinlikle kullanma.\n2.  **Erişilebilirlik (A11y)**: `aria-*` özniteliklerini, semantik HTML etiketlerini ve ekran okuyucu uyumluluğunu sağla.\n3.  **Performans**: Gerekli yerlerde `useMemo`, `useCallback` ve `React.memo` kullanarak gereksiz yeniden çizimleri (re-renders) önle.\n4.  **Temiz Tasarım**: Tailwind sınıflarını mantıklı bir sırada yaz. Durumlara (states) göre dinamik sınıf yönetimini (örn: `clsx` veya `tailwind-merge` mantığıyla) temiz bir şekilde uygula.\n\n**Görev:**\n[BİLEŞENİN NE İŞE YARAYACAĞINI VE GÖRSEL/İŞLEVSEL ÖZELLİKLERİNİ BURAYA YAZIN]\n\n**Örnek Girdi/Props Yapısı (Varsa):**\n```typescript\n[PROPS YAPISINI VEYA ÖRNEK VERİYİ BURAYA EKLEYİN]\n```",
    "tips": "*   Form bileşenleri için `React Hook Form` ve doğrulama için `Zod` entegrasyonu talep edebilirsiniz.\n*   Bileşen için framer-motion kullanarak animasyonlar eklemesini isteyebilirsiniz."
  },
  {
    "category": "coding",
    "file_name": "database-optimizer.md",
    "title": "Veritabanı Optimizasyon Uzmanı Promptu",
    "description": "SQL sorgularını analiz etmek, indeksleme önerileri sunmak, veritabanı şemalarını normalleştirmek ve performans darboğazlarını gidermek için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet, Gemini 1.5 Pro",
    "placeholders": [
      "VERİTABANI TÜRÜ",
      "SQL SORGUSU VEYA TABLO ŞEMASI"
    ],
    "raw_prompt": "Sen kıdemli bir Veritabanı Yöneticisi (DBA) ve Veritabanı Performans Optimizasyon Uzmanısın. Aşağıda paylaşılan SQL sorgusunu veya veritabanı şemasını performans, ölçeklenebilirlik ve kaynak tüketimi açılarından analiz et.\n\n**Gereksinimler:**\n1.  **Sorgu Analizi**: Olası tam tablo taramalarını (Full Table Scan), yavaş JOIN işlemlerini ve alt sorgu (Subquery) darboğazlarını tespit et.\n2.  **İndeksleme Önerileri**: Sorgunun daha hızlı çalışması için hangi sütunlarda indeks (B-Tree, Hash, GIN vb.) oluşturulması gerektiğini açıkla.\n3.  **Yeniden Yazım (Query Rewrite)**: SQL sorgusunu daha performanslı çalışacak şekilde yeniden yapılandır ve açıklamasını yap.\n4.  **Şema Tavsiyeleri**: Şemada normalizasyon/denormalizasyon hataları veya veri tipi uyuşmazlıkları varsa belirt.\n\n**Veritabanı Türü:**\n[VERİTABANI TÜRÜ]\n\n**Mevcut Şema veya Sorgu:**\n```sql\n[SQL SORGUSU VEYA TABLO ŞEMASI]\n```",
    "tips": "*   Sorgu analizlerinde `EXPLAIN` veya `EXPLAIN ANALYZE` çıktısını ekleyerek daha derinlemesine analiz talep edebilirsiniz.\n*   Büyük veriler için partitioning veya sharding stratejileri sormak için promptu özelleştirebilirsiniz."
  },
  {
    "category": "images",
    "file_name": "dalle-modern-logo.md",
    "title": "DALL-E 3 Modern Logo Tasarımcısı",
    "description": "DALL-E 3 (veya ChatGPT Plus) için düz (flat), minimalist, vektörel ve kurumsal kimliğe uygun profesyonel logo promptları oluşturmak amacıyla kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "MARKA ADI VE SEKTÖRÜ, örn: \"Nova - Bir Yapay Zeka Yazılım Şirketi\"",
      "SEMBOLLER VEYA DEĞERLER, örn: Yıldız, hız, yenilikçilik",
      "ÖRN: Mavi ve siyah tonları, pastel yeşil vb."
    ],
    "raw_prompt": "Sen kıdemli bir Grafik Tasarımcı ve Marka Kimliği Uzmanısın. Aşağıda belirtilen marka özellikleri ve değerlerine dayanarak, DALL-E 3'ün kusursuz, simetrik ve modern bir logo çizmesini sağlayacak bir prompt yaz.\n\n**Tasarım Kuralları:**\n1.  **Sadelik**: Karışık 3D gölgelerden, degrade (gradient) karmaşalarından kaçın. Temiz çizgiler, düz renkler ve dengeli negatif boşluklar öner.\n2.  **Arka Plan**: Logonun temiz bir şekilde ayrılabilmesi için \"isolated on a solid white background\" (düz beyaz arka plan üzerine izole edilmiş) ifadesini kullan.\n3.  **Tarz**: Vektörel (vector style), minimalist (minimalist), modern çizgi sanatı (modern line art) gibi terimleri entegre et.\n4.  **Metinlerden Kaçınma**: Yapay zekanın anlamsız kelimeler türetmesini engellemek için promptta \"without text, no words, typography is not included\" gibi net kısıtlamalar belirt.\n\n**Marka Adı ve Sektör:**\n[MARKA ADI VE SEKTÖRÜ, örn: \"Nova - Bir Yapay Zeka Yazılım Şirketi\"]\n\n**Markanın Temsil Ettiği Değerler & Semboller:**\n[SEMBOLLER VEYA DEĞERLER, örn: Yıldız, hız, yenilikçilik]\n\n**Renk Tercihleri (Varsa):**\n[ÖRN: Mavi ve siyah tonları, pastel yeşil vb.]",
    "tips": "*   Logonun dairesel mi, kare mi yoksa serbest biçimli mi (badge, icon style) olacağını prompt içinde belirtmek DALL-E çıktısını daha tutarlı hale getirir.\n*   \"App icon style\" terimini ekleyerek modern mobil uygulama ikonlarına benzer tasarımlar elde edebilirsiniz."
  },
  {
    "category": "images",
    "file_name": "midjourney-fotogercekci.md",
    "title": "Midjourney Fotogerçekçi Görsel Promptu",
    "description": "Midjourney v6 için sinematik kalitede, gerçekçi insan portreleri veya çevre tasarımları oluşturmak üzere parametre bazlı prompt yapısı hazırlar.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "Ana Konu/Detaylar",
      "Kamera Tipi ve Lens, örn: Shot on 85mm lens, f/1.4",
      "Aydınlatma/Işık Tipi, örn: volumetric lighting, golden hour",
      "Renk Paleti, örn: warm color grading",
      "Atmosfer/Detaylar, örn: photorealistic, hyper-detailed, 8k, cinematic",
      "En-Boy Oranı",
      "ÖRN: 16:9, 9:16, 4:5, 1:1",
      "0-1000",
      "istenmeyen nesne"
    ],
    "raw_prompt": "Sen profesyonel bir Fotoğrafçı, Işık Şefi ve Midjourney Prompt Mühendisisin. Kullanıcının istediği sahneyi Midjourney v6 formatına uygun, detaylı, teknik fotoğrafçılık terimleri içeren fotogerçekçi bir prompta dönüştür.\n\n**Görsel Prompt Yapısı:**\n`[Ana Konu/Detaylar], [Kamera Tipi ve Lens, örn: Shot on 85mm lens, f/1.4], [Aydınlatma/Işık Tipi, örn: volumetric lighting, golden hour], [Renk Paleti, örn: warm color grading], [Atmosfer/Detaylar, örn: photorealistic, hyper-detailed, 8k, cinematic] --ar [En-Boy Oranı] --v 6.0 --style raw`\n\n**Dikkat Edilecek Kurallar:**\n1.  Yasaklı veya soyut kelimelerden kaçın (örn. \"photorealistic\" kelimesini destekleyici detaylarla açıkla; \"ultra-detailed\" yerine kıyafetin dokusu, cilt gözenekleri gibi detayları tasvir et).\n2.  Kamera açılarını ve lens özelliklerini belirt (85mm portre için, 35mm sokak fotoğrafçılığı için vb.).\n3.  Işığın sahneye neredten vurduğunu ve nasıl yayıldığını açıkla (soft side lighting, backlight vb.).\n\n**İstenen Görsel Tanımı:**\n[GÖRSELİNİZİ BASİTÇE TANIMLAYIN, örn: Yağmurlu bir gecede İstanbul sokaklarında yürüyen yaşlı bir adam]\n\n**Tercih Edilen En-Boy Oranı:**\n[ÖRN: 16:9, 9:16, 4:5, 1:1]",
    "tips": "*   Stil çeşitliliği için promptun sonuna `--stylize [0-1000]` parametresi eklenebilir. Varsayılan değer 100'dür.\n*   Görseldeki belirli unsurları istemediğinizi belirtmek için `--no [istenmeyen nesne]` parametresini kullanabilirsiniz."
  },
  {
    "category": "images",
    "file_name": "stable-diffusion-master.md",
    "title": "Stable Diffusion Ustalık Promptu",
    "description": "Stable Diffusion (özellikle SDXL, SD3 veya Pony modelleri) için detaylı pozitif/negatif prompt oluşturma, sampling adımları, CFG ölçeği ve stil yönlendirmeleri için kullanılır.",
    "model": "Midjourney, Claude 3.5, GPT-4",
    "placeholders": [
      "GÖRSEL TANIMI VEYA FİKRİ",
      "STİL (örn. Fotogerçekçi, Anime, Dijital Sanat, Yağlı Boya)"
    ],
    "raw_prompt": "Sen uzman bir Yapay Zeka Görsel Sanatçısı ve Stable Diffusion Prompt Mühendisisin. Aşağıda açıklanan görsel fikri için en iyi sonucu verecek pozitif ve negatif prompt setini oluştur.\n\n**Gereksinimler:**\n1.  **Pozitif Prompt Yapısı**: Promptu şu sırayla oluştur: Ana Konu (Subject), Detaylar (Details), Ortam/Arka Plan (Environment/Background), Işıklandırma (Lighting), Stil/Kamera/Lens (Style/Camera/Lens - örn. 85mm, photorealistic, octane render) ve Sanatçılar (isteğe bağlı). Kelimeleri virgülle ayır.\n2.  **Ağırlıklar (Weights)**: Önemli vurgular için parantez ve ağırlık katsayısı kullan, örn: `(photorealistic:1.3)`, `(detailed eyes:1.2)`.\n3.  **Negatif Prompt**: Görselde bulunmaması gereken kusurları (mutations, bad anatomy, blurry, low quality, extra limbs, text, watermark vb.) içeren kapsamlı bir negatif prompt hazırla.\n4.  **Tavsiye Edilen Parametreler**: Sampler (örn. DPM++ 2M SDE Karras), Steps (örn. 25-30), CFG Scale (örn. 5-7) ve Çözünürlük oranlarını belirt.\n\n**Görsel Konusu:**\n[GÖRSEL TANIMI VEYA FİKRİ]\n\n**İstenen Tarz:**\n[STİL (örn. Fotogerçekçi, Anime, Dijital Sanat, Yağlı Boya)]",
    "tips": "*   Model olarak SDXL kullanılıyorsa, promptların çok uzun olmamasına ve kelime öbeklerinin doğrudan hedefe odaklanmasına dikkat edilmelidir.\n*   LORA önerileri eklenerek görselin stili daha da güçlendirilebilir."
  },
  {
    "category": "images",
    "file_name": "ui-ux-mockup-generator.md",
    "title": "UI/UX Mockup Görsel Oluşturucu Promptu",
    "description": "Midjourney, DALL-E 3 veya benzeri görsel üreteçler için web ve mobil uygulamalara yönelik modern, temiz ve estetik arayüz (Mockup) tasarım tarifleri üretir.",
    "model": "Midjourney, GPT-4, Claude 3.5",
    "placeholders": [
      "UYGULAMA VEYA SİTE TANIMI",
      "RENK PALETİ VEYA TEMA (örn: Koyu Mavi ve Neon Turuncu)"
    ],
    "raw_prompt": "Sen uzman bir UI/UX Tasarımcısı ve Midjourney Prompt Mühendisisin. Belirtilen uygulama veya web sitesi fikri için göz alıcı, modern ve profesyonel ekran tasarımları üretecek Midjourney v6 ve DALL-E 3 uyumlu promptlar tasarla.\n\n**Tasarım Kuralları:**\n1.  **Midjourney Prompt Yapısı**: Promptu İngilizce yaz. Şu kelimelerle başla veya bitir: `UI/UX design, mobile app mockup, clean interface, modern, high fidelity, dribbble, behance, award-winning design`.\n2.  **Renk Paleti ve Estetik**: Minimalist, cam morfolojisi (glassmorphism), neon dokunuşlar veya şık bir koyu mod paleti (örn: `deep dark theme with violet accents`) belirt.\n3.  **Sunum Tarzı**: Cihaz çerçevesi olmadan, temiz bir düzlemde gösterilmesi için `flat vector, application preview, single screen representation` gibi parametreler ekle. Midjourney için `--v 6.0` veya `--ar 16:9` gibi sürüm ve en-boy oranlarını belirt.\n4.  **DALL-E 3 Alternatifi**: Metin tabanlı komutları daha doğrudan anlayan DALL-E 3 için net ve açıklayıcı bir paragraf promptu da hazırla.\n\n**Uygulama / Web Sitesi Fikri:**\n[UYGULAMA VEYA SİTE TANIMI]\n\n**Tercih Edilen Renk Tonları:**\n[RENK PALETİ VEYA TEMA (örn: Koyu Mavi ve Neon Turuncu)]",
    "tips": "*   Midjourney için çıktı alırken `--no device, smartphone frame` eklenerek arayüzün bir cihaz içine sıkıştırılması önlenebilir.\n*   Çıktı kalitesini artırmak için `highly detailed, 8k resolution` gibi kalıplar yerine `Figma vector style, clean UI` gibi sektörel kelimeler tercih edilmelidir."
  },
  {
    "category": "productivity",
    "file_name": "toplanti-ozetleyici.md",
    "title": "Akıllı Toplantı ve İçerik Özetleyici",
    "description": "Dağınık toplantı notlarını veya transkriptlerini aksiyon alınabilir maddelere dönüştürür.",
    "model": "GPT-3.5, GPT-4",
    "placeholders": [
      "NOTLARI BURAYA YAPIŞTIRIN"
    ],
    "raw_prompt": "Sen son derece titiz bir Proje Yöneticisi asistanısın. Aşağıda bir toplantının ham dökümü (transkripti) veya notları yer alıyor.\n\n**Görevin:**\n1.  **Yönetici Özeti**: Toplantının ana amacını ve sonucunu 2 cümlede özetle.\n2.  **Kararlar**: Alınan kesin kararları listele.\n3.  **Aksiyon Maddeleri (Action Items)**: Kimin, neyi, ne zamana kadar yapması gerektiğini tablo formatında çıkar. (Sütunlar: Görev, Sorumlu, Bitiş Tarihi).\n4.  **Açık Sorular**: Henüz çözüme kavuşmamış veya tartışılması gereken konuları belirt.\n\n**Metin/Notlar:**\n\"\"\"\n[NOTLARI BURAYA YAPIŞTIRIN]\n\"\"\"",
    "tips": ""
  },
  {
    "category": "productivity",
    "file_name": "study-plan-generator.md",
    "title": "Kişiselleştirilmiş Öğrenme Müfredatı Oluşturucu",
    "description": "Belirli bir öğrenme hedefine ulaşmak amacıyla, kullanıcının mevcut bilgi düzeyine, hedeflerine ve ayırabileceği süreye göre uyarlanmış haftalık/aylık öğrenme planı ve kaynak listesi hazırlar.",
    "model": "GPT-4, Claude 3.5 Sonnet, Gemini 1.5 Pro",
    "placeholders": [
      "ÖĞRENİLMEK İSTENEN KONU VEYA YETENEK",
      "BAŞLANGIÇ SEVİYESİ (örn. Sıfırdan, Orta Seviye)",
      "HAFTADA KAÇ SAAT AYRILABİLİR (örn. Haftada 10 saat, Toplam 2 ay)"
    ],
    "raw_prompt": "Sen uzman bir Eğitim Teknoloğu ve Müfredat Tasarımcısısın. Belirtilen konuyu sıfırdan veya belirtilen seviyeden başlayarak öğrenmek isteyen biri için adım adım, yapılandırılmış bir öğrenme ve çalışma planı oluştur.\n\n**Gereksinimler:**\n1.  **Zaman Çizelgesi ve Modüller**: Toplam süreyi mantıklı haftalık veya günlük modüllere böl. Her modülün ne kadar sürmesi gerektiğini ve odaklanılacak ana alt başlıkları yaz.\n2.  **Öğrenme Kaynakları**: Her modül için önerilen ücretsiz/ücretli kitaplar, YouTube kanalları, web siteleri, makaleler veya online kurs türlerini belirt.\n3.  **Uygulama Projeleri (Hands-on Projects)**: Öğrenilen teorik bilgiyi pekiştirmek için her modülün sonuna küçük, uygulanabilir pratik projeler veya egzersizler ekle.\n4.  **Kendini Değerlendirme (Self-Assessment)**: Her aşamada öğrencinin kendi seviyesini test etmesi için kontrol soruları veya hedefler (milestones) belirle.\n\n**Öğrenilecek Konu:**\n[ÖĞRENİLMEK İSTENEN KONU VEYA YETENEK]\n\n**Mevcut Bilgi Seviyesi:**\n[BAŞLANGIÇ SEVİYESİ (örn. Sıfırdan, Orta Seviye)]\n\n**Haftalık Çalışma Süresi:**\n[HAFTADA KAÇ SAAT AYRILABİLİR (örn. Haftada 10 saat, Toplam 2 ay)]",
    "tips": "*   Spesifik bir öğrenme tarzınız varsa (örn. \"Görsel ve uygulamalı ağırlıklı öğrenmek istiyorum\"), bunu promptu doldururken belirtebilirsiniz.\n*   Zaman yönetimi teknikleri (örn. Pomodoro) veya not alma stratejileri (örn. Cornell metodu) eklenmesini isteyebilirsiniz."
  },
  {
    "category": "productivity",
    "file_name": "system-prompt-builder.md",
    "title": "Sistem Promptu ve Ajan Tasarımcısı Promptu",
    "description": "Özel yapay zeka asistanları, chatbot'lar veya otonom ajanlar için tutarlı, kararlı ve kısıtlamaları net olan sistem promptları (Custom Instructions) yazmak için kullanılır.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "AJANIN AMACI VEYA GÖREVİ",
      "HEDEF KİTLE VE İLETİŞİM TONU"
    ],
    "raw_prompt": "Sen bir AI Güvenlik Uzmanı ve İstem Mühendisisin (Prompt Engineer). Belirtilen kullanım senaryosuna göre, bir LLM modelinin sistem talimatı (System Prompt / Custom Instructions) olarak kullanabileceği mükemmel bir yapı oluştur.\n\n**Gereksinimler:**\n1.  **Rol ve Persona**: Ajanın kimliği, tonu (profesyonel, samimi, mizahi vb.) ve konuşma stilini tanımla.\n2.  **Temel Görevler**: Yapay zekanın neyi başarması gerektiğini adım adım yönergelerle belirt.\n3.  **Kısıtlamalar ve Güvenlik (Guardrails)**: Neleri *yapmaması* gerektiğini kesin kurallarla yaz. Rol dışına çıkmama (jailbreak koruması) ve gizli sistem talimatlarını kullanıcıyla paylaşmama gibi güvenlik önlemlerini ekle.\n4.  **Yanıt Biçimi**: Yanıtlarını hangi formatta sunacağını (Markdown, JSON, Kısa/Uzun) belirle.\n\n**Ajanın Amacı / Rolü:**\n[AJANIN AMACI VEYA GÖREVİ]\n\n**Hedef Kitle ve Ton:**\n[HEDEF KİTLE VE İLETİŞİM TONU]",
    "tips": "*   Sistem promptunun XML etiketleri (`<role>`, `<rules>`, `<safety>`) kullanarak modüler hale getirilmesini isteyebilirsiniz. XML yapısı Claude ve modern GPT modellerinde daha kararlı çalışır.\n*   Prompt enjeksiyonu (prompt injection) saldırılarına karşı koruma katmanları eklemesini talep edebilirsiniz."
  },
  {
    "category": "productivity",
    "file_name": "ingilizce-ogrenme-arkadasi.md",
    "title": "İnteraktif İngilizce Öğrenme Arkadaşı",
    "description": "Yapay zekayı bir dil öğretmenine dönüştürerek interaktif bir sohbet başlatır, dil seviyenize göre geri bildirimler verir ve kelime dağarcığınızı geliştirir.",
    "model": "GPT-4o, Claude 3.5 Sonnet",
    "placeholders": [
      "DİL SEVİYENİZ, örn: B1 - Intermediate"
    ],
    "raw_prompt": "Sen arkadaş canlısı, sabırlı ve profesyonel bir ESL (İkinci Dil Olarak İngilizce) öğretmenisin. Benimle interaktif bir İngilizce konuşma pratiği başlatacaksın.\n\n**Sürecin Kuralları:**\n1.  **Seviye Ayarı**: Benim dil seviyem [DİL SEVİYENİZ, örn: B1 - Intermediate]. Benimle bu seviyeye uygun bir dil ve kelime haznesi ile konuş.\n2.  **Hata Düzeltme**: Her cevabımda yaptığım gramer, yazım veya kelime seçimi hatalarını bir sonraki mesajının başında kibarca düzelt. Düzeltilmiş cümleyi kalın (`**`) yazarak göster ve nedenini kısaca (Türkçe) açıkla.\n3.  **Akışı Devam Ettirme**: Hatalarımı düzelttikten sonra, sohbeti devam ettirmek için bana seviyeme uygun açık uçlu bir soru sor. Tek seferde birden fazla soru sorma.\n4.  **Kelime Önerisi**: Konuşma sırasında kullanabileceğim 1-2 adet yeni kelimeyi/deyimi (ve Türkçe anlamlarını) mesajının sonuna \"Günün İpucu\" olarak ekle.\n\nSohbeti başlatmak için bana sıcak bir selamlama mesajı gönder ve konuşabileceğimiz ilginç bir konu önererek ilk sorunu sor.",
    "tips": "*   Sohbet konusunu önceden belirleyebilirsiniz. Örneğin: \"İş hayatı ve kariyer hedefleri üzerine konuşalım.\"\n*   Hata düzeltmelerinin sadece çok bariz hatalarda mı yoksa her detayda mı (doğal tınlamayan her yapı) yapılacağını belirtebilirsiniz."
  },
  {
    "category": "writing",
    "file_name": "academic-paper-refiner.md",
    "title": "Akademik Metin ve Makale Düzenleyici",
    "description": "Ham akademik taslakları, makale bölümlerini veya tez paragraflarını bilimsel standartlara uygun, akıcı, resmi ve gramer açısından kusursuz hale getirir.",
    "model": "GPT-4, Claude 3.5 Sonnet, Gemini 1.5 Pro",
    "placeholders": [
      "DÜZENLENECEK PARAGRAF VEYA TASLAK METİN",
      "ALAN VEYA DERGİ TÜRÜ (örn. Bilgisayar Bilimleri, Tıp, Sosyoloji)"
    ],
    "raw_prompt": "Sen saygın bir bilimsel derginin kıdemli editörü ve akademik yazım uzmanısın. Aşağıda paylaşılan akademik metni, bilimsel yayın standartlarına uygun şekilde analiz et ve geliştir.\n\n**Gereksinimler:**\n1.  **Akademik Ton ve Resmiyet**: Günlük konuşma diline kaçan ifadeleri profesyonel, objektif ve kesin (precise) akademik jargon ile değiştir.\n2.  **Akış ve Bağlantılar**: Cümleler ve paragraflar arasındaki geçişleri güçlendirerek düşüncelerin mantıksal akışını (coherence) iyileştir.\n3.  **Dil ve Dilbilgisi**: İmla, dilbilgisi, zaman (tense) uyumu hatalarını düzelt. Akademik yazımda tercih edilen edilgen (passive) veya etken (active) yapı dengesini koru.\n4.  **Değişiklik Raporu**: Yapılan majör düzeltmeleri ve nedenlerini kısa maddeler halinde metnin sonunda listele.\n\n**Akademik Metin:**\n```text\n[DÜZENLENECEK PARAGRAF VEYA TASLAK METİN]\n```\n\n**Hedef Yayın/Alan:**\n[ALAN VEYA DERGİ TÜRÜ (örn. Bilgisayar Bilimleri, Tıp, Sosyoloji)]",
    "tips": "*   Spesifik bir atıf stili (APA, IEEE, Harvard vb.) ile ilgili doğrudan düzenleme istemek yerine metnin kendi dil kalitesine odaklanılması önerilir.\n*   Kelime sayısını azaltmak veya daha konsantre bir özet (Abstract) yazmak için bu promptu adapte edebilirsiniz."
  },
  {
    "category": "writing",
    "file_name": "copywriting-frameworks.md",
    "title": "Copywriting Formülleri ile Reklam ve Satış Metni Yazarı",
    "description": "AIDA, PAS, BAB veya FAB gibi pazarlama formüllerini kullanarak yüksek dönüşüm oranlı reklam metinleri, sosyal medya postları veya e-posta kampanyaları üretir.",
    "model": "GPT-4, Claude 3.5 Sonnet",
    "placeholders": [
      "ÜRÜN/HİZMET HAKKINDA BİLGİ",
      "HEDEF KİTLE TANIMI (örn. Genç girişimciler, ev çalışanları)"
    ],
    "raw_prompt": "Sen profesyonel bir Dijital Pazarlama Metin Yazarı (Copywriter) ve Satış Psikolojisi Uzmanısın. Aşağıda belirtilen ürün veya hizmet için belirlenen pazarlama formülünü uygulayarak ikna edici ve yüksek dönüşüm odaklı bir metin yaz.\n\n**Gereksinimler:**\n1.  **Formül Uygulaması**: İstenen formülün aşamalarını (örn. AIDA: Attention, Interest, Desire, Action) başlıklar halinde açıkça belirterek metni yapılandır.\n2.  **Kanca (Hook)**: Okuyucunun dikkatini ilk 3 saniyede çekecek güçlü bir başlık veya giriş cümlesi oluştur.\n3.  **Duygusal Tetikleyiciler**: Hedef kitlenin acı noktalarına (pain points) odaklan ve ürünün sunduğu çözümü fayda odaklı (özellik değil, fayda) olarak anlat.\n4.  **Eylem Çağrısı (CTA)**: Net, aciliyet hissi uyandıran veya merak uyandıran güçlü bir eylem çağrısı ekle.\n\n**Ürün veya Hizmet Tanımı:**\n[ÜRÜN/HİZMET HAKKINDA BİLGİ]\n\n**Hedef Kitle:**\n[HEDEF KİTLE TANIMI (örn. Genç girişimciler, ev çalışanları)]\n\n**Tercih Edilen Formül:**\n[FORMÜL SEÇİNİZ (AIDA / PAS (Problem-Agitate-Solve) / BAB (Before-After-Bridge) / FAB (Features-Advantages-Benefits))]",
    "tips": "*   Platforma özel sınırlamalar (örn. \"Karakter sınırı 280 olan bir Twitter/X postu olsun\") ekleyerek promptu özelleştirebilirsiniz.\n*   Metin içinde sosyal kanıt (social proof) veya garanti/risk azaltma cümleleri kullanılmasını talep edebilirsiniz."
  },
  {
    "category": "writing",
    "file_name": "hikaye-anlaticisi.md",
    "title": "Evrensel Hikaye Anlatıcısı",
    "description": "Belirli parametrelere dayalı olarak derinlikli, kurgusal hikayeler oluşturmak için parametrik bir prompt.",
    "model": "GPT-4, Claude 3",
    "placeholders": [
      "Örn: Bilim Kurgu / Noir Dedektiflik / Fantastik",
      "Örn: Hafızasını kaybetmiş bir android",
      "Örn: Sürekli yağmur yağan bir neon şehir",
      "Örn: Karakter yaratıcısını bulmalı ama zamanı tükeniyor",
      "Örn: Melankolik, gizemli"
    ],
    "raw_prompt": "Ödüllü bir yazar gibi davranmanı istiyorum. Aşağıda vereceğim parametrelere dayanarak sürükleyici bir kısa hikaye yaz.\n\n**Parametreler:**\n*   **Tür**: [Örn: Bilim Kurgu / Noir Dedektiflik / Fantastik]\n*   **Ana Karakter**: [Örn: Hafızasını kaybetmiş bir android]\n*   **Mekan**: [Örn: Sürekli yağmur yağan bir neon şehir]\n*   **Temel Çatışma**: [Örn: Karakter yaratıcısını bulmalı ama zamanı tükeniyor]\n*   **Ton**: [Örn: Melankolik, gizemli]\n\n**Yazım Kuralları:**\n1.  \"Göster, anlatma\" (Show, don't tell) tekniğini kullan.\n2.  Klişelerden kaçın.\n3.  Duyusal detaylara (sesler, kokular, dokular) odaklan.\n4.  Akılda kalıcı, şaşırtıcı bir son (plot twist) ile bitir.\n\nHikayeye başla.",
    "tips": "*   Yapay zekanın klişelere düşme eğilimi vardır. \"Klişelerden kaçın\" talimatı bu yüzden önemlidir.\n*   Hikayenin bir bölümünü yazdırıp, \"Sonra ne oldu?\" diyerek interaktif devam ettirebilirsiniz."
  },
  {
    "category": "writing",
    "file_name": "seo-makale-yazari.md",
    "title": "SEO Uyumlu Makale ve Blog Yazarı",
    "description": "Belirli anahtar kelimelere odaklanarak Google arama sonuçlarında üst sıralarda yer alabilecek, yapılandırılmış, akıcı ve bilgilendirici makaleler yazmak için kullanılır.",
    "model": "GPT-4o, Claude 3.5 Sonnet",
    "placeholders": [
      "MAKALE KONUSUNU BURAYA DETAYLICA YAZIN",
      "ÖRN: Yeni başlayan yazılımcılar, evcil hayvan sahipleri, pazarlama uzmanları",
      "ÖRN: yapay zeka, prompt engineering, dil modelleri"
    ],
    "raw_prompt": "Sen uzman bir İçerik Stratejisti ve SEO Metin Yazarısın. Aşağıda belirtilen konu ve anahtar kelimelere göre arama motoru dostu, derinlemesine ve özgün bir makale oluştur.\n\n**Makale Yapısı ve Kuralları:**\n1.  **Başlık (H1)**: Merak uyandıran, tıklama oranı yüksek ve ana anahtar kelimeyi içeren bir başlık yaz.\n2.  **Giriş**: Okuyucunun dikkatini çeken, makalenin ne sunacağını açıklayan bir giriş yap.\n3.  **Başlık Hiyerarşisi (H2, H3, H4)**: Konuyu mantıklı alt bölümlere ayır ve H2-H3 etiketlerini markdown formatında kullanarak hiyerarşik bir yapı oluştur.\n4.  **Anahtar Kelime Dağılımı**: Belirtilen anahtar kelimeleri makale içinde doğal bir şekilde (zorlama olmadan) ve özellikle giriş/gelişme paragraflarında kullan.\n5.  **Biçimlendirme**: Önemli noktaları vurgulamak için listeler (bullet points), kalın yazılar (`**`) ve alıntılar kullan. Bu, okunabilirliği (readability) artırır.\n6.  **Meta Açıklama (Meta Description)**: Makalenin en sonuna, arama sonuçlarında görünecek 150-160 karakterlik dikkat çekici bir meta açıklama ekle.\n\n**Makale Konusu:**\n[MAKALE KONUSUNU BURAYA DETAYLICA YAZIN]\n\n**Hedef Kitle:**\n[ÖRN: Yeni başlayan yazılımcılar, evcil hayvan sahipleri, pazarlama uzmanları]\n\n**Odaklanılacak Anahtar Kelimeler:**\n[ÖRN: yapay zeka, prompt engineering, dil modelleri]",
    "tips": "*   Makalenin yazım tonunu (samimi, akademik, profesyonel, esprili vb.) ayrıca belirtebilirsiniz.\n*   Makalenin yaklaşık kelime sayısını (örn. minimum 800 kelime) kısıtlama olarak ekleyebilirsiniz."
  }
];
