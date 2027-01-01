# Tugas 3 — Kantinku API (Frontend)

Aplikasi katalog menu kantin berbasis React yang terhubung ke API **Kantinku**.
# KantinKu — Aplikasi React dengan Integrasi API

https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white

https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white

https://img.shields.io/badge/License-MIT-green

**KantinKu** adalah aplikasi web katalog dan pemesanan menu kantin kampus yang dibangun ulang menggunakan **React + Vite**, terintegrasi dengan API publik (**DummyJSON Recipes**) untuk permintaan `GET` dan `POST`, serta dilengkapi penanganan lengkap untuk **4 keadaan data** (`memuat`, `berhasil`, `kosong`, dan `galat`).

## Demo Live

- URL Aplikasi (Vercel): https://tugas3-kantinku-api.vercel.app 
- Repositori GitHub: https://github.com/AgungHikmantara/tugas3-kantinku-api

## Pratinjau / Tangkapan Layar

Tampilan aplikasi telah diuji pada ukuran layar `360px` (ponsel), `768px` (tablet), dan `1280px` (desktop) tanpa gulir horizontal.

## Fitur Utama

- **Integrasi API `GET`**: mengambil daftar menu makanan lengkap dengan gambar, kategori masakan, rating, dan estimasi waktu saji.
- **Integrasi API `POST`**: formulir **Usulkan Menu Baru** mengirim data menu ke API dan langsung menampilkannya di katalog.
- **Penanganan 4 Keadaan Data**:
  - **Memuat (`loading`)**: animasi *spinner* dan teks status saat memuat data.
  - **Berhasil (`success`)**: tampilan grid kartu menu responsif.
  - **Kosong (`empty`)**: pesan informatif dan tombol **Reset Filter** saat pencarian tidak menemukan hasil.
  - **Galat (`error`)**: kotak peringatan `role="alert"` dan tombol **Coba Lagi** saat jaringan atau server gagal.
- **Pencarian & Filter Kategori**: menyaring menu secara *real-time* berdasarkan nama maupun kategori.
- **Keranjang Interaktif**: penghitung item di header dan tombol **Reset**.
- **Desain Responsif & Aksesibel**: mendukung keyboard, atribut ARIA (`role="alert"`, `role="status"`), dan target sentuh tombol minimal `44px`.

## Teknologi yang Digunakan

- **React 19** — pustaka antarmuka berbasis komponen
- **Vite 6** — bundler dan server pengembangan cepat
- **CSS3** — Custom Properties, Grid, Flexbox, dan Media Queries
- **Fetch API** — komunikasi HTTP `GET` dan `POST`
- **Vercel** — deployment produksi

## Dokumentasi API

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `GET` | `https://dummyjson.com/recipes?limit=12` | Mengambil daftar 12 menu makanan dari API |
| `POST` | `https://dummyjson.com/recipes/add` | Mengirim data usulan menu baru ke API |

Instalasi & Cara Menjalankan
Prasyarat
Node.js versi 18 atau lebih baru (disarankan versi LTS)
npm (terpasang otomatis bersama Node.js)

Langkah Menjalankan di Lokal
# 1. Clone repositori
git clone [https://github.com/AgungHikmantara/tugas3-kantinku-api.git](https://github.com/AgungHikmantara/tugas3-kantinku-api.git)
cd tugas3-kantinku-api

# 2. Pasang dependensi sesuai lockfile
npm ci

# 3. Jalankan server pengembangan
npm run dev

# Build Produksi
npm run build
npm run preview



# Tim & Kontribusi (Kelompok Naga Bonar)

Nama & NIMPeran & Kontribusi

Agung Hikmantara (1002250045)
Setup repo & Vite + React, src/services/api.js, src/App.jsx, src/components/OrderForm.jsx, package-lock.json, dan deploy Vercel 

Dira Fajar Maulana (1002250036)
Komponen Navbar, SearchFilter, StateFeedback, MenuCard, Footer, styling responsif src/index.css, dan dokumentasi README.md

## Struktur Proyek

```text
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── services
    │   └── api.js
    └── components
        ├── Navbar.jsx
        ├── SearchFilter.jsx
        ├── StateFeedback.jsx
        ├── MenuCard.jsx
        ├── OrderForm.jsx
        └── Footer.jsx

