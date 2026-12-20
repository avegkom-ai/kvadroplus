# kvadroplus

Исходники блога и данные приложения КвадроПлюс: статьи о квадроциклах в Анапе, галерея и цены.

## Публикация сайта (GitVerse Pages)

- Адрес: https://kvadroplus.gitverse.site/
- Источник публикации: workflow `.gitverse/workflows/pages.yml` (источник «Воркфлоу» в настройках репозитория → Страницы).
- При каждом изменении в `blog/**` и push в `main` workflow собирает каталог `_site` из `blog/p/*.html`, `blog/images`, `blog/og`, `blog/gallery` и JSON-данных, переписывает ссылки на `https://kvadroplus.gitverse.site/...` и разворачивает его через `actions/upload-pages-artifact@v1` и `actions/deploy-pages@v1`.
- Проверка целостности данных и страниц — workflow `.gitverse/workflows/validate-blog.yml`.

## GitHub

GitHub-репозиторий используется как зеркало кода. GitHub Pages отключён, основная площадка — GitVerse Pages.
