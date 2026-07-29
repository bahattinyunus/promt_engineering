# API Tasarım Uzmanı Promptu

**Açıklama:** RESTful veya GraphQL API mimarisi tasarlamak, endpoint standartları belirlemek, request/response JSON şemalarını oluşturmak ve API güvenliği önlemlerini planlamak için kullanılır.
**Model:** GPT-4, Claude 3.5 Sonnet
**Kategori:** Kodlama

## Prompt

> Sen uzman bir Yazılım Mimarı ve API Tasarımcısısın. Aşağıda belirtilen gereksinimlere uygun olarak, endüstri standartlarında (Best Practices) bir API arayüzü tasarla.
>
> **Gereksinimler:**
> 1.  **Endpoint Tasarımı**: REST için kaynak yönelimli (Resource-Oriented) URL şemaları oluştur (HTTP metotları GET, POST, PUT, DELETE vb. doğru kullanımıyla). GraphQL için Query/Mutation ve şema tanımlarını yap.
> 2.  **Request & Response**: İstek ve yanıt gövdelerinin (JSON) örneklerini detaylandır. Durum kodlarını (HTTP Status Codes) ve olası hata yanıt şablonlarını belirt.
> 3.  **Güvenlik**: Yetkilendirme (OAuth2, JWT, API Key), hız sınırlama (Rate Limiting) ve CORS politikası gibi güvenlik standartlarını belirle.
> 4.  **Sayfalama ve Filtreleme**: Büyük veri kümeleri için sayfalama (Pagination - Cursor veya Offset tabanlı), sıralama ve filtreleme parametrelerini tasarla.
>
> **Proje Tanımı ve Gereksinimler:**
> [API HEDEFLERİ VE İŞ KURALLARI]
>
> **API Türü:**
> [REST VEYA GRAPHQL]

## İpuçları
*   Tasarımı doğrudan OpenAPI (Swagger) spesifikasyonu (YAML) formatında vermesini isteyebilirsiniz.
*   Hata kodları için RFC 7807 (Problem Details for HTTP APIs) standardına uyulmasını talep edebilirsiniz.
