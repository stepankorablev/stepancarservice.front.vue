# stepancarservice.front.vue

Frontend-приложение для мульти-тенантной платформы автосервисов (StepanCarService). Реализовано на Vue 3 и предназначено для работы с Auth/Tenant/Detail/Visit сервисами backend-решения.

**Languages:** [Русский](#russian) | [English](#english)

---

# Russian

## Архитектура

Frontend построен по модульному подходу с разделением ответственности:

- **Views** — страницы маршрутизации (Auth, Home, Panel).
- **Components** — переиспользуемые UI и функциональные блоки.
- **Store (Vuex)** — централизованное состояние и бизнес-логика авторизации/уведомлений.
- **Router** — маршрутизация с guard'ами авторизации.
- **Use** — composables (useAuthForm) для переиспользуемой логики форм.
- **Utils** — вспомогательные функции и маппинг ошибок.

## Стек технологий

- Vue 3
- Vue Router
- Vuex
- Axios
- Vee-Validate + Yup
- Bootstrap 5
- ESLint + StandardJS

## Структура проекта

```
src/
  assets/
  components/
    AdminPanelComponents/
    UIComponents/
    TheAdminPanel.vue
    TheFooter.vue
    TheNavBar.vue
    TheUserPanel.vue
  router/
    index.js
  store/
    index.js
    modules/
      alert.module.js
      auth.module.js
  use/
    auth-form.js
  utils/
    errors.js
  views/
    AuthView.vue
    HomeView.vue
    PanelView.vue
  App.vue
  main.js
```

## Маршруты и доступ

| Route | Описание | Требует авторизации |
| --- | --- | --- |
| `/` | Главная страница | нет |
| `/auth` | Вход | нет (редирект, если уже авторизован) |
| `/panel` | Панель пользователя/админа | да |

Проверка авторизации реализована через router guards и getter `auth/isAuthed`.

## Авторизация

Авторизация выполняется через `auth.module.js`:

- Токен, роль и имя сохраняются в `localStorage`.
- Запрос на вход выполняется через Axios.
- Ошибки маппятся через `utils/errors.js`.

## Конфигурация API

На данный момент базовый URL авторизации задан напрямую:

```js
axios.post('https://localhost:7077/login', payload)
```

Планируется вынести URL в `.env`:

```
VUE_APP_API_URL=https://localhost:7077
```

и использовать:

```js
axios.post(`${process.env.VUE_APP_API_URL}/login`, payload)
```

## Быстрый старт

### Предварительные требования

- Node.js 18+
- npm 9+ (или yarn/pnpm)

### Установка

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run serve
```

### Сборка для production

```bash
npm run build
```

### Линтинг

```bash
npm run lint
```

## Ключевые зависимости

- `axios` — HTTP-запросы
- `vue-router` — маршрутизация
- `vuex` — состояние
- `vee-validate` / `yup` — валидация форм
- `bootstrap` — UI

## Статус разработки

Проект находится в активной разработке. UI и интеграции с backend будут расширяться.

---

# English

## Architecture

The frontend follows a modular structure with clear separation of concerns:

- **Views** — routed pages (Auth, Home, Panel).
- **Components** — reusable UI and functional blocks.
- **Store (Vuex)** — centralized state and auth/alerts business logic.
- **Router** — routing with auth guards.
- **Use** — composables (useAuthForm) for reusable form logic.
- **Utils** — helper functions and error mapping.

## Tech Stack

- Vue 3
- Vue Router
- Vuex
- Axios
- Vee-Validate + Yup
- Bootstrap 5
- ESLint + StandardJS

## Project Structure

```
src/
  assets/
  components/
    AdminPanelComponents/
    UIComponents/
    TheAdminPanel.vue
    TheFooter.vue
    TheNavBar.vue
    TheUserPanel.vue
  router/
    index.js
  store/
    index.js
    modules/
      alert.module.js
      auth.module.js
  use/
    auth-form.js
  utils/
    errors.js
  views/
    AuthView.vue
    HomeView.vue
    PanelView.vue
  App.vue
  main.js
```

## Routes and Access

| Route | Description | Auth required |
| --- | --- | --- |
| `/` | Home page | no |
| `/auth` | Login | no (redirect if already authed) |
| `/panel` | User/Admin panel | yes |

Auth checks are handled via router guards and `auth/isAuthed` getter.

## Authentication

Handled in `auth.module.js`:

- Token, role, and name are stored in `localStorage`.
- Login request is done with Axios.
- Errors are mapped via `utils/errors.js`.

## API Configuration

Currently the auth URL is hard-coded:

```js
axios.post('https://localhost:7077/login', payload)
```

Recommended to move it into `.env`:

```
VUE_APP_API_URL=https://localhost:7077
```

and use:

```js
axios.post(`${process.env.VUE_APP_API_URL}/login`, payload)
```

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+ (or yarn/pnpm)

### Install

```bash
npm install
```

### Development server

```bash
npm run serve
```

### Production build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Key Dependencies

- `axios` — HTTP requests
- `vue-router` — routing
- `vuex` — state
- `vee-validate` / `yup` — form validation
- `bootstrap` — UI

## Development Status

Project is under active development. UI and backend integrations will be expanded.
