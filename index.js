const express = require("express");
const app = express();
app.use(express.json());

// Data dummy
let siswa = [
  { id: 1, nama: "Budi", jurusan: "TJKT", umur: 16, kelas: "XII", alamat: "Jl. Merdeka", angkatan: 2020, telepon: "081234567890", email: "budi@example.com", "tanggal lahir": "2000-01-01", "jenis kelamin": "Laki-laki" }
];

// --- GET /halo ---
app.get("/halo", (req, res) => {
  res.json({ pesan: "Halo dari API Sekolah!" });
});

// --- GET /siswa ---
app.get("/siswa", (req, res) => {
  res.json(siswa);
});

// --- GET /siswa/:id ---
app.get("/siswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const found = siswa.find(s => s.id === id);
  if (!found) return res.status(404).json({ message: "Siswa tidak ditemukan" });
  res.json(found);
});

// --- POST /siswa ---
app.post("/siswa", (req, res) => {
  const newSiswa = { id: siswa.length + 1, ...req.body };
  siswa.push(newSiswa);
  res.status(201).json(newSiswa);
});

// --- PUT /siswa/:id ---
app.put("/siswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = siswa.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ message: "Siswa tidak ditemukan" });
  siswa[index] = { id, ...req.body };
  res.json(siswa[index]);
});

// --- DELETE /siswa/:id ---
app.delete("/siswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  siswa = siswa.filter(s => s.id !== id);
  res.status(204).send();
});

// Jalankan server
app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
