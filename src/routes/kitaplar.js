const express = require('express');
const router = express.Router();
const { kitaplariOku, kitaplariKaydet } = require('../utils/dosyaOkuYaz');
const validateKitap = require('../middleware/validateKitap');

// 1. TÜM KİTAPLARI GETİR (Filtre, Arama, Sıralama, Sayfalama)
// Örnek: GET /api/kitaplar?tur=roman&arama=suç&sayfa=1&limit=5
router.get('/', async (req, res) => {
  try {
    const { tur, arama } = req.query;
    const sayfa = Math.max(1, Number(req.query.sayfa) || 1);
    const limit = Math.max(1, Number(req.query.limit) || 10);

    let kitaplar = await kitaplariOku();

    if (tur) {
      kitaplar = kitaplar.filter(
        (k) => k.tur && k.tur.toLowerCase() === tur.toLowerCase()
      );
    }

    if (arama) {
      const aranan = arama.toLowerCase();
      kitaplar = kitaplar.filter(
        (k) =>
          k.baslik.toLowerCase().includes(aranan) ||
          k.yazar.toLowerCase().includes(aranan)
      );
    }

    // En yeni eklenen üstte olacak şekilde sırala
    kitaplar.sort((a, b) => new Date(b.eklenmeTarihi) - new Date(a.eklenmeTarihi));

    const toplam = kitaplar.length;
    const baslangic = (sayfa - 1) * limit;
    const sayfalanmis = kitaplar.slice(baslangic, baslangic + limit);

    res.status(200).json({
      basarili: true,
      toplam,
      sayfa,
      limit,
      veri: sayfalanmis
    });
  } catch (error) {
    res.status(500).json({ mesaj: 'Kitaplar listelenirken hata oluştu.', hata: error.message });
  }
});

// 2. TEK KİTAP GETİR -> GET /api/kitaplar/:id
router.get('/:id', async (req, res) => {
  try {
    const kitapId = Number(req.params.id); // String gelen ID'yi sayıya çeviriyoruz
    const kitaplar = await kitaplariOku();
    const bulunanKitap = kitaplar.find((k) => k.id === kitapId);

    if (!bulunanKitap) {
      return res.status(404).json({ mesaj: 'Kitap bulunamadı.' });
    }

    res.status(200).json({ basarili: true, veri: bulunanKitap });
  } catch (error) {
    res.status(500).json({ mesaj: 'Kitap getirilirken hata oluştu.', hata: error.message });
  }
});

// 3. YENİ KİTAP EKLE -> POST /api/kitaplar
router.post('/', validateKitap, async (req, res) => {
  try {
    const { baslik, yazar, tur, yil, okundu } = req.body;
    const kitaplar = await kitaplariOku();

    const yeniKitap = {
      id: Date.now(),
      baslik: baslik.trim(),
      yazar: yazar.trim(),
      tur: tur || 'genel',
      yil: yil ? Number(yil) : null,
      okundu: Boolean(okundu),
      eklenmeTarihi: new Date().toISOString()
    };

    kitaplar.push(yeniKitap);
    await kitaplariKaydet(kitaplar);

    res.status(201).json({
      basarili: true,
      mesaj: 'Kitap başarıyla eklendi.',
      veri: yeniKitap
    });
  } catch (error) {
    res.status(500).json({ mesaj: 'Kitap eklenirken hata oluştu.', hata: error.message });
  }
});

// 4. KİTAP GÜNCELLE -> PUT /api/kitaplar/:id
router.put('/:id', validateKitap, async (req, res) => {
  try {
    const kitapId = Number(req.params.id);
    const { baslik, yazar, tur, yil, okundu } = req.body;
    const kitaplar = await kitaplariOku();
    const index = kitaplar.findIndex((k) => k.id === kitapId);

    if (index === -1) {
      return res.status(404).json({ mesaj: 'Güncellenecek kitap bulunamadı.' });
    }

    const oncekiKitap = { ...kitaplar[index] };

    kitaplar[index] = {
      ...kitaplar[index],
      baslik: baslik !== undefined ? baslik.trim() : kitaplar[index].baslik,
      yazar: yazar !== undefined ? yazar.trim() : kitaplar[index].yazar,
      tur: tur !== undefined ? tur : kitaplar[index].tur,
      yil: yil !== undefined ? Number(yil) : kitaplar[index].yil,
      okundu: okundu !== undefined ? Boolean(okundu) : kitaplar[index].okundu
    };

    await kitaplariKaydet(kitaplar);

    res.status(200).json({
      basarili: true,
      mesaj: 'Kitap güncellendi.',
      onceki: oncekiKitap,
      yeni: kitaplar[index]
    });
  } catch (error) {
    res.status(500).json({ mesaj: 'Kitap güncellenirken hata oluştu.', hata: error.message });
  }
});

// 5. KİTAP SİL -> DELETE /api/kitaplar/:id
router.delete('/:id', async (req, res) => {
  try {
    const kitapId = Number(req.params.id);
    const kitaplar = await kitaplariOku();
    const index = kitaplar.findIndex((k) => k.id === kitapId);

    if (index === -1) {
      return res.status(404).json({ mesaj: 'Silinecek kitap bulunamadı.' });
    }

    const silinen = kitaplar.splice(index, 1)[0];
    await kitaplariKaydet(kitaplar);

    res.status(200).json({
      basarili: true,
      mesaj: 'Kitap başarıyla silindi.',
      silinen
    });
  } catch (error) {
    res.status(500).json({ mesaj: 'Kitap silinirken hata oluştu.', hata: error.message });
  }
});

module.exports = router;
