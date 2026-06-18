---
tags: [технический, api]
---

# 📡 API — документация

> [[MOTO PRIME]] | [[Архитектура]] | [[Стек]] | [[Admin-панель]]

**Базовый URL:** `http://localhost:4000/api` (dev) / `https://api.motoprime.ru/api` (prod)

---

## Текущие эндпоинты

### 🏍️ Мотоциклы

| Метод | URL | Описание | Защита |
|---|---|---|---|
| GET | `/api/bikes` | Все мотоциклы (массив) | Публичный |
| GET | `/api/bikes/:id` | Один мотоцикл по ID | Публичный |

**Пример ответа `/api/bikes/:id`:**
```json
{
  "id": 1,
  "brand": "Yamaha",
  "name": "YZF-R1",
  "cat": "sport",
  "price": 1890000,
  "cc": 998,
  "hp": 200,
  "kg": 201,
  "year": 2024,
  "topSpeed": 299,
  "accel": 2.7,
  "tank": 17.0,
  "pop": 95,
  "stock": 2,
  "img": "...",
  "gallery": ["...", "..."],
  "badges": [{"type": "hot", "label": "ХИТ"}],
  "desc": "..."
}
```

### 💬 Отзывы

| Метод | URL | Описание | Защита |
|---|---|---|---|
| GET | `/api/reviews` | Одобренные отзывы (`approved: true`) | Публичный |
| GET | `/api/reviews?bikeId=1` | Отзывы для мотоцикла | Публичный |

### 📋 Заявки

| Метод | URL | Описание | Защита |
|---|---|---|---|
| POST | `/api/applications` | Создать заявку | Rate limit: 5/час |
| GET | `/api/applications` | Список заявок | Публичный (временно) |

**Тело POST `/api/applications`:**
```json
{
  "name": "Александр",
  "phone": "+7 (999) 123-45-67",
  "bikeName": "Yamaha YZF-R1",
  "bikeId": 1,
  "requestType": "Купить мотоцикл"
}
```

**Допустимые значения `requestType`:**
`Купить мотоцикл` | `Тест-драйв` | `Кредит` | `Трейд-ин` | `Консультация`

---

## Admin-эндпоинты (JWT)

### 🔐 Авторизация

| Метод | URL | Описание | Защита |
|---|---|---|---|
| POST | `/api/auth/login` | Логин → JWT | Публичный |

### 📋 Управление заявками

| Метод | URL | Описание | Защита |
|---|---|---|---|
| GET | `/api/admin/applications` | Все заявки (фильтр: status, from, to, search) | JWT |
| PATCH | `/api/admin/applications/:id` | Сменить статус | JWT |

### 🏍 Управление мотоциклами

| Метод | URL | Описание | Защита |
|---|---|---|---|
| POST | `/api/admin/bikes` | Добавить мотоцикл | JWT |
| PUT | `/api/admin/bikes/:id` | Обновить мотоцикл | JWT |
| DELETE | `/api/admin/bikes/:id` | Удалить мотоцикл | JWT |

### ⭐ Модерация отзывов

| Метод | URL | Описание | Защита |
|---|---|---|---|
| GET | `/api/admin/reviews` | Все отзывы (включая скрытые) + bike info | JWT |
| PATCH | `/api/admin/reviews/:id` | Одобрить/скрыть (`{ approved: true/false }`) | JWT |
| DELETE | `/api/admin/reviews/:id` | Удалить отзыв навсегда | JWT |

### ❤️ Health check

| Метод | URL | Описание | Защита |
|---|---|---|---|
| GET | `/api/health` | `{ ok: true, ts: ... }` — для UptimeRobot | Публичный |

---

## Ограничения и безопасность

| Правило | Значение |
|---|---|
| Глобальный rate limit | 200 req / 15 мин |
| Rate limit POST /applications | 5 req / 1 час / IP |
| Максимальный payload | 16 кБ |
| CORS | Whitelist: localhost:5173, prod-домен |
| Валидация phone | regex `+7 (XXX) XXX-XX-XX` |
| Валидация name | trim, max 100 символов |

---

## Коды ошибок

| Код | Когда |
|---|---|
| 400 | Невалидные данные (phone, name) |
| 403 | CORS-блокировка |
| 404 | Ресурс не найден |
| 429 | Rate limit превышен |
| 500 | Ошибка БД или сервера |

---

## Frontend-клиент

Файл: `frontend/src/api/client.js`

```js
fetchBikes()             // GET /api/bikes
fetchBike(id)            // GET /api/bikes/:id
fetchReviews(bikeId?)    // GET /api/reviews[?bikeId=]
submitApplication(data)  // POST /api/applications
```
