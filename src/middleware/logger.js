const loggerMiddleware = (req, res, next) => {
  const baslangic = Date.now();

  res.on('finish', () => {
    const sure = Date.now() - baslangic;
    const durum = res.statusCode < 400 ? 'OK' : 'HATA';
    console.log(`[LOG - ${durum}] ${req.method} ${req.url} -> ${res.statusCode} (${sure}ms)`);
  });

  next(); // Unutulursa istek zincirde takılı kalır
};

module.exports = loggerMiddleware;
