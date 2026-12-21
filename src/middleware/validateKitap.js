const validateKitap = (req, res, next) => {
  const { baslik, yazar, yil } = req.body;

  if (req.method === 'POST') {
    if (!baslik || typeof baslik !== 'string' || baslik.trim().length < 2) {
      return res.status(400).json({
        mesaj: 'Doğrulama hatası: Kitap başlığı en az 2 karakter olmalıdır.'
      });
    }
    if (!yazar || typeof yazar !== 'string' || yazar.trim().length < 2) {
      return res.status(400).json({
        mesaj: 'Doğrulama hatası: Yazar adı en az 2 karakter olmalıdır.'
      });
    }
  }

  if (req.method === 'PUT') {
    if (baslik !== undefined && (typeof baslik !== 'string' || baslik.trim().length < 2)) {
      return res.status(400).json({
        mesaj: 'Doğrulama hatası: Başlık en az 2 karakterli bir metin olmalıdır.'
      });
    }
    if (yazar !== undefined && (typeof yazar !== 'string' || yazar.trim().length < 2)) {
      return res.status(400).json({
        mesaj: 'Doğrulama hatası: Yazar en az 2 karakterli bir metin olmalıdır.'
      });
    }
  }

  if (yil !== undefined && (typeof Number(yil) !== 'number' || Number.isNaN(Number(yil)))) {
    return res.status(400).json({
      mesaj: 'Doğrulama hatası: Yayın yılı sayısal bir değer olmalıdır.'
    });
  }

  next();
};

module.exports = validateKitap;
