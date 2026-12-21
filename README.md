# Kitap Koleksiyonu API

Node.js, Express.js ve `fs.promises` (`async/await`) kullanılarak geliştirilmiş, JSON dosyasında kalıcı veri saklayan, doğrulama ve loglama middleware'lerine sahip REST API projesidir.

## Özellikler
- Tam CRUD operasyonları (`GET`, `POST`, `PUT`, `DELETE`)
- Asenkron dosya yönetimi (`fs.promises` ve `path.join(__dirname, ...)`)
- Loglama middleware (`res.on('finish')` ile süre ve durum kodu takibi)
- Doğrulama middleware (`POST` ve `PUT` isteklerinde `400` hata kontrolü)
- Query filtreleme (`?tur=roman`), arama (`?arama=suç`) ve sayfalama (`?sayfa=1&limit=5`)

## Ekran Görüntüleri

### GET - Kitapları Listeleme
![GET Testi](docs/get-test.png)

### POST - Yeni Kitap Ekleme
![POST Testi](docs/post-test.png)

### PUT - Kitap Güncelleme
![PUT Testi](docs/put-test.png)

### DELETE - Kitap Silme
![DELETE Testi](docs/delete-test.png)

## Kurulum
```bash
npm install
npm start
