# kvadroplus

Исходники блога, данные и веб-приложение КвадроПлюс: статьи о квадроциклах в Анапе, галерея, цены и запись на экскурсии.

## Ссылки на приложение

- **Веб-приложение (PWA):** https://kvadroplus.gitverse.site/app/index.html — открывается в браузере, на рабочий стол ставится без APK (Chrome: кнопка «Установить»).
- **Короткая ссылка** (QR-коды, посты, визитки): https://kvadroplus.gitverse.site/app.html
- **VK Mini App:** https://vk.com/app54993534
- **Сообщество ВКонтакте:** https://vk.com/kvadroplusclub
- **Блог:** https://kvadroplus.gitverse.site/

## Публикация сайта (GitVerse Pages)

- Адрес блога: https://kvadroplus.gitverse.site/
- Адрес веб-приложения: https://kvadroplus.gitverse.site/app/index.html (короткая ссылка: https://kvadroplus.gitverse.site/app.html)
- GitVerse Pages не открывает `index.html` в подпапке по адресу `/app/`, поэтому вести на приложение нужно по `/app/index.html` или через редирект `/app.html` (его создаёт workflow).
- Источник публикации: workflow `.gitverse/workflows/pages.yml` (источник «Воркфлоу» в настройках репозитория → Страницы).
- При каждом изменении в `blog/**`, `app/**` и push в `main` workflow собирает каталог `_site` из `blog/p/*.html`, `blog/images`, `blog/og`, `blog/gallery`, JSON-данных и папки `app/` (публикуется в `_site/app/`), переписывает ссылки на `https://kvadroplus.gitverse.site/...` и разворачивает его через `actions/upload-pages-artifact@v1` и `actions/deploy-pages@v1`.
- Проверка целостности данных, страниц и файлов веб-приложения — workflow `.gitverse/workflows/validate-blog.yml`.

## Веб-приложение (`app/`)

- `app/index.html` — вход, `app/assets/app.js` — экраны и логика, `app/assets/styles.css` — темы и вёрстка, `app/assets/data.js` — встроенные данные (офлайн-копия), `app/sw.js` и `app/manifest.webmanifest` — PWA.
- **VK Mini App:** подключён локальный VK Bridge (`app/assets/vk-bridge.min.js`), при запуске во ВКонтакте вызывается `VKWebAppInit`, тема подстраивается под VK, в контактах есть сообщество и кнопка «Поделиться в ВКонтакте», в заявке — канал «ВКонтакте». Регистрация мини-приложения — в `app/VK-MINI-APP.md`; URL для кабинета VK: `https://kvadroplus.gitverse.site/app/index.html`.
- На GitVerse Pages приложение берёт данные с того же домена (`/prices.json`, `/gallery.json`, `/posts.json`), а при недоступности — с GitHub-зеркала, jsDelivr или из встроенной копии.
- Локально `app/index.html` открывается двойным щелчком и работает офлайн на встроенных данных (снимок от 24.12.2026); кнопка «Обновить с сайта» подтягивает свежие данные.
- После обновления статики в `app/` поднимайте версию `CACHE` в `app/sw.js`, чтобы обновился кэш у пользователей.

## GitHub

GitHub-репозиторий используется как зеркало кода и источник данных (raw.githubusercontent.com). GitHub Pages отключён, основная площадка — GitVerse Pages.
