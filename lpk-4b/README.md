# LKP 4B - REST API Express + MongoDB (Mongoose)

API CRUD untuk entitas `item` dengan data tersimpan permanen di MongoDB Atlas.

- Nama: Valent Ichsanul Fitri
- NIM: 240511105
- Mata kuliah: Pemrograman Berbasis Platform

## Menjalankan

1. Buat cluster gratis (M0) di MongoDB Atlas, buat database user, dan izinkan IP (0.0.0.0/0 untuk development).
2. Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection string dari Atlas.
3. Jalankan:

```bash
npm install
npm run dev     # dengan nodemon
# atau
npm start
```

Server berjalan di `http://localhost:3000` setelah muncul pesan "MongoDB terhubung".

## Struktur

```
lpk-4b/
├── .env.example
├── .gitignore
├── package.json
├── server.js          # koneksi MongoDB + server Express
├── models/Item.js     # schema dan model Mongoose
└── routes/items.js    # route CRUD
```

## Model Item

| Field      | Tipe   | Aturan                         |
|------------|--------|--------------------------------|
| nama       | String | wajib diisi                    |
| harga      | Number | wajib, minimal 0               |
| kategori   | String | default `"umum"`               |
| createdAt, updatedAt | Date | otomatis (timestamps) |
| _id        | ObjectId | otomatis dari MongoDB        |

## Dokumentasi Endpoint

Base URL: `http://localhost:3000/api/items`

| Method | Endpoint         | Fungsi            | Status sukses | Status gagal |
|--------|------------------|-------------------|---------------|--------------|
| GET    | `/api/items`     | Semua item (terbaru dulu) | 200   | 500          |
| GET    | `/api/items/:id` | Satu item         | 200           | 404, 400 (ID tidak valid) |
| POST   | `/api/items`     | Tambah item       | 201           | 400 (validasi) |
| PUT    | `/api/items/:id` | Ubah item         | 200           | 404, 400     |
| DELETE | `/api/items/:id` | Hapus item        | 200           | 404, 400 (ID tidak valid) |

Contoh body POST:

```json
{ "nama": "Laptop", "harga": 8000000, "kategori": "elektronik" }
```

Contoh respons gagal:

```json
{ "sukses": false, "pesan": "Harga tidak boleh negatif" }
```
