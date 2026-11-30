# LKP 4A - RESTful API Sederhana dengan Express

REST API dengan operasi CRUD pada entitas `item`. Data disimpan di array
in-memory, jadi akan kembali ke data awal setiap server dijalankan ulang.

- Nama: Valent Ichsanul Fitri
- NIM: 240511105
- Mata kuliah: Pemrograman Berbasis Platform

## Menjalankan

```bash
npm install
npm run dev     # dengan nodemon (auto-restart)
# atau
npm start       # tanpa nodemon
```

Server berjalan di `http://localhost:3000`.

## Dokumentasi Endpoint

Base URL: `http://localhost:3000/api/items`

| Method | Endpoint         | Fungsi          | Body (JSON)                         | Status sukses |
|--------|------------------|-----------------|-------------------------------------|---------------|
| GET    | `/api/items`     | Ambil semua item| -                                   | 200           |
| GET    | `/api/items/:id` | Ambil satu item | -                                   | 200           |
| POST   | `/api/items`     | Tambah item     | `{ "nama": "...", "harga": 0 }`     | 201           |
| PUT    | `/api/items/:id` | Ubah item       | `{ "nama": "...", "harga": 0 }` (salah satu atau keduanya) | 200 |
| DELETE | `/api/items/:id` | Hapus item      | -                                   | 200           |

### Format respons

Sukses:

```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 8000000 } }
```

Gagal:

```json
{ "sukses": false, "pesan": "Item tidak ditemukan" }
```

### Status code

| Code | Kapan terjadi |
|------|---------------|
| 200  | Permintaan berhasil (GET, PUT, DELETE) |
| 201  | Item berhasil dibuat (POST) |
| 400  | `nama`/`harga` tidak diisi, atau `harga` bukan angka |
| 404  | Item dengan `id` tersebut tidak ada |

### Contoh request

```bash
# GET semua
curl http://localhost:3000/api/items

# GET by id
curl http://localhost:3000/api/items/1

# POST
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"nama":"Keyboard","harga":300000}'

# PUT
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"harga":7500000}'

# DELETE
curl -X DELETE http://localhost:3000/api/items/2
```
