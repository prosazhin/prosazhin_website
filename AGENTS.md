# AGENTS.md

## Проект

[prosazhin.dev](https://prosazhin.dev) — портфолио, веб-резюме и документация open source библиотек на русском и английском языках. Контент хранится в `src/data/`, словарях i18next и MDX.

Node.js 24.x, Next.js 16 (App Router), React 19, TypeScript 6 в strict mode и JavaScript, Tailwind CSS 4, `@prosazhin/pbstyles`, `@prosazhin/pbcomponents` 2.x, Fumadocs. Версии пакетов смотри в `package.json` и `package-lock.json`. Сборка для Vercel использует Webpack и `output: 'standalone'` из `next.config.mjs`.

## Структура

| Путь                                            | Назначение                                                                                                                                                 |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/layout.jsx`                            | Общий layout, язык, тема, провайдеры, шапка и подвал                                                                                                       |
| `src/app/(site)/`                               | Резюме разработчика (`/`) и дизайнера (`/designer`), проекты, сотрудничество, дизайн-система, демо Tailwind Dictionary, заметки, ссылки, приватность и 404 |
| `src/app/docs/` · `src/lib/docs-source.ts`      | Страницы `/docs/*`, навигация Fumadocs, MDX-источник и обработанный Markdown                                                                               |
| `src/app/api/cv/route.ts`                       | Редирект 307 на готовый PDF по `role` и `lang`                                                                                                             |
| `src/app/api/search/route.ts`                   | Поиск по документации Fumadocs                                                                                                                             |
| `src/app/llms.txt/` · `src/app/llms-full.txt/`  | Текстовый указатель и расширенная выгрузка контента                                                                                                        |
| `src/components/` · `src/hooks/` · `src/utils/` | Общие компоненты, хуки и утилиты                                                                                                                           |
| `src/i18n/` · `src/proxy.ts`                    | Словари и выбор языка запроса                                                                                                                              |
| `src/styles/`                                   | Глобальная тема, стили документации и печатного резюме                                                                                                     |

Карьера и матрицы компетенций входят в веб-резюме. Якоря `#career` и `#matrix` находятся в `src/components/resume/index.jsx`.

## Данные и переводы

- В `src/data/` лежат даты, роли, стек, ссылки и метаданные. Локализованные заголовки и описания хранятся в `src/i18n/locales/{ru,en}/`. Обновляй обе локали. Проекты связываются по `slug`, карьера и навыки по `type`, оценки компетенций по `id`.
- `getLocale()` читает `x-locale`, затем `NEXT_LOCALE`, по умолчанию использует `ru`. На страницах `src/proxy.ts` принимает `?lang=ru` и `?lang=en`, передаёт `x-locale` и сохраняет cookie. API и маршруты с точкой в пути исключены из matcher.
- `initTranslations(locale)` возвращает `{ t, resources }` для серверных компонентов. Общий `TranslationsProvider` получает `common` и `pages`. Данные остальных namespaces передавай клиентским компонентам из сервера по мере необходимости.
- Тема берётся из cookie `THEME` через `getTheme()` и задаётся на `html` через `data-theme` и класс `dark`.

## Резюме и PDF

- Веб-резюме использует `src/components/resume/`, печатный шаблон — `src/components/cv/PrintableResume.jsx` и `src/styles/cv-print.css`. `src/utils/resume.ts` задаёт профессии, фильтрацию карьеры и навыков, группировку опыта и набор проектов для каждой роли.
- Четыре PDF лежат в `public/resume/cv-{ru,en}-{developer,designer}.pdf`. Генератор `scripts/generate-resumes.tsx` собирает HTML из тех же данных, встраивает Inter из `@fontsource/inter` и печатает через Playwright Chromium.
- После изменений в списке `scripts/resume-sources.ts` запусти `npm run resume:generate`. Сохраняй изменившиеся PDF вместе с `scripts/resume/sources.sha256`. `npm run resume:check` сравнивает хеш исходников и запускается первым в pre-commit.
- Для публичного сайта и текстовых маршрутов используй основной экспорт `src/data/contacts.js`. `cvContacts` включает телефон для печатного PDF. Ссылки на внешние резюме в текстовых маршрутах берутся из `src/data/resume-profiles.js`.

## Документация и текстовые маршруты

- Разделы в `content/docs/` — `tokenbook`, `pbcomponents`, `pbstyles`, `mixin-dictionary`, `tailwind-dictionary`. У каждой страницы есть пара `.mdx` и `.en.mdx`. При добавлении или перемещении страниц проверь `meta.json` и `meta.en.json`. `docsSource` проверяет совпадение slug между языками.
- API `pbcomponents` описан в `src/components/docs/component-reference.ts`. Эти данные используют `ComponentAPI`, живые примеры `ComponentShowcase` и `llms-full.txt`.
- Страницы `playground.mdx` и `playground.en.mdx` для tailwind-dictionary и mixin-dictionary используют `TokensPlayground` из `src/components/docs/playground/`. Параметр `packageName` выбирает генератор, который загружается лениво в браузере. Превью работает в `iframe` с `sandbox`.
- `/llms.txt` — краткий указатель, `/llms-full.txt` — карьера, навыки, сотрудничество, проекты и MDX-документация с API компонентов. Оба формируются на запрос из тех же данных, что страницы. Язык берут из `?lang=ru` или `?lang=en`, без параметра и при неизвестном значении отвечают по-русски. Ответы содержат `Content-Type: text/plain; charset=utf-8` и `Content-Language`.
- При правке выгрузки MDX смотри `includeProcessedMarkdown` в `src/lib/docs-source.ts` и обработку компонентов в `src/app/llms-full.txt/route.js`. Прогони оба текстовых маршрута в RU и EN. Если dev-сервер отдаёт старый Markdown, проверь на свежем процессе или сборке.

## Соглашения по коду

- Server Components по умолчанию. Клиентские помечай `'use client'`. Компоненты экспортируются по умолчанию. Route Handlers экспортируют методы `GET`, `POST` и т. п. по имени.
- Имена компонентов в PascalCase, утилит, хуков и файлов данных в kebab-case. Используй alias `@/*` для импортов из `src/`. Prettier сортирует импорты и Tailwind-классы.
- Используй утилиты Tailwind и тему `@prosazhin/pbstyles/styles/tailwind/theme.css`. Условные классы собирай через `clsx`. Сохраняй принятые в компоненте брейкпоинты и `print:`-варианты.
- Общие типы находятся в `src/types.ts`. Типы для конкретного модуля могут лежать рядом с реализацией.
- ESLint 9 использует конфигурации Next.js Core Web Vitals и TypeScript. `lint-staged` форматирует staged-файлы и запускает ESLint для `.ts` и `.tsx`. Сообщения коммитов проверяет `commitlint` по Conventional Commits.

## SEO и приватность

- `generateMetadata()` использует `src/utils/get-metadata.ts` для canonical, Open Graph и Twitter Cards. `next-sitemap.config.js` добавляет основные страницы и пути из `content/docs/`. `NEXT_PUBLIC_NODE_ENV=production` задаёт `https://prosazhin.dev` для метаданных и sitemap.
- `src/app/(site)/privacy/page.jsx` использует namespace `privacy`. `CookieBanner` хранит подтверждение в `localStorage` и читает его через `useSyncExternalStore`. Сторонней аналитики нет.
- Сайт использует `next/font/google` для Inter. Сборка скачивает шрифт, браузер посетителя получает файлы с сайта.

## Команды

| Команда                                            | Что делает                                                      |
| -------------------------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                                      | Turbopack, порт 8080                                            |
| `npm run dev:webpack`                              | Dev-сервер Webpack, порт 8080                                   |
| `npm run build`                                    | Production-сборка Webpack, затем генерация sitemap и robots.txt |
| `npm run start`                                    | Локальный запуск собранного сайта                               |
| `npm run lint`                                     | ESLint по проекту                                               |
| `npx tsc --noEmit`                                 | Проверка TypeScript                                             |
| `npx prettier --check <файлы>`                     | Проверка форматирования затронутых файлов                       |
| `npm run resume:generate` · `npm run resume:check` | Генерация PDF и проверка актуальности исходников                |

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
