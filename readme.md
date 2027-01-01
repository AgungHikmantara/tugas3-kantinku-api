# KantinKu — Aplikasi React dengan Integrasi API





## Deskripsi

**KantinKu** adalah aplikasi web katalog dan pemesanan menu kantin kampus yang dibangun menggunakan **React + Vite**, terintegrasi dengan API publik (**DummyJSON Recipes**) untuk aksi `GET` dan `POST`, serta menangani **4 keadaan data** (`memuat`, `berhasil`, `kosong`, dan `galat`).

## Daftar Isi

- [Demo](#demo)
- [Tangkapan Layar](#tangkapan-layar)
- [Fitur Utama](#fitur-utama)
- [Teknologi](#teknologi)
- [Instalasi](#instalasi)
- [Konfigurasi & Environment Variable](#konfigurasi--environment-variable)
- [Penggunaan](#penggunaan)
- [Dokumentasi API](#dokumentasi-api)
- [Struktur Proyek](#struktur-proyek)
- [Pengujian](#pengujian)
- [Kontribusi & Tim](#kontribusi--tim)
- [Lisensi](#lisensi)

## Demo

- **Live Demo (Vercel):** [https://tugas3-kantinku-api.vercel.app](https://www.google.com/search?q=https%3A%2F%2Ftugas3-kantinku-api.vercel.app)
- **Repositori GitHub:** [https://github.com/AgungHikmantara/tugas3-kantinku-api](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FAgungHikmantara%2Ftugas3-kantinku-api)

## Tangkapan Layar



Aplikasi telah diuji pada lebar layar `360px` (ponsel), `768px` (tablet), dan `1280px` (desktop) tanpa gulir horizontal.

## Fitur Utama

- **Integrasi API `GET`**: mengambil daftar menu lengkap dengan gambar, kategori masakan, rating, dan estimasi waktu saji.
- **Integrasi API `POST`**: formulir **Usulkan Menu Baru** mengirim data ke API dan langsung menambahkannya ke katalog.
- **4 Keadaan Data**: memuat (`loading`), berhasil (`success`), kosong (`empty`), dan galat (`error` dengan `role="alert"`).
- **Pencarian & Filter Kategori**: menyaring menu secara *real-time* berdasarkan kata kunci maupun jenis masakan.
- **Keranjang Belanja**: penghitung item otomatis di navbar dan tombol **Reset**.
- **Desain Responsif & Aksesibel**: mendukung target sentuh minimal `44px`, fokus keyboard, dan atribut ARIA.

## Teknologi

- React 19
- Vite 6
- CSS3 (Custom Properties, Grid, Flexbox, Media Queries)
- Fetch API (DummyJSON Recipes API)
- Vercel (Hosting & Deployment)

## Instalasi

### Prasyarat

- Node.js >= 18 (disarankan versi LTS)
- npm (terpasang otomatis bersama Node.js)

### Langkah Instalasi

```bash
git clone https://github.com/AgungHikmantara/tugas3-kantinku-api.git
cd tugas3-kantinku-api
npm ci
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173/`).

### Build Produksi

```bash
npm run build
npm run preview
```

## Konfigurasi & Environment Variable

Proyek ini menggunakan API publik DummyJSON yang **tidak memerlukan API key maupun file `.env`**. Jika di kemudian hari ingin memakai endpoint custom, sesuaikan variabel `BASE_URL` pada `src/services/api.js`.

## Penggunaan

1. Buka halaman utama untuk melihat daftar menu yang dimuat otomatis melalui `GET`.
2. Gunakan kolom pencarian dan tombol kategori untuk memfilter menu.
3. Klik **Tambah ke Keranjang** untuk menambah jumlah pesanan di header, atau **Reset** untuk mengosongkan.
4. Isi formulir **Usulkan Menu Baru** dan klik **Kirim Usulan Menu** untuk menguji aksi `POST`.

## Dokumentasi API

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `https://dummyjson.com/recipes?limit=12` | Mengambil 12 data menu makanan dari API |
| `POST` | `https://dummyjson.com/recipes/add` | Mengirim usulan menu baru ke API |

## Struktur Proyek

```text
.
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
```

## Pengujian

- **Memuat (`loading`)**: muncul animasi spinner dan teks memuat saat pertama dibuka atau klik **Muat Ulang API**.
- **Kosong (`empty`)**: ketik kata kunci yang tidak ada (mis. `zzzzz`) untuk memunculkan pesan kosong dan tombol **Reset Filter**.
- **Galat (`error`)**: aktifkan mode **Offline** di DevTools lalu klik **Muat Ulang API** untuk melihat pesan `role="alert"` dan tombol **Coba Lagi**.
- **Responsif**: teruji pada `360px`, `768px`, `1280px`, dan zoom `200%`.

## Kontribusi & Tim

Kelompok **Naga Bonar**:

| Nama & NIM | Peran & Kontribusi |
| --- | --- |
| **Agung Hikmantara** (`1002250045`) | Setup repo & Vite + React, `src/services/api.js`, `src/App.jsx`, `src/components/OrderForm.jsx`, `package-lock.json`, dan deploy Vercel |
| **Dira Fajar Maulana** (`1002250036`) | Komponen `Navbar`, `SearchFilter`, `StateFeedback`, `MenuCard`, `Footer`, styling responsif `src/index.css`, dan dokumentasi `README.md` |

## Lisensi

Didistribusikan di bawah lisensi [MIT](https://www.google.com/search?q=https%3A%2F%2Fopensource.org%2Flicenses%2FMIT). Dibuat untuk keperluan **Tugas 3 — Aplikasi React dengan Integrasi API**.
