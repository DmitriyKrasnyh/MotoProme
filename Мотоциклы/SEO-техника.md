---
tags: [технический, seo]
updated: 2026-06-17
---

# 🔍 SEO — техническая реализация

> [[MOTO PRIME]] | [[Контент]] | [[Блог]] | [[Стек]] | [[Деплой]]

---

## ✅ Что реализовано

### react-helmet-async
- [x] `<HelmetProvider>` в `main.jsx`
- [x] Динамические `<title>` и `<meta description>` на BikePage
- [x] Default мета-теги в `index.html`

### Open Graph
- [x] `og:type`, `og:title`, `og:description`, `og:image` на BikePage
- [x] `product:price:amount`, `product:price:currency` на BikePage
- [x] Default OG-теги в `index.html` (og:site_name, og:locale)

### schema.org
- [x] `schema.org/Product` JSON-LD на `/bikes/:id`:
  - name, brand, image, description
  - offers: price, priceCurrency, availability (InStock/OutOfStock)
  - aggregateRating: ratingValue, reviewCount (если есть отзывы)

### Индексация
- [x] `robots.txt` — `Disallow: /admin` + ссылка на Sitemap
- [x] `sitemap.xml` — динамический через Express, все мотоциклы из БД

---

## ⏳ Что осталось

### Технический чеклист

- [x] `schema.org/LocalBusiness` на главной странице (название, адрес, телефон, часы работы)
- [x] Canonical URL (`<link rel="canonical">`) на HomePage и BikePage
- [ ] Яндекс.Вебмастер — добавить сайт после деплоя
- [ ] Google Search Console — добавить сайт
- [ ] WebP-изображения — переход на Cloudinary автоматически решает

### Контентный SEO

- [ ] Блог с целевыми запросами (см. [[Блог]])
- [ ] Страницы брендов `/brands/:name` — по запросам «купить Yamaha R1 Москва»
- [ ] Мета-описания для Privacy и Terms

---

## Ключевые страницы для SEO

| URL | Основной запрос | Приоритет |
|---|---|---|
| `/` | «мотосалон москва», «мотоцикл купить» | Высокий |
| `/bikes/:id` | «купить Yamaha R1», «Honda CBR цена» | Высокий |
| `/blog/perviy-mototsikl` | «первый мотоцикл купить» | Средний |
| `/brands/yamaha` | «Yamaha мотоциклы москва» | Средний |

Контентная стратегия: [[Блог]] | [[Контент]]

---

## Vite SPA vs Next.js SSR

| | Vite SPA (текущий) | Next.js SSR |
|---|---|---|
| Индексация | ❌ Боты не видят JS-контент | ✅ Полная |
| Скорость разработки | ✅ Быстрее | Чуть медленнее |
| Миграция | — | Средняя сложность |
| Хостинг | Vercel free | Vercel free |

**Решение:** Пока остаёмся на Vite + helmet-async + sitemap.xml + schema.org. Яндекс научился рендерить SPA — для каталога из ~14 байков этого достаточно. Мигрировать на Next.js при росте до 100+ позиций и когда органический трафик станет приоритетом.
