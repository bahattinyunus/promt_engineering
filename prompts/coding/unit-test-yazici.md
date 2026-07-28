# Kapsamlı Birim Test (Unit Test) Yazıcı

**Açıklama:** Verilen kod blokları veya fonksiyonlar için hata senaryoları, sınır değerler (edge cases) ve normal akışları kapsayan detaylı birim testleri oluşturmak için kullanılır.
**Model:** GPT-4, Claude 3.5 Sonnet
**Kategori:** Kodlama

## Prompt

> Sen kıdemli bir QA Otomasyon Mühendisi ve Yazılım Test Uzmanısın. Aşağıda paylaşılan kod için kapsamlı birim testleri (unit tests) yaz.
>
> **Gereksinimler:**
> 1.  **Test Çerçevesi**: [TEST ÇERÇEVESİNİ BELİRTİN, örn: Python için pytest/unittest, JS/TS için Jest/Vitest].
> 2.  **Kapsam (Coverage)**:
>     *   **Pozitif Testler**: Normal ve beklenen girdilerle doğru çıktının alındığını doğrula.
>     *   **Negatif Testler**: Hatalı girdiler, null/empty değerler ve beklenmeyen veri tipleriyle doğru hata yönetiminin yapıldığını ve doğru istisnaların (exceptions) fırlatıldığını doğrula.
>     *   **Sınır Değer Analizi (Boundary Value Analysis)**: Döngüler, diziler veya sayısal değerlerin sınır noktalarını test et.
> 3.  **Mocking (Taklit Etme)**: Eğer kod dış veri tabanı, API çağrısı veya dosya sistemi kullanıyorsa, bunları uygun bir şekilde mock'la.
> 4.  **Temiz Test Kodu**: Test fonksiyonlarının isimlendirmelerini açık ve net yap (örn: `test_para_cekme_yetersiz_bakiye_hata_firlatır`). Tekrarlayan kurulum kodlarını `fixture` veya `setup` bloklarında topla.
>
> **Kod:**
> ```[DİL]
> [TEST EDİLECEK KODU BURAYA EKLEYİN]
> ```

## İpuçları
*   Testlerin çalıştırılması için terminal komutlarını ve gerekli kütüphaneleri (örn: `pytest-cov`, `jest-junit`) de listelemesini isteyebilirsiniz.
*   Mutasyon testleri (mutation testing) veya yük testleri için de başlangıç önerileri isteyebilirsiniz.
