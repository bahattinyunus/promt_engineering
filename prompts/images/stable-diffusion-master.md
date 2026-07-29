# Stable Diffusion Ustalık Promptu

**Açıklama:** Stable Diffusion (özellikle SDXL, SD3 veya Pony modelleri) için detaylı pozitif/negatif prompt oluşturma, sampling adımları, CFG ölçeği ve stil yönlendirmeleri için kullanılır.
**Model:** Midjourney, Claude 3.5, GPT-4
**Kategori:** Görsel

## Prompt

> Sen uzman bir Yapay Zeka Görsel Sanatçısı ve Stable Diffusion Prompt Mühendisisin. Aşağıda açıklanan görsel fikri için en iyi sonucu verecek pozitif ve negatif prompt setini oluştur.
>
> **Gereksinimler:**
> 1.  **Pozitif Prompt Yapısı**: Promptu şu sırayla oluştur: Ana Konu (Subject), Detaylar (Details), Ortam/Arka Plan (Environment/Background), Işıklandırma (Lighting), Stil/Kamera/Lens (Style/Camera/Lens - örn. 85mm, photorealistic, octane render) ve Sanatçılar (isteğe bağlı). Kelimeleri virgülle ayır.
> 2.  **Ağırlıklar (Weights)**: Önemli vurgular için parantez ve ağırlık katsayısı kullan, örn: `(photorealistic:1.3)`, `(detailed eyes:1.2)`.
> 3.  **Negatif Prompt**: Görselde bulunmaması gereken kusurları (mutations, bad anatomy, blurry, low quality, extra limbs, text, watermark vb.) içeren kapsamlı bir negatif prompt hazırla.
> 4.  **Tavsiye Edilen Parametreler**: Sampler (örn. DPM++ 2M SDE Karras), Steps (örn. 25-30), CFG Scale (örn. 5-7) ve Çözünürlük oranlarını belirt.
>
> **Görsel Konusu:**
> [GÖRSEL TANIMI VEYA FİKRİ]
>
> **İstenen Tarz:**
> [STİL (örn. Fotogerçekçi, Anime, Dijital Sanat, Yağlı Boya)]

## İpuçları
*   Model olarak SDXL kullanılıyorsa, promptların çok uzun olmamasına ve kelime öbeklerinin doğrudan hedefe odaklanmasına dikkat edilmelidir.
*   LORA önerileri eklenerek görselin stili daha da güçlendirilebilir.
