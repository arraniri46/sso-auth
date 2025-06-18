## SSO Authentication System with Next.js App Router (Fullstack)

Proyek ini adalah implementasi sistem **Single Sign-On (SSO)** menggunakan **Next.js Fullstack** berbasis **App Router**, di mana frontend dan backend terintegrasi dalam satu aplikasi. Sistem ini cocok untuk autentikasi terpusat di aplikasi-aplikasi internal Anda.

---

## ✨ Fitur

- 🔐 Sistem login/logout dengan SSO
- 🍪 Token disimpan menggunakan HTTP-only cookies
- 🧠 Middleware untuk proteksi halaman (route guarding)
- 📦 API terintegrasi via `app/api/`
- 📁 App Router architecture (`app/` folder)

---

## 📁 Struktur Proyek (App Router)

```bash
src/
├── @types/                # Tipe-tipe global dan custom
├── app/                   # App Router directory
│   ├── (backend)/api/v1   # API route handlers (auth, tokens, etc.) (BACKEND AREA)
│   ├── (frontend)         # API route handlers (auth, tokens, etc.) (BACKEND AREA)
  │   ├── (auth)/          # Halaman terkait login, register, dll.
  │   ├── (protected)/     # Rute yang memerlukan autentikasi
  │   └── (public)/        # Rute umum (home, about, dll.)
│   ├── globals.css        # Global CSS
│   ├── icon.ico           # Favicon
│   ├── layout.tsx         # Root layout
│   ├── not-found.tsx      # Custom 404
│   └── providers.tsx      # Context Providers (Theme/Auth)
├── assets/                # Gambar/icon statis
├── components/            # Komponen UI reusable
├── config/                # Konfigurasi global (env, constants)
├── constants/             # Nilai tetap untuk sistem
├── lib/                   # Helper dan utilitas (auth, crypto)
├── store/                 # State management (Zustand/Context)
├── validation/            # Skema validasi (Yup/Zod)

```


---

## 🚀 Fitur Utama

- ✅ SSO Login
- ✅ JWT-based API authentication
- ✅ Middleware untuk proteksi rute
- ✅ Autentikasi sisi server & client
- ✅ Struktur modular dan scalable
- ✅ Dukungan multi-role (admin, user, dll)
- ✅ Dukungan multi-domain (opsional)

---

## 🛠️ Setup & Instalasi

```bash
# 1. Clone repositori
git clone https://github.com/Kanwil-Kementerian-Hukum-Sumut/sso-auth.git
cd sso-auth
```

# 2. Install dependencies
```bash
npm install
```

# 3. Buat .env.local
```bash
cp .env.example .env.local
```

```bash
JWT_SECRET=your_secret_key
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

🧪 Development
```bash
npm run dev
```

📦 Build

```bash
npm run build
npm run start
```