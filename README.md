# JagaD's Coffee — React Edition

Rewrite dari proyek asli (PHP + MySQL) menjadi Single Page Application berbasis
**React + Vite**, siap deploy ke Vercel. Semua fitur utama dipertahankan:
menu kopi & keranjang, checkout, login/register, redeem voucher, event, dan
form kontak — kali ini dengan state management (React Context), routing
(React Router), dan pola integrasi data ala REST API (`src/services/api.js`).

## Stack

- **React 18** + **Vite** — build tool cepat, standar industri untuk SPA React.
- **React Router v6** — routing client-side (`/`, `/cart`, `/checkout`,
  `/login`, `/register`, `/order-confirmation`).
- **Context API** — state management untuk cart (`CartContext`) dan
  autentikasi (`AuthContext`).
- **localStorage** — persistensi data (cart, akun, riwayat order) tanpa
  backend nyata, sesuai permintaan.
- Semua CSS ditulis manual dengan CSS variables (design tokens), tanpa
  framework CSS pihak ketiga.

## Struktur folder

```
src/
  components/   -> komponen UI (Header, Hero, MenuSection, dll) + CSS masing-masing
  pages/        -> halaman per-route (Home, Cart, Checkout, Login, Register, ...)
  context/      -> CartContext & AuthContext (state management)
  services/     -> api.js, lapisan mock yang meniru pola fetch ke REST API
  data/         -> data produk kopi
public/img/     -> aset gambar dari proyek asli
```

`src/services/api.js` sengaja dibuat mengembalikan `Promise` seperti
`fetch()` sungguhan. Jadi kalau nanti mau disambungkan ke backend asli
(Express/Laravel/dst), yang perlu diganti hanya isi fungsi di file ini —
komponen yang memanggilnya tidak perlu diubah sama sekali.

## Menjalankan secara lokal

Butuh [Node.js](https://nodejs.org) versi 18 ke atas.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

**Cara termudah (tanpa command line):**

1. Push folder ini ke repository GitHub baru.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import
   repo tersebut.
3. Vercel otomatis mendeteksi ini proyek Vite. Pastikan pengaturannya:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Selesai — file `vercel.json` yang sudah disertakan akan
   menangani routing SPA (supaya refresh di `/cart` atau `/login` tidak 404).

**Lewat CLI (kalau lebih suka terminal):**

```bash
npm install -g vercel
vercel login
vercel        # deploy preview
vercel --prod # deploy production
```

## Catatan penting

- Login/register di sini **mock**, disimpan di `localStorage` browser
  (bukan database sungguhan) — sesuai pilihan yang kamu ambil. Ini cukup
  untuk demo/portofolio, tapi jelaskan di CV/portofolio bahwa ini adalah
  simulasi client-side, bukan sistem auth production.
- Kode voucher contoh yang aktif: `JAGAD10`, `WELCOME15`, `GAYO20`.
- Karena semua data ada di browser, cart/akun akan berbeda-beda per
  perangkat/browser (tidak sinkron lintas device) — ini konsekuensi wajar
  dari "tanpa backend nyata".

## Kenapa direwrite ke React (bukan tetap PHP)?

Proyek asli berbasis PHP + MySQL (server-side rendering, session-based
auth). Vercel tidak mendukung PHP + MySQL persisten secara native, dan yang
lebih penting: posisi yang kamu lamar (Frontend Software Engineer, React)
menilai kemampuan React — komponen, state management, dan integrasi API di
sisi client. Versi ini dibangun untuk menunjukkan hal itu secara langsung.
