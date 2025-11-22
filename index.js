const express = require('express');
const path = require('path');
const fs = require("fs");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/req-data', (req, res) => {
  console.log(">>>>>>>>>>>>>>>>>>>", req.body);
  fs.appendFile("data.txt", JSON.stringify(req.body) + "\n", (err) => {
    if (err) {
      console.error("Ошибка записи в файл:", err);
      return res.status(500).send("Не удалось сохранить пользователя");
    }

    // Ответ с тёмной темой и новым текстом
    res.status(201).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <title>Успех</title>
        <style>
          body {
            margin: 0;
            padding: 0;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #121212;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }
          .message {
            font-size: 2.2rem;
            color: #5e64e1;
            text-align: center;
            font-weight: 600;
            text-shadow: 0 2px 6px rgba(94, 100, 225, 0.3);
          }
        </style>
      </head>
      <body>
        <div class="message">Регистрация успешно завершена!</div>
      </body>
      </html>
    `);
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});