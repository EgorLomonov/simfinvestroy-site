# PROMPT.md — контекст проекта для AI-сессий

> Загрузите этот файл в начале сессии, чтобы работать в контексте проекта.
> После значимых изменений (стек, структура, эндпоинты, команды) обновляйте
> этот файл — он должен всегда отражать актуальное состояние.

## Что это за проект

Сайт-визитка компании по ремонту квартир и коммерческих помещений
«СимфИнвестСтрой» (Симферополь). React SPA + PHP-бэкенд для заявок на
хостинге reg.ru.

- Домен: `https://simf-invest-stroy.ru`
- DNS-зона: Cloudflare (`jimmy.ns.cloudflare.com`, `pat.ns.cloudflare.com`)
- Хостинг: reg.ru, корень сайта `/var/www/u3701944/data/www/simf-invest-stroy.ru/`
- Заявки: форма → `/send.php` → e-mail + журнал. Telegram отключён, MAX в коде
  есть, но выключен (пустые токены).

## Стек

- React 19, TypeScript, Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`, тема и переменные в `src/index.css`)
- react-router-dom 7, react-hook-form + zod, react-helmet-async
- Swiper (не используется после замены слайдера на `Hero`), yet-another-react-lightbox
- PHP 8 без фреймворков — `public/send.php`
- `vite-plugin-seo-files` — генерирует `sitemap.xml` и `robots.txt` при сборке

## Команды

```powershell
npm run dev      # http://127.0.0.1:5173
npm run build    # tsc + vite build (+ пререндер)
npm run lint     # oxlint
```

## Ключевые файлы

```
src/
  components/      Header, Footer, Hero, Advantages, About, ServicesLinks,
                   Calculator, WhyUs, HowWeWork, Gallery, LeadForm, ThemeToggle,
                   Seo, RequestForm, RequestModal, MobileCallBar
  data/            contacts.ts, site.ts, services.ts, serviceDetails.ts,
                   pricing.ts, gallery.ts, slider.ts, faq.ts
  lib/             requests.ts, phone.ts, metrica.ts, theme.ts
  pages/           HomePage, ServicePage, PrivacyPage, NotFoundPage
  layouts/         RootLayout.tsx
  router.tsx
public/            статика + send.php + .htaccess
scripts/prerender.mjs   пререндер страниц в dist/
config.php         секреты, лежит ВНЕ корня сайта (gitignored)
```

## Приём заявок

- `public/send.php` принимает POST JSON, валидирует, шлёт e-mail (mail/SMTP)
  и, если задан `token`/`chat_id`, в MAX; пишет `requests.log`.
- `config.php` лежит на уровень выше корня сайта, в git не попадает.
  Поля: `email.to/from/smtp`, `max.token/chat_id`, `allowed_origins`, `log_file`.
- Формат формы: `{ name, phone, city, kvm, page, ts, website, objectType?, comment? }` (площадь `kvm` необязательна).
- Мессенджеры WhatsApp/Telegram — поля в `contacts.ts`; иконки в шапке скрыты, пока ссылки пустые.
- Старый формат `{ text }` временно поддерживается в `send.php`.

## Тема (светлая/тёмная)

- Тёплая бежево-оливковая палитра, шрифт Manrope (подключается в `index.html`).
- Переключатель в шапке (`ThemeToggle`), состояние в `localStorage['theme']`,
  применяется до отрисовки инлайн-скриптом в `index.html`.
- Семантические цвета в `@theme`: `--color-surface`, `--color-ink`,
  `--color-muted`, `--color-line`, `--color-inverse`.
- Тёмная тема — через `html[data-theme="dark"]` и переопределения в `index.css`.
- Анимированный градиент фона: `@keyframes bg-shift` (отключается при
  `prefers-reduced-motion`).

## SEO

- `index.html`: статические title/description/OG + JSON-LD `LocalBusiness`.
- `Seo.tsx` — мета на страницах; `Faq.tsx` — `FAQPage`; `ServicePage` — `@graph`
  из `Service` + `FAQPage` + `BreadcrumbList`.
- `sitemap.xml` и `robots.txt` генерирует `vite-plugin-seo-files`
  (disallow `/send.php`). Вручную их в `public/` держать не нужно.
- Пререндер: `scripts/prerender.mjs` отдаёт готовый HTML для роботов
  (важно для SPA). Выполняется после `vite build`.

## Деплой

1. `npm run build`
2. Залить **содержимое** `dist/` в корень сайта.
3. `.htaccess` — скрытый файл, заливать тоже (SPA-фолбэк, кэш, заголовки).
4. `config.php` — на уровень выше корня сайта, отдельно от `dist`.

## Известные особенности / риски

- `config.php`, `.env`, `requests.log` — gitignored, не коммитить.
- `public/send.php` и `config.php` — правятся отдельно от `dist`.
- SPA: без пререндера поисковики видят пустой `#root`; пререндер это закрывает.
- На сервере был включён `display_errors` — желательно выключить.
- MAX-канал не подключён (нужен владелец: бизнес-профиль и токен).
- Кейсы и отзывы отложены (нужны реальные материалы).
- `worker/` удалён; старый Cloudflare-воркер `tg.*` — по желанию удалить в панели.

## Как проверять перед сдачей

- `npm run build` — без ошибок.
- `npm run lint` — без ошибок.
- Headless-проверка (Puppeteer + локальный Chrome): открыть `/`,
  `/remont-kvartir`, `/kosmeticheskiy-remont`, `/kapitalnyy-remont`,
  `/remont-ofisov`, `/privacy`; проверить title/H1/JSON-LD и что
  `scrollWidth === innerWidth` (нет горизонтального скролла); переключить тему.
- Проверить, что в `dist/<route>/index.html` есть prerendered контент.

## Открытые задачи (можно подхватить)

- [ ] Дополнительные страницы услуг/блог под информационные запросы.
- [ ] Подключить MAX, когда владелец даст токен.
- [ ] Кейсы «до/после» и отзывы.
- [ ] DKIM, автобэкапы, uptime-мониторинг, выключить `display_errors`.
- [ ] Удалить неиспользуемые `swiper`/`HeroSlider`, если больше не нужны.
