# PROMPT.md — контекст проекта для AI-сессий

> Загрузите этот файл в начале сессии, чтобы работать в контексте проекта.
> Обновляйте его после значимых изменений (стек, структура, эндпоинты, команды).

## Что это за проект

Одностраничный лендинг + отдельные страницы услуг компании «СимфИнвестСтрой»
(ремонт квартир, частных домов и коммерческих помещений в Симферополе и Крыму).
React SPA + PHP-бэкенд для заявок на reg.ru.

- Домен: `https://simf-invest-stroy.ru`
- DNS: Cloudflare; хостинг: reg.ru, корень `/var/www/u3701944/data/www/simf-invest-stroy.ru/`
- Заявки: форма → `/send.php` → e-mail (с вложением) + журнал. MAX-канал в коде есть, но выключен.

## Стек

- React 19, TypeScript, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`)
- react-router-dom 7, react-hook-form + zod, react-helmet-async
- vite-plugin-seo-files (sitemap/robots), puppeteer-core (пререндер)
- PHP 8 без фреймворков — `public/send.php`

## Команды

```powershell
npm run dev      # http://127.0.0.1:5173
npm run build    # tsc + vite build + пререндер
npm run lint     # oxlint
```

## Ключевые файлы

```
src/
  components/  Header, Hero, ServicesLinks, About, Gallery, WhyUs, HowWeWork,
               Calculator, LeadForm, Footer, Seo, RequestForm, RequestModal,
               MobileCallBar, Preloader
  data/        contacts.ts, site.ts, services.ts, serviceDetails.ts,
               calcConfig.ts, gallery.ts
  lib/         requests.ts, phone.ts, metrica.ts
  pages/       HomePage, ServicePage, PrivacyPage, NotFoundPage
  layouts/     RootLayout.tsx
  router.tsx
  routes-list.js        маршруты для sitemap (vite-plugin-seo-files)
public/       статика + send.php + .htaccess
scripts/prerender.mjs    пререндер страниц в dist/
config.php    секреты, лежит ВНЕ корня сайта (gitignored)
```

## Приём заявок

- `send.php` принимает POST JSON:
  `{ name, phone, city, kvm?, page, ts, website, objectType?, comment?, attachment? }`.
- `attachment` = `{ filename, mime, data(base64) }`, до 2 МБ, только изображения/PDF.
  Файл сохраняется в `uploads/` (вне корня сайта) и вкладывается в письмо (MIME multipart).
- Каналы: e-mail (mail/SMTP) + MAX (выключен) + `requests.log`.
- Защита: honeypot, rate-limit, тайминг, Origin, чистка HTML/управляющих символов, проверка ссылок.

## Тема и дизайн

- Концепция «LIGHT ARCHITECTURE», без тёмной темы.
- Палитра: `#FAF9F6` (фон), `#EFECE6`, `#E8E2D9` (рамки), `#B7A58F` (акцент),
  `#282828` (текст), `#77736D` (второстепенный).
- Шрифт Manrope (подключается в `index.html`).

## Калькулятор

- Ставки и типы — в `data/calcConfig.ts` (редактируются без правки компонентов):
  `calcObjectTypes`, `calcRates` (₽/м²), `materialsRatio`.

## SEO

- `Seo.tsx` — title/description/canonical/OG на страницах.
- `ServicePage` — `@graph` из `Service` + `FAQPage` + `BreadcrumbList`.
- `sitemap.xml`/`robots.txt` генерирует `vite-plugin-seo-files` (маршруты из `routes-list.js`).
- Пререндер: `scripts/prerender.mjs` после `vite build` отдаёт готовый HTML.

## Деплой

1. `npm run build`
2. Залить содержимое `dist/` + `.htaccess` в корень сайта.
3. Обновить `send.php`; `config.php` — на уровень выше корня сайта.

## Известные особенности / риски

- `config.php`, `.env`, `requests.log` — gitignored, не коммитить.
- `vite-plugin-seo-files@2` требует Vite ≤6, у нас Vite 8 → ставить пакеты с `--legacy-peer-deps`.
- Фото проектов на лендинге — DEMO-заглушки; нужны реальные «до/после».
- Ставки калькулятора — демонстрационные.
- Ссылки WhatsApp/Telegram в `contacts.ts` пустые — иконки скрыты, пока не заданы.

## Открытые задачи

- [ ] Реальные фото проектов (до/после) и площади.
- [ ] Подтвердить ставки калькулятора.
- [ ] Указать ссылки WhatsApp/Telegram.
- [ ] Подключить MAX (нужен токен владельца).
- [ ] DKIM, автобэкапы, uptime, выключить `display_errors`.
