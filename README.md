# ДЗ #1 Express.js REST API

RESTful сервер на Node.js та Express.js з MVC-архітектурою.

## Встановлення

```bash
npm install
```

Або за допомогою Yarn:

```bash
yarn install
```

## Запуск

```bash
npm start
```

Сервер прослуховує порт `3000`. Порт можна змінити через змінну оточення `PORT`:

```bash
PORT=3001 npm start
```

## Маршрути

- `GET /` - кореневий маршрут.
- `GET /users` - отримати список користувачів.
- `POST /users` - створити користувача.
- `GET /users/:userId` - отримати користувача.
- `PUT /users/:userId` - оновити користувача.
- `DELETE /users/:userId` - видалити користувача.
- `GET /articles` - отримати список статей.
- `POST /articles` - створити статтю.
- `GET /articles/:articleId` - отримати статтю.
- `PUT /articles/:articleId` - оновити статтю.
- `DELETE /articles/:articleId` - видалити статтю.

Відповіді помилок є текстовими: `Not Found`, `Bad Request`, `Unauthorized`, `Forbidden` або `Internal Server Error`. GET-маршрути користувачів віддають HTML-сторінки на Pug, а статей — на EJS, якщо клієнт передає `Accept: text/html`. Для API-відповідей передавайте `Accept: application/json` (JSON також використовується за замовчуванням); для текстового представлення JSON передайте `Accept: text/plain`.

## Шаблони та стилі

- `src/views/users/index.pug` і `src/views/users/show.pug` - список і деталі користувачів.
- `src/views/articles/index.ejs` і `src/views/articles/show.ejs` - список і деталі статей.
- `src/public/site.css` - спільні адаптивні стилі, доступні за адресою `/styles/site.css`.

Приклад отримання HTML-сторінки:

```bash
curl -H "Accept: text/html" http://localhost:3000/users
```

## Мідлвари

- логування методу, шляху, HTTP-статусу й тривалості кожного запиту;
- сесії Express через `express-session`;
- аутентифікація для маршруту `/users` через заголовки `x-api-key` або `Authorization: Bearer <token>`;
- перевірка прав доступу для `/articles` через заголовок `x-user-role`;
- спільне middleware валідації непорожніх рядків `name` і `title` для POST/PUT;
- UUID (`crypto.randomUUID()`) для ідентифікаторів нових користувачів і статей;
- обробники `404 Not Found` та `500 Internal Server Error`.

## HTTP-заголовки та продуктивність

- Статичні файли обслуговуються з `Content-Type`, `ETag` і `Last-Modified`; CSS кешується браузером на одну годину й підтримує умовні запити (`304 Not Modified`).
- Динамічні сторінки та API-відповіді надсилаються з `Cache-Control: no-store`.
- Відповіді стискаються gzip, коли клієнт це підтримує; Helmet додає стандартні захисні HTTP-заголовки.
- JSON-запити обмежені 100 КБ і перевіряються у strict-режимі. Некоректний JSON повертає `400 Bad Request`, надто великий запит — `413 Payload Too Large`.
- JSON, HTML, CSS і текстові помилки віддаються з відповідними MIME-типами.

Приклад аутентифікації API-ключем:

```bash
curl -H "x-api-key: test-api-key" http://localhost:3000/users
```

Приклад перевірки прав роллю:

```bash
curl -H "x-user-role: editor" \
  -H "Content-Type: application/json" \
  -d '{"title":"Нова стаття"}' \
  http://localhost:3000/articles
```

## Структура MVC

```text
src/
  controllers/  - обробники запитів
  middleware/   - логування, сесії, аутентифікація, валідація й помилки
  models/       - сховища даних користувачів і статей на базі Map
  routes/       - маршрути Express
  views/        - Pug- та EJS-шаблони
  public/       - CSS-стилі
  server.mjs    - створення й запуск сервера
```

## Тестування

```bash
npm test
```

Або:

```bash
yarn test
```
