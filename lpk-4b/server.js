require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
app.use(express.json());
app.use("/api/items", itemsRouter);

// Penanganan error (mis. body JSON yang formatnya salah)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  res.status(500).json({ sukses: false, pesan: "Terjadi kesalahan pada server" });
});

const PORT = process.env.PORT || 3000;

if (!process.env.MONGODB_URI) {
  console.error("❌ MONGODB_URI belum diatur. Buat file .env (lihat .env.example).");
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });
