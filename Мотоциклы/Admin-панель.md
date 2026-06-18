---
tags: [технический, admin, roadmap]
---

# 🔐 Admin-панель

> [[MOTO PRIME]] | [[API]] | [[Стек]] | [[Деплой]]

> [!todo] Текущий приоритет разработки — Фаза 2

---

## Что должна уметь

### Заявки
- [ ] Таблица всех заявок: дата, имя, телефон, мотоцикл, тип, статус
- [ ] Смена статуса: `новая` → `в работе` → `закрыта` / `отказ`
- [ ] Фильтр по статусу, дате, типу обращения
- [ ] Поиск по имени и телефону
- [ ] Экспорт в CSV

### Каталог
- [ ] Таблица всех мотоциклов с сортировкой
- [ ] Форма добавления нового мотоцикла
- [ ] Форма редактирования существующего
- [ ] Удаление (soft delete — скрыть, не стирать)
- [ ] Управление полем `stock` (количество на складе)
- [ ] Загрузка изображений → Cloudinary/S3

### Отзывы
- [ ] Список всех отзывов с рейтингом
- [ ] Одобрить / скрыть / удалить

---

## Авторизация — JWT

```
POST /api/auth/login
  body: { email, password }
  ответ: { token, expiresIn }

Защищённые роуты:
  Header: Authorization: Bearer <token>
  Middleware requireAuth() проверяет подпись

Хранение пароля:
  bcrypt.hash(password, 10) → сохраняем хеш в .env
  Один admin-аккаунт на старте
```

**Хранение токена на клиенте:** `localStorage.setItem('mp_admin_token', token)`

**Срок действия:** 24 часа (refresh-токен — опционально позже)

---

## Технический план реализации

### Шаг 1 — Backend
```
npm install jsonwebtoken bcrypt
```

- [ ] `backend/routes/auth.js` — POST /api/auth/login
- [ ] `backend/middleware/requireAuth.js` — проверка JWT
- [ ] `backend/routes/admin/applications.js` — CRUD заявок
- [ ] `backend/routes/admin/bikes.js` — CRUD мотоциклов
- [ ] Добавить `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `JWT_SECRET` в `.env`

### Шаг 2 — Frontend
```
(без новых npm-пакетов)
```

- [ ] `frontend/src/pages/AdminLoginPage.jsx` — форма входа
- [ ] `frontend/src/pages/AdminPage.jsx` — главная панели
- [ ] `frontend/src/components/Admin/ApplicationsTable.jsx`
- [ ] `frontend/src/components/Admin/BikeForm.jsx`
- [ ] `frontend/src/hooks/useAdmin.js` — проверка токена, редирект
- [ ] Добавить роут `/admin` в `App.jsx`
- [ ] Protected route — если нет токена → `/admin/login`

### Шаг 3 — Защита маршрутов
```jsx
// Компонент-обёртка для защищённых роутов
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('mp_admin_token');
  return token ? children : <Navigate to="/admin/login" />;
}
```

---

## Дизайн admin-панели

**Стиль:** тёмная тема (уже есть переменные), минимализм, таблицы.

```
/admin/login     ← форма входа (email + пароль)
/admin           ← дашборд: счётчики заявок по статусам
/admin/apps      ← таблица заявок
/admin/bikes     ← список мотоциклов + кнопка "Добавить"
/admin/bikes/new ← форма создания
/admin/bikes/:id ← форма редактирования
```

---

## Приоритет колонок в таблице заявок

| Колонка | Тип | Сортировка |
|---|---|---|
| # | ID | Да |
| Дата | DateTime | Да (по умолч. ↓) |
| Имя | String | Да |
| Телефон | String | Нет |
| Мотоцикл | String? | Нет |
| Тип | Enum | Фильтр |
| Статус | Enum | Фильтр |
| Действие | Кнопки | — |

---

> [!warning] Безопасность
> - JWT_SECRET — минимум 32 символа, только в `.env`
> - `/admin/*` маршруты — не индексировать (`robots.txt: Disallow: /admin`)
> - Брутфорс логина — rate limit 10 попыток / 15 мин на `/api/auth/login`
