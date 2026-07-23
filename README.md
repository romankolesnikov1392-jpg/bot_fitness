# Zakalka

Telegram Mini App — фитнес-трекер для новичков в зале. Монорепозиторий: `backend` (Express + Prisma + SQLite), `frontend` (React + Vite Mini App), `bot` (grammY).

Текущий этап: онбординг (пол → рост → место тренировок) с авторизацией через Telegram initData. Дневник тренировок, база упражнений и геймификация — на следующих этапах.

## Требования

- Node.js 20+
- Бот, зарегистрированный в [@BotFather](https://t.me/BotFather) (нужен `BOT_TOKEN`)
- HTTPS-туннель для фронтенда в dev-режиме — Telegram не откроет Mini App по `http://localhost` (например, [ngrok](https://ngrok.com/) или [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/))

## Установка

```bash
npm install
```

Скопируйте `.env.example` → `.env` в каждом пакете и заполните значения:

```bash
cp backend/.env.example backend/.env
cp bot/.env.example bot/.env
cp frontend/.env.example frontend/.env
```

- `backend/.env` — `BOT_TOKEN` (тот же токен, что у бота), `DATABASE_URL` можно оставить как есть
- `bot/.env` — `BOT_TOKEN`, `MINI_APP_URL` (публичный HTTPS-адрес фронтенда, см. ниже)
- `frontend/.env` — `VITE_API_BASE_URL`, обычно `http://localhost:3001`

## Миграция базы данных

```bash
npm run prisma:migrate -w backend -- --name init
```

Создаёт `backend/prisma/dev.db` и применяет миграцию с моделью `User`. `npx prisma studio -w backend` — посмотреть содержимое БД.

## Запуск в dev-режиме

```bash
npm run dev
```

Поднимает backend (`:3001`), frontend (`:5173`) и бота (long polling) параллельно. Либо по отдельности: `npm run dev:backend`, `npm run dev:frontend`, `npm run dev:bot`.

Чтобы открыть Mini App внутри Telegram:

1. Запустите туннель на порт фронтенда: `ngrok http 5173` (или аналог)
2. Впишите полученный HTTPS-адрес в `bot/.env` как `MINI_APP_URL` и перезапустите бота
3. В Telegram отправьте боту `/start` и нажмите кнопку — откроется Mini App с онбордингом

Онбординг также можно визуально проверить в обычном браузере (`http://localhost:5173`) без Telegram — в dev-режиме экраны рендерятся с моковыми данными, а не через API.

## Сборка

```bash
npm run build
```

## Линт

```bash
npm run lint
```
