# Читалка комиксов

Поиск комиксов с выбором источника: MangaDex и Internet Archive (общественное достояние), оба через открытые API, личная коллекция, сохранение прогресса и автоперевод EN→RU (распознавание текста Tesseract + перевод через Claude API).

## ПК (Windows, macOS, Linux)
1. Установите Node.js (nodejs.org).
2. В папке проекта: `npm install`, затем `npm start`.
3. Установочный файл: `npm run dist` (результат в папке `dist`).
4. Во вкладке «Настройки» вставьте ключ Anthropic API (console.anthropic.com).

## Телефон (Android и iOS)
1. `npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios`
2. `npx cap init ComicReader local.comicreader --web-dir www`
3. В `capacitor.config.json` добавьте `"plugins": {"CapacitorHttp": {"enabled": true}}`, это убирает ограничения CORS.
4. `npx cap add android` (или `ios`), затем `npx cap open android` (или `ios`) и соберите в Android Studio или Xcode.

Прогресс и коллекция на ПК и телефоне хранятся отдельно, общей синхронизации нет.

## Добавить новый источник
В `www/index.html` объект `SRC` содержит источники. Каждый имеет три функции: `search(запрос)`, `chapters(комикс)` и `pages(глава)`. Добавьте свой по образцу и впишите его домен в `okHost` в `main.js`.

## APK через GitHub (без установки программ)
1. Создайте репозиторий на github.com и загрузите в него все файлы проекта (Add file → Upload files).
2. Если папка `.github` не загрузилась, нажмите Add file → Create new file, назовите файл `.github/workflows/android.yml` и вставьте содержимое из `ANDROID-WORKFLOW.yml`.
3. Откройте вкладку Actions → Build APK → Run workflow. Через 5–10 минут внутри запуска появится файл `comic-reader-apk`.
4. Скачайте его, распакуйте и установите `app-debug.apk` на телефон.
