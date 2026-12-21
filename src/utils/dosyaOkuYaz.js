const fs = require('fs').promises;
const path = require('path');

const dosyaYolu = path.join(__dirname, '..', 'data', 'kitaplar.json');

async function kitaplariOku() {
  try {
    const icerik = await fs.readFile(dosyaYolu, 'utf-8');
    return JSON.parse(icerik);
  } catch (error) {
    // Dosya henüz yoksa hata verme, boş dizi döndür
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error('Okuma hatası:', error);
    throw error;
  }
}

async function kitaplariKaydet(kitaplarListesi) {
  try {
    const jsonMetin = JSON.stringify(kitaplarListesi, null, 2);
    await fs.writeFile(dosyaYolu, jsonMetin, 'utf-8');
    return true;
  } catch (error) {
    console.error('Yazma hatası:', error);
    return false;
  }
}

module.exports = {
  kitaplariOku,
  kitaplariKaydet
};
