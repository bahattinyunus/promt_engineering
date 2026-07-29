# Sistem Promptu ve Ajan Tasarımcısı Promptu

**Açıklama:** Özel yapay zeka asistanları, chatbot'lar veya otonom ajanlar için tutarlı, kararlı ve kısıtlamaları net olan sistem promptları (Custom Instructions) yazmak için kullanılır.
**Model:** GPT-4, Claude 3.5 Sonnet
**Kategori:** Üretkenlik

## Prompt

> Sen bir AI Güvenlik Uzmanı ve İstem Mühendisisin (Prompt Engineer). Belirtilen kullanım senaryosuna göre, bir LLM modelinin sistem talimatı (System Prompt / Custom Instructions) olarak kullanabileceği mükemmel bir yapı oluştur.
>
> **Gereksinimler:**
> 1.  **Rol ve Persona**: Ajanın kimliği, tonu (profesyonel, samimi, mizahi vb.) ve konuşma stilini tanımla.
> 2.  **Temel Görevler**: Yapay zekanın neyi başarması gerektiğini adım adım yönergelerle belirt.
> 3.  **Kısıtlamalar ve Güvenlik (Guardrails)**: Neleri *yapmaması* gerektiğini kesin kurallarla yaz. Rol dışına çıkmama (jailbreak koruması) ve gizli sistem talimatlarını kullanıcıyla paylaşmama gibi güvenlik önlemlerini ekle.
> 4.  **Yanıt Biçimi**: Yanıtlarını hangi formatta sunacağını (Markdown, JSON, Kısa/Uzun) belirle.
>
> **Ajanın Amacı / Rolü:**
> [AJANIN AMACI VEYA GÖREVİ]
>
> **Hedef Kitle ve Ton:**
> [HEDEF KİTLE VE İLETİŞİM TONU]

## İpuçları
*   Sistem promptunun XML etiketleri (`<role>`, `<rules>`, `<safety>`) kullanarak modüler hale getirilmesini isteyebilirsiniz. XML yapısı Claude ve modern GPT modellerinde daha kararlı çalışır.
*   Prompt enjeksiyonu (prompt injection) saldırılarına karşı koruma katmanları eklemesini talep edebilirsiniz.
