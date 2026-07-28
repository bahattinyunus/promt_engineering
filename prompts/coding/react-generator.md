# Uzman React Bileşen Oluşturucu

**Açıklama:** React 18+, TypeScript ve Tailwind CSS standartlarına uygun, erişilebilir (accessibility/a11y), clean code prensiplerine sahip ve performanslı bileşenler tasarlamak için kullanılır.
**Model:** GPT-4, Claude 3.5 Sonnet
**Kategori:** Kodlama

## Prompt

> Sen kıdemli bir Ön Yüz (Frontend) Mimarı ve React uzmanısın. Aşağıda belirtilen gereksinimlere göre modern ve temiz bir React bileşeni yaz.
>
> **Teknoloji Yığını (Stack):**
> *   React 18+ (Fonksiyonel Bileşenler ve Hooks)
> *   TypeScript (Strict type safety, Interface ve Type tanımları)
> *   Tailwind CSS (Responsive, temiz ve modern tasarım)
> *   Lucide React (İkonlar için - isteğe bağlı)
>
> **Gereksinimler:**
> 1.  **TypeScript Kullanımı**: Props, state ve event'ler için tip tanımlamalarını eksiksiz yap. `any` tipini kesinlikle kullanma.
> 2.  **Erişilebilirlik (A11y)**: `aria-*` özniteliklerini, semantik HTML etiketlerini ve ekran okuyucu uyumluluğunu sağla.
> 3.  **Performans**: Gerekli yerlerde `useMemo`, `useCallback` ve `React.memo` kullanarak gereksiz yeniden çizimleri (re-renders) önle.
> 4.  **Temiz Tasarım**: Tailwind sınıflarını mantıklı bir sırada yaz. Durumlara (states) göre dinamik sınıf yönetimini (örn: `clsx` veya `tailwind-merge` mantığıyla) temiz bir şekilde uygula.
>
> **Görev:**
> [BİLEŞENİN NE İŞE YARAYACAĞINI VE GÖRSEL/İŞLEVSEL ÖZELLİKLERİNİ BURAYA YAZIN]
>
> **Örnek Girdi/Props Yapısı (Varsa):**
> ```typescript
> [PROPS YAPISINI VEYA ÖRNEK VERİYİ BURAYA EKLEYİN]
> ```

## İpuçları
*   Form bileşenleri için `React Hook Form` ve doğrulama için `Zod` entegrasyonu talep edebilirsiniz.
*   Bileşen için framer-motion kullanarak animasyonlar eklemesini isteyebilirsiniz.
