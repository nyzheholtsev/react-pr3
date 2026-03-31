import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { URL } from 'node:url';
import { PORT, DATA_FILE_PATH } from './config.js';

const server = http.createServer(async (req, res) => {
  console.log(`Отримано запит: Метод - ${req.method}, URL - ${req.url}`);

  res.setHeader('Content-Type', 'application/json');

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/events' && req.method === 'GET') {
    try {
      const data = await readFile(DATA_FILE_PATH, 'utf-8');
      res.statusCode = 200;
      res.end(data);
    } catch (error) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Не вдалося прочитати файл з даними" }));
    }
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Маршрут не знайдено" }));
  }
});

server.listen(PORT, () => {
  console.log(`Сервер успішно запущено на порту ${PORT}`);
});