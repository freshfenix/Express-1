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

Відповіді помилок є текстовими: `Not Found`, `Bad Request`, `Unauthorized`, `Forbidden` або `Internal Server Error`. Для текстового формату ресурсів передайте заголовок `Accept: text/plain`; за замовчуванням ресурси повертаються у форматі JSON.

## Мідлвари

- логування запитів для маршруту `/`;
- сесії Express через `express-session`;
- аутентифікація для маршруту `/users` через заголовки `x-api-key` або `Authorization: Bearer <token>`;
- перевірка прав доступу для `/articles` через заголовок `x-user-role`;
- валідація полів `name` і `title`;
- обробники `404 Not Found` та `500 Internal Server Error`.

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
