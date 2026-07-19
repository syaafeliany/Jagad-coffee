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
