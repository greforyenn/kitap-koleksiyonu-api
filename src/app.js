const express = require('express');
const loggerMiddleware = require('./middleware/logger');
const kitaplarRouter = require('./routes/kitaplar');

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get('/', (req, res) => {
  res.json({ mesaj: 'Kitap Koleksiyonu API çalışıyor!' });
});

app.use('/api/kitaplar', kitaplarRouter);

app.use((req, res) => {
  res.status(404).json({ mesaj: 'İstenen endpoint bulunamadı.' });
});

module.exports = app;
