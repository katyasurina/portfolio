# Портфоліо — React + TypeScript

Стек: Vite, React 18, TypeScript, React Router, Framer Motion.

## Запуск
```
npm install
npm run dev
```
Збірка: `npm run build` → папка `dist`.

## Що де міняти
- `src/data/site.ts` — ім'я, пошта, Telegram, GitHub, місто, години роботи.
- `src/data/projects.ts` — проєкти (тексти кейсів, стек, посилання, скріншоти).
- `src/data/content.ts` — послуги й ціни, кроки процесу, інструменти, FAQ.
- `public/assets/` — картинки: `me.jpg`, `about-1.jpg`, `about-2.jpg`, `about-3.jpg`, скріншоти проєктів.

## Деплой на Vercel
Залий проєкт на GitHub → vercel.com → Add New → Project → Deploy.
Файл `vercel.json` уже налаштований, щоб працювали сторінки `/case/...`.

## Якщо Windows блокує запуск (Application Control / Smart App Control)
У `package.json` уже є `overrides` з `@rollup/wasm-node`. Видали `node_modules` і `package-lock.json`, потім `npm install` ще раз.
