// Готовый backend + Telegram-бот для Poizon Mini App.
// Хранит товары, категории и бренды в обычном файле db.json рядом с сервером —
// без баз данных, без сборки нативных модулей, без лишних движений.
// Фронтенд (frontend/index.html) забирает эти данные через fetch().
// Бот (bot.js) работает в этом же процессе и открывает Mini App пользователям.
//
// Запуск:
//   npm install
//   npm start
// Сервер поднимется на http://localhost:3000

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { DEFAULT_CATEGORIES, DEFAULT_BRANDS, DEFAULT_PRODUCTS } = require('./seed-data');
const { createBot } = require('./bot');

const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

// ---------- простое файловое "хранилище" ----------
function loadDB() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      categories: DEFAULT_CATEGORIES,
      brands: DEFAULT_BRANDS,
      products: DEFAULT_PRODUCTS.map((p, i) => ({ id: i + 1, ...p })),
      nextProductId: DEFAULT_PRODUCTS.length + 1,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    console.log('Создан db.json со стартовыми категориями, брендами и товарами.');
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function saveDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '8mb' })); // лимит увеличен, чтобы помещались фото (base64)

// ====================== КАТЕГОРИИ ======================
app.get('/api/categories', (req, res) => {
  res.json(loadDB().categories);
});

app.post('/api/categories', (req, res) => {
  const { id, label, icon } = req.body;
  if (!id || !label || !icon) return res.status(400).json({ error: 'id, label и icon обязательны' });
  const db = loadDB();
  if (db.categories.some(c => c.id === id)) {
    return res.status(409).json({ error: 'Категория с таким id уже существует' });
  }
  db.categories.push({ id, label, icon });
  saveDB(db);
  res.status(201).json({ id, label, icon });
});

app.delete('/api/categories/:id', (req, res) => {
  const db = loadDB();
  const used = db.products.some(p => p.cat === req.params.id);
  if (used) return res.status(409).json({ error: 'В категории есть товары — сначала удалите или перенесите их' });
  db.categories = db.categories.filter(c => c.id !== req.params.id);
  saveDB(db);
  res.json({ ok: true });
});

// ====================== БРЕНДЫ ======================
app.get('/api/brands', (req, res) => {
  res.json(loadDB().brands);
});

app.post('/api/brands', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name обязателен' });
  const db = loadDB();
  if (db.brands.includes(name)) return res.status(409).json({ error: 'Такой бренд уже есть' });
  db.brands.push(name);
  saveDB(db);
  res.status(201).json({ name });
});

app.delete('/api/brands/:name', (req, res) => {
  const db = loadDB();
  const used = db.products.some(p => p.brand === req.params.name);
  if (used) return res.status(409).json({ error: 'Этот бренд используется в товарах' });
  db.brands = db.brands.filter(b => b !== req.params.name);
  saveDB(db);
  res.json({ ok: true });
});

// ====================== ТОВАРЫ ======================
app.get('/api/products', (req, res) => {
  res.json(loadDB().products);
});

app.post('/api/products', (req, res) => {
  const p = req.body;
  if (!p.cat || !p.brand || !p.model) return res.status(400).json({ error: 'cat, brand и model обязательны' });
  const db = loadDB();
  const newProduct = {
    id: db.nextProductId,
    cat: p.cat, brand: p.brand, model: p.model, price: p.price || 0,
    gender: p.gender || 'unisex', color: p.color || 'black', icon: p.icon || 'box',
    photo: p.photo || null, sizes: p.sizes || [], desc: p.desc || '',
  };
  db.products.push(newProduct);
  db.nextProductId += 1;
  saveDB(db);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = loadDB();
  const product = db.products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Товар не найден' });
  Object.assign(product, req.body, { id });
  saveDB(db);
  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = loadDB();
  db.products = db.products.filter(p => p.id !== id);
  saveDB(db);
  res.json({ ok: true });
});

app.get('/', (req, res) => {
  res.send('Poizon backend работает. Эндпоинты: /api/products, /api/categories, /api/brands');
});

app.listen(PORT, () => {
  console.log(`Poizon backend запущен: http://localhost:${PORT}`);
});

// ====================== TELEGRAM-БОТ ======================
// Работает в этом же процессе — отдельный сервер для бота не нужен.
const BOT_TOKEN = process.env.BOT_TOKEN;
const MINI_APP_URL = process.env.MINI_APP_URL;

if (BOT_TOKEN && MINI_APP_URL) {
  const bot = createBot(BOT_TOKEN, MINI_APP_URL);
  bot.launch();
  console.log('Telegram-бот запущен и слушает сообщения.');
  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));
} else {
  console.log('BOT_TOKEN или MINI_APP_URL не заданы (см. .env) — бот не запущен, работает только API каталога.');
}
