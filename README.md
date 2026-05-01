# LifeKeeper

LifeKeeper — Vue 3 + Supabase pet-project в Nuxt-like архитектуре. Приложение помогает хранить важные жизненные сроки: документы, подписки, гарантии, платежи, лекарства и бытовые задачи.

## Что внутри

- Vue 3 + TypeScript + Vite
- Pinia
- Vue Router
- Supabase Auth / Database / Storage-заготовка
- Zod для валидации форм
- Demo-режим без Supabase
- Тёмный продуктовый UI
- Toast-уведомления
- Nuxt-like структура проекта

## Архитектура

```txt
src/
  assets/
    styles/
      main.css
  components/
    auth/
    dashboard/
    layout/
    life/
    ui/
  composables/
  constants/
  layouts/
  pages/
  plugins/
  router/
  schemas/
  services/
  stores/
  types/
  utils/
```

## UI и layout

В этой версии UI-компоненты приведены к единому продуктовому стилю:

- `AppButton`
- `AppInput`
- `AppSelect`
- `AppTextarea`
- `AppBadge`
- `AppModal`
- `AppToasts`
- `StatCard`

Layout устроен как dashboard:

- слева фиксированная рабочая навигация `AppSidebar`;
- справа адаптивная рабочая область `main-layout`;
- внутри правой части есть `main-layout__inner` с ограничением ширины;
- сетки используют `minmax(0, 1fr)`, чтобы карточки и фильтры не создавали горизонтальный скролл.

## Запуск

```bash
npm install
npm run dev
```

## Supabase

Создай `.env` по примеру `.env.example`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

SQL-схема лежит в:

```txt
supabase/schema.sql
```

Если Supabase-переменные не указаны, приложение работает в demo-режиме через localStorage.

## Сборка

```bash
npm run build
```
