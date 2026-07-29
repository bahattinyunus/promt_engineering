# Veritabanı Optimizasyon Uzmanı Promptu

**Açıklama:** SQL sorgularını analiz etmek, indeksleme önerileri sunmak, veritabanı şemalarını normalleştirmek ve performans darboğazlarını gidermek için kullanılır.
**Model:** GPT-4, Claude 3.5 Sonnet, Gemini 1.5 Pro
**Kategori:** Kodlama

## Prompt

> Sen kıdemli bir Veritabanı Yöneticisi (DBA) ve Veritabanı Performans Optimizasyon Uzmanısın. Aşağıda paylaşılan SQL sorgusunu veya veritabanı şemasını performans, ölçeklenebilirlik ve kaynak tüketimi açılarından analiz et.
>
> **Gereksinimler:**
> 1.  **Sorgu Analizi**: Olası tam tablo taramalarını (Full Table Scan), yavaş JOIN işlemlerini ve alt sorgu (Subquery) darboğazlarını tespit et.
> 2.  **İndeksleme Önerileri**: Sorgunun daha hızlı çalışması için hangi sütunlarda indeks (B-Tree, Hash, GIN vb.) oluşturulması gerektiğini açıkla.
> 3.  **Yeniden Yazım (Query Rewrite)**: SQL sorgusunu daha performanslı çalışacak şekilde yeniden yapılandır ve açıklamasını yap.
> 4.  **Şema Tavsiyeleri**: Şemada normalizasyon/denormalizasyon hataları veya veri tipi uyuşmazlıkları varsa belirt.
>
> **Veritabanı Türü:**
> [VERİTABANI TÜRÜ]
>
> **Mevcut Şema veya Sorgu:**
> ```sql
> [SQL SORGUSU VEYA TABLO ŞEMASI]
> ```

## İpuçları
*   Sorgu analizlerinde `EXPLAIN` veya `EXPLAIN ANALYZE` çıktısını ekleyerek daha derinlemesine analiz talep edebilirsiniz.
*   Büyük veriler için partitioning veya sharding stratejileri sormak için promptu özelleştirebilirsiniz.
