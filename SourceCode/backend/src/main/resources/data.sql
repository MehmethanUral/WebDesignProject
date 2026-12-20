-- Uygulama her açıldığında çalışır. Listedeki her kitap, aynı adla bir kitap yoksa eklenir
-- (bu yüzden tekrar tekrar çalışması sorun değildir, kitaplar çoğalmaz).
-- Kapak görselleri Open Library'nin ücretsiz kapak servisinden (covers.openlibrary.org).
-- Görsel yüklenemezse (ör. internet yoksa) frontend türe göre renkli kapak çizer.
INSERT INTO books (title, author, genre, description, price, stock, image_url, created_at)
SELECT v.title, v.author, v.genre, v.description, v.price, v.stock, v.image_url, NOW()
FROM (VALUES
  ('Kürk Mantolu Madonna', 'Sabahattin Ali', 'Roman', 'Raif Efendi ile Maria Puder''in hikayesi.', 120.00, 25, 'https://covers.openlibrary.org/b/id/10848013-L.jpg'),
  ('İçimizdeki Şeytan', 'Sabahattin Ali', 'Roman', 'Ömer ile Macide''nin İstanbul''da geçen hikayesi; insanın kendi zaaflarıyla yüzleşmesi.', 115.00, 18, 'https://covers.openlibrary.org/b/id/10849637-L.jpg'),
  ('Tutunamayanlar', 'Oğuz Atay', 'Roman', 'Türk edebiyatının önemli eserlerinden.', 210.00, 10, NULL),
  ('Tehlikeli Oyunlar', 'Oğuz Atay', 'Roman', 'Hikmet Benol''un hayal ile gerçek arasında gidip gelen dünyası.', 195.00, 8, 'https://covers.openlibrary.org/b/id/15591045-L.jpg'),
  ('Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 'Roman', 'Doğu ile Batı arasında kalan bir toplumun ironik hikayesi.', 175.00, 14, 'https://covers.openlibrary.org/b/id/12354821-L.jpg'),
  ('Suç ve Ceza', 'Fyodor Dostoyevski', 'Klasik', 'Raskolnikov''un vicdan muhasebesi.', 180.00, 15, 'https://covers.openlibrary.org/b/id/13116014-L.jpg'),
  ('Karamazov Kardeşler', 'Fyodor Dostoyevski', 'Klasik', 'Bir baba ve üç oğlu üzerinden inanç, ahlak ve özgürlük.', 290.00, 9, 'https://covers.openlibrary.org/b/id/11263774-L.jpg'),
  ('Sefiller', 'Victor Hugo', 'Klasik', 'Jean Valjean''ın adalet ve merhamet arayışı.', 240.00, 11, 'https://covers.openlibrary.org/b/id/979889-L.jpg'),
  ('Anna Karenina', 'Lev Tolstoy', 'Klasik', 'Aşk, toplum ve aile üzerine büyük bir roman.', 260.00, 7, 'https://covers.openlibrary.org/b/id/15310611-L.jpg'),
  ('1984', 'George Orwell', 'Bilim Kurgu', 'Büyük Birader seni izliyor.', 150.00, 30, 'https://covers.openlibrary.org/b/id/14416004-L.jpg'),
  ('Hayvan Çiftliği', 'George Orwell', 'Bilim Kurgu', 'Hayvanların yönetimi ele geçirdiği bir çiftlikte iktidarın hikayesi.', 95.00, 22, 'https://covers.openlibrary.org/b/id/11261770-L.jpg'),
  ('Dune', 'Frank Herbert', 'Bilim Kurgu', 'Arrakis gezegeninde geçen destan.', 260.00, 12, 'https://covers.openlibrary.org/b/id/11481354-L.jpg'),
  ('Vakıf', 'Isaac Asimov', 'Bilim Kurgu', 'Galaktik imparatorluğun çöküşünü öngören bir bilim insanının planı.', 185.00, 16, 'https://covers.openlibrary.org/b/id/14612610-L.jpg'),
  ('Sapiens', 'Yuval Noah Harari', 'Tarih', 'İnsan türünün kısa tarihi.', 230.00, 20, 'https://covers.openlibrary.org/b/id/8634250-L.jpg'),
  ('Homo Deus', 'Yuval Noah Harari', 'Tarih', 'İnsanlığın geleceğine dair bir tarih kitabı.', 235.00, 13, 'https://covers.openlibrary.org/b/id/15174691-L.jpg'),
  ('Nutuk', 'Mustafa Kemal Atatürk', 'Tarih', 'Kurtuluş Savaşı ve Cumhuriyet''in kuruluşunun ilk elden anlatımı.', 160.00, 25, 'https://covers.openlibrary.org/b/id/12205042-L.jpg'),
  ('Simyacı', 'Paulo Coelho', 'Fantastik', 'Santiago''nun hazinesini aradığı yolculuk.', 110.00, 28, 'https://covers.openlibrary.org/b/id/12296155-L.jpg'),
  ('Hobbit', 'J.R.R. Tolkien', 'Fantastik', 'Bilbo Baggins''in beklenmedik macerası.', 170.00, 15, 'https://covers.openlibrary.org/b/id/14627509-L.jpg'),
  ('Doğu Ekspresinde Cinayet', 'Agatha Christie', 'Polisiye', 'Karda mahsur kalan bir trende Hercule Poirot''nun en ünlü vakası.', 130.00, 19, 'https://covers.openlibrary.org/b/id/11100465-L.jpg'),
  ('Ve Sonra Hiç Kalmadı', 'Agatha Christie', 'Polisiye', 'Bir adada toplanan on yabancı ve tek tek gelen ölümler.', 125.00, 4, 'https://covers.openlibrary.org/b/id/13247695-L.jpg')
) AS v(title, author, genre, description, price, stock, image_url)
WHERE NOT EXISTS (SELECT 1 FROM books b WHERE b.title = v.title);

-- Daha önce görselsiz eklenmiş örnek kitaplara kapak görselini ekle (admin'in girdiği görsele dokunmaz).
UPDATE books b SET image_url = v.image_url
FROM (VALUES
  ('Kürk Mantolu Madonna', 'https://covers.openlibrary.org/b/id/10848013-L.jpg'),
  ('İçimizdeki Şeytan', 'https://covers.openlibrary.org/b/id/10849637-L.jpg'),
  ('Tehlikeli Oyunlar', 'https://covers.openlibrary.org/b/id/15591045-L.jpg'),
  ('Saatleri Ayarlama Enstitüsü', 'https://covers.openlibrary.org/b/id/12354821-L.jpg'),
  ('Suç ve Ceza', 'https://covers.openlibrary.org/b/id/13116014-L.jpg'),
  ('Karamazov Kardeşler', 'https://covers.openlibrary.org/b/id/11263774-L.jpg'),
  ('Sefiller', 'https://covers.openlibrary.org/b/id/979889-L.jpg'),
  ('Anna Karenina', 'https://covers.openlibrary.org/b/id/15310611-L.jpg'),
  ('1984', 'https://covers.openlibrary.org/b/id/14416004-L.jpg'),
  ('Hayvan Çiftliği', 'https://covers.openlibrary.org/b/id/11261770-L.jpg'),
  ('Dune', 'https://covers.openlibrary.org/b/id/11481354-L.jpg'),
  ('Vakıf', 'https://covers.openlibrary.org/b/id/14612610-L.jpg'),
  ('Sapiens', 'https://covers.openlibrary.org/b/id/8634250-L.jpg'),
  ('Homo Deus', 'https://covers.openlibrary.org/b/id/15174691-L.jpg'),
  ('Nutuk', 'https://covers.openlibrary.org/b/id/12205042-L.jpg'),
  ('Simyacı', 'https://covers.openlibrary.org/b/id/12296155-L.jpg'),
  ('Hobbit', 'https://covers.openlibrary.org/b/id/14627509-L.jpg'),
  ('Doğu Ekspresinde Cinayet', 'https://covers.openlibrary.org/b/id/11100465-L.jpg'),
  ('Ve Sonra Hiç Kalmadı', 'https://covers.openlibrary.org/b/id/13247695-L.jpg')
) AS v(title, image_url)
WHERE b.title = v.title AND b.image_url IS NULL;
