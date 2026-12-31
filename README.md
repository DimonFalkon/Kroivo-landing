# Kroivo

[Лендинг Kroivo](https://kroivo.dfworks.ru) на русском языке. [Исходники приложения и релизы](https://github.com/DimonFalkon/Kroivo) находятся в отдельном репозитории.

## Локальный просмотр

Открой `index.html` или запусти `python3 -m http.server 4173 --bind 127.0.0.1` и перейди на [localhost](http://127.0.0.1:4173). Сборка не требуется.

Панорама иллюстрирует разделение и сборку файла. Демонстрация не запрашивает файлы и не вычисляет контрольные суммы посетителя.

## Публикация

При каждом push в `main` [GitHub Actions](https://github.com/DimonFalkon/Kroivo-landing/actions/workflows/deploy.yml) проверяет JavaScript и публикует `index.html`, `style.css`, `main.js` и папку `assets/`. Новые ресурсы добавляй в `assets/`. Workflow сверяет [версию сайта](https://kroivo.dfworks.ru/version.txt) с хешем коммита и проверяет содержимое главной страницы.

Данные подключения хранятся в секретах окружения `production`. Перед слиянием изменений в `main` проверяй правки workflow. Для отката используй `git revert` и отправь новый коммит в `main`.

## Материалы

- Kroivo by [DimonFalkon](https://github.com/DimonFalkon). Логотип и скриншоты из [Kroivo](https://github.com/DimonFalkon/Kroivo) распространяются на условиях [GPL-3.0-only](assets/LICENSE) с [уведомлением об авторстве](assets/NOTICE).
- Шрифт Onest распространяется на условиях [SIL Open Font License](assets/Onest-OFL.txt).
