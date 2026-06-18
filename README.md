# MOTO PRIME

Дилерский сайт мотоциклов — находим и привозим **дешевле рынка** с полным комплектом документов.

**Стек:** React 18 + Vite 5 / Express 4 + Prisma 5 + SQLite

## Быстрый старт

```bash
# Backend (порт 4000)
cd backend && npm install && npm run db:setup && npm run dev

# Frontend (порт 5173)
cd frontend && npm install && npm run dev
```

> `npm run db:setup` = migrate + seed (14 мотоциклов, 8 отзывов). Только при первом запуске.

## Структура проекта

```
├── backend/
│   ├── server.js              — Express, Helmet, CORS, rate limit
│   ├── routes/                — bikes, reviews, applications, auth, stockAlerts
│   ├── routes/admin/          — applications, bikes, reviews (JWT)
│   ├── services/mailer.js     — email-уведомления
│   ├── middleware/requireAuth  — JWT middleware
│   └── prisma/                — schema, client, seed, migrations, dev.db
│
├── frontend/
│   ├── src/
│   │   ├── api/               — client.js, admin.js
│   │   ├── context/           — AppContext (фильтры, сравнение, избранное, модалки)
│   │   ├── hooks/             — useFocusTrap, useAdmin
│   │   ├── data/              — articles.js (блог)
│   │   ├── utils/             — format.js + тесты (Vitest)
│   │   ├── components/
│   │   │   ├── Navbar/        — фикс. header, бургер-меню, ссылка на блог
│   │   │   ├── Hero/          — split-layout, вращающийся бейдж
│   │   │   ├── Stats/         — count-up анимация
│   │   │   ├── HowItWorks/    — 3 шага + trust bar + кнопка тест-драйв
│   │   │   ├── Testimonials/  — 3 отзыва, savings badges
│   │   │   ├── Catalog/       — фильтры, поиск, сортировка, пагинация, ♥ избранное
│   │   │   ├── Calculator/    — кредитный калькулятор
│   │   │   ├── TradeIn/       — калькулятор трейд-ин (оценка стоимости)
│   │   │   ├── RecentlyViewed/— «Вы смотрели» (localStorage)
│   │   │   ├── CTA/           — призыв к действию
│   │   │   ├── Brands/        — marquee 8 брендов
│   │   │   ├── Footer/        — контакты, соцсети, Яндекс.Карты embed
│   │   │   ├── Logo/          — MotoPrimeLogo SVG-маскот
│   │   │   ├── FloatChat/     — WhatsApp / Telegram кнопки
│   │   │   ├── CompareBar/    — панель сравнения (до 3)
│   │   │   ├── CookieBanner/  — cookie consent
│   │   │   ├── ErrorBoundary  — глобальный перехват ошибок
│   │   │   ├── Admin/         — ApplicationsTable, BikesTable, ReviewsTable
│   │   │   └── modals/        — ApplicationModal, DetailModal, CompareModal, TestDriveModal
│   │   └── pages/
│   │       ├── BikePage       — карточка мотоцикла + похожие
│   │       ├── BrandPage      — SEO-страница бренда
│   │       ├── BlogPage       — индекс статей
│   │       ├── BlogPostPage   — отдельная статья
│   │       ├── AdminPage      — заявки / мотоциклы / отзывы
│   │       ├── AdminLoginPage — JWT-вход
│   │       ├── PrivacyPage    — ФЗ-152
│   │       ├── TermsPage      — пользовательское соглашение
│   │       └── NotFoundPage   — 404
│   ├── public/
│   │   ├── favicon.svg        — кастомный SVG-фавикон
│   │   ├── manifest.json      — PWA
│   │   ├── sw.js              — Service Worker
│   │   └── robots.txt
│   └── vercel.json            — SPA rewrites для Vercel
│
└── Мотоциклы/                 — Obsidian-документация
```

## API

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/bikes` | Все мотоциклы |
| GET | `/api/bikes/:id` | Один мотоцикл |
| GET | `/api/reviews` | Одобренные отзывы |
| POST | `/api/applications` | Создать заявку (rate limit: 5/час) |
| POST | `/api/stock-alerts` | Подписка на поступление (rate limit: 10/час) |
| GET | `/api/health` | Health check для UptimeRobot |
| GET | `/sitemap.xml` | Динамический sitemap |

### Admin (JWT)

| Метод | URL | Описание |
|---|---|---|
| POST | `/api/auth/login` | Логин → JWT |
| GET/PATCH | `/api/admin/applications` | Заявки: список, смена статуса |
| POST/PUT/DELETE | `/api/admin/bikes` | CRUD мотоциклов |
| GET/PATCH/DELETE | `/api/admin/reviews` | Модерация отзывов |

## Тесты

```bash
cd frontend && npm test        # 21 unit-тест (Vitest)
cd frontend && npm run test:watch  # watch mode
```

## Деплой (₽0/мес)

| Слой | Сервис |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| PostgreSQL | Neon |
| Изображения | Cloudinary |
| Email | Resend |
| CDN + DNS | Cloudflare |
| Мониторинг | UptimeRobot |

Подробный чеклист: `Мотоциклы/Деплой.md`

## Дизайн-система

- **Тема:** OLED Dark + Gold (#CA8A04)
- **Шрифты:** Bebas Neue, DM Sans, Barlow Condensed, JetBrains Mono
- **Паттерны:** CSS Modules, CSS-переменные, glass-эффекты, reduced-motion
- **A11y:** WCAG AA контраст, focus trap, aria-labels, role=dialog
