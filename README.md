<div align="center">

![Alight Motion Premium Creator Banner](public/images/og-image.jpg)

# Alight Motion Premium Creator

**Platform utilitas web bergaya *Motion-Graphics Studio* untuk aktivasi Alight Motion Premium (Pro) via Magic Link dengan arsitektur *3-Tier Auto-Failover API*.**  
Dirancang dan dikelola secara independen oleh **[Nimzz](https://github.com/Nimzz-pemboy)**.

[![Live Website](https://img.shields.io/badge/Live_Website-alight--motion--premium--nimzz.web.id-254EDB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://alight-motion-premium-nimzz.web.id/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TanStack Start](https://img.shields.io/badge/TanStack_Start-SSR-FF4154?style=for-the-badge&logo=tanstack&logoColor=white)](https://tanstack.com/start)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Production URL:** [https://alight-motion-premium-nimzz.web.id/](https://alight-motion-premium-nimzz.web.id/)  
*Gratis · Unofficial · 3-Tier Auto-Failover · Zero-Password · Not for Commercial Resale*

</div>

---

## Daftar Isi

1. [Gambaran Umum & Arsitektur 3-Tier Failover](#1-gambaran-umum--arsitektur-3-tier-failover)
2. [Fitur & Pembaruan Unggulan](#2-fitur--pembaruan-unggulan)
3. [Peta Rute & Halaman](#3-peta-rute--halaman)
4. [Tech Stack & Spesifikasi Teknis](#4-tech-stack--spesifikasi-teknis)
5. [Struktur Direktori](#5-struktur-direktori)
6. [Panduan Instalasi & Pengembangan Lokal](#6-panduan-instalasi--pengembangan-lokal)
7. [Konfigurasi Environment Variables](#7-konfigurasi-environment-variables)
8. [Standar Keamanan & Privasi Data (PII Redaction)](#8-standar-keamanan--privasi-data-pii-redaction)
9. [SEO, OpenGraph & Structured Data (JSON-LD)](#9-seo-opengraph--structured-data-json-ld)
10. [Build & Deployment Produksi](#10-build--deployment-produksi)
11. [Disclaimer & Komunitas](#11-disclaimer--komunitas)

---

## 1. Gambaran Umum & Arsitektur 3-Tier Failover

**Alight Motion Premium Creator** adalah aplikasi web full-stack berbasis **Server-Side Rendering (SSR)** yang dibangun dengan **React 19** dan **TanStack Start (Vite + Nitro)**. Seluruh permintaan aktivasi dan verifikasi dijalankan di sisi server (*Server Functions*) dengan **routing failover otomatis 3 tingkat** untuk menjaga ketersediaan layanan tetap tinggi tanpa mengekspos API key ke browser.

```text
┌────────────────────┐      RPC / ServerFn      ┌──────────────────────────────┐
│   Browser Client   │ ───────────────────────► │   TanStack Start SSR Layer   │
│ (React 19 + Canvas)│ ◄─────────────────────── │ (CSRF · Zod · PII Redactor)  │
└────────────────────┘   Sanitized Data Only    └──────────────┬───────────────┘
                                                               │
                            ┌──────────────────────────────────┼──────────────────────────────────┐
                            ▼                                  ▼                                  ▼
               ┌────────────────────────┐         ┌────────────────────────┐         ┌────────────────────────┐
               │  TIER 01 · PRIMARY     │  auto   │  TIER 02 · FALLBACK #1 │  auto   │  TIER 03 · FALLBACK #2 │
               │  Theresa API           │ ──────► │  Kyzz API              │ ──────► │  Nimzz Gateway         │
               │  api.theresav.eu       │ failover│  api.kyzzz.xyz         │ failover│  am-premium-nimzz      │
               └────────────────────────┘         └────────────────────────┘         └────────────────────────┘
```

### Urutan Prioritas Gateway

| Prioritas | Gateway | Endpoint Send | Endpoint Verify | Autentikasi (Server-Only) |
| :---: | :--- | :--- | :--- | :--- |
| **Tier 1 (Utama)** | **Theresa API** | `GET /api/premium/alightmotion/send` | `GET /api/premium/alightmotion/verify` | `THERESAV_API_KEY` |
| **Tier 2 (Fallback #1)** | **Kyzz API** | `GET /api/premium/amprem` | `GET /api/premium/amprem-verif` | `KYU_API_KEY` (`x-api-key`) |
| **Tier 3 (Fallback #2)** | **Nimzz Gateway** | `POST /api/send-link` | `POST /api/verify` | Public Fallback URL (`VITE_API_BASE_URL`) |

> **Perilaku Failover Cerdas:** Jika gateway prioritas mengalami *timeout*, HTTP 5xx, limit/kuota harian tercapai, atau kunci API belum dikonfigurasi, sistem otomatis beralih ke gateway berikutnya secara transparan. Error validasi dari input pengguna (seperti `INVALID_EMAIL`, `INVALID_OOB_CODE`, atau `EXPIRED_OOB_CODE`) tetap dikembalikan dengan pesan yang mudah dipahami.

---

## 2. Fitur & Pembaruan Unggulan

- **Obsidian Emerald Studio UI & Smooth Animations**  
  Default *Dark Mode* berkontras tinggi (**Obsidian Carbon** + **Electric Emerald** + **Cyan Signal** dengan opsi *Light Mode*), lengkap dengan *top scroll-progress bar*, animasi *scroll-reveal* 60fps di seluruh halaman, kurva *cubic-bezier*, *keyframe diamond nodes*, dan bingkai editor Alight Motion pada hero stage.
- **Konsol Aktivasi Terpandu 5 Tahap & Layar Sukses VIP (`/aktivasi`)**  
  Alur modular yang terstruktur rapi dari input email hingga verifikasi lisensi Pro, lengkap dengan:
  - *Quick-fill domain chips* (`@gmail.com`, `@outlook.com`, `@yahoo.com`) untuk mempercepat input di perangkat mobile.
  - Deteksi format URL Magic Link secara *real-time* sebelum tombol verifikasi ditekan.
  - *Countdown timer* masa aktif tautan 5 menit, *auto-save state* (`localStorage`), propagasi `orderId` otomatis, serta layar **Aktivasi Premium Berhasil** berdekorasi SVG confetti, kartu salin instan, dan sertifikat Canvas HD.
- **Telemetri Multi-Node Real-Time (`/status` & `/sistem`)**  
  Diagram topologi SVG interaktif yang memantau status *aktif/siaga/offline* dan latensi (`ms`) seluruh node server secara paralel tanpa membocorkan nama vendor upstream ke antarmuka publik.
- **Live SSE Real-Time HTML5 Canvas Testimoni (`/testimoni` & `/api/testimonials-stream`)**  
  Streaming *Server-Sent Events (SSE)* real-time sehingga aktivasi baru langsung muncul seketika di papan kanvas interaktif (*drag & zoom board* dan *gallery grid*), dirender beresolusi 2× HD (`2160×1240`) dalam 4 tema (*Emerald Obsidian*, *Midnight Aurora*, *Cobalt Blueprint*, *Studio Light*) lengkap dengan sensor privasi otomatis & unduh `.png`.
- **Nimzz AI Studio Copilot (`/api/nimzz-ai`)**  
  Asisten percakapan *streaming SSE* berdesain studio dengan *orbital AI core SVG*, *markdown* terformat (langkah bernomor, teks tebal, tombol navigasi langsung ke halaman), *typing waveform* animatif, tombol salin jawaban, *expand/compact mode*, dan tombol *Stop Generating*.
- **Proteksi Privasi & Sensor PII Otomatis**  
  Seluruh field sensitif (`token`, `secret`, `apikey`, `refresh`, `idToken`, dll.) diblokir di sisi server sebelum mencapai klien, dan data publik pada kanvas testimoni disensor otomatis (`ri••••••99@gmail.com`, `GPA.3389-••••-••••-7741`, `mP9x••••••••••8cA1`).

---

## 3. Peta Rute & Halaman

| Rute | File | Fungsi & Deskripsi |
| :--- | :--- | :--- |
| `/` | [`src/routes/index.tsx`](src/routes/index.tsx) | Halaman utama: Hero Motion-Stage SVG, alur 3 langkah inti, live 3-tier topology, persiapan awal, dan ringkasan FAQ. |
| `/aktivasi` | [`src/routes/aktivasi.tsx`](src/routes/aktivasi.tsx) | Ruang kerja aktivasi 5 langkah terpandu dengan *stepper timeline*, *countdown* 5 menit, dan kartu hasil + Canvas PNG. |
| `/testimoni` | [`src/routes/testimoni.tsx`](src/routes/testimoni.tsx) | Papan kanvas interaktif bukti aktivasi *real-time* dengan sensor privasi otomatis & studio unduh PNG. |
| `/panduan` | [`src/routes/panduan.tsx`](src/routes/panduan.tsx) | Panduan visual 6 tahap lengkap dengan tangkapan layar aplikasi Gmail (inbox, folder Spam, dan cara salin URL). |
| `/troubleshooting` | [`src/routes/troubleshooting.tsx`](src/routes/troubleshooting.tsx) | Direktori solusi kendala umum dan kode error (`INVALID_EMAIL`, `INVALID_OOB_CODE`, `EXPIRED_OOB_CODE`, `TOO_MANY_ATTEMPTS`). |
| `/faq` | [`src/routes/faq.tsx`](src/routes/faq.tsx) | Pertanyaan umum seputar layanan gratis, Magic Link, dan mekanisme 3-Tier Failover. |
| `/status` | [`src/routes/status.tsx`](src/routes/status.tsx) | Monitoring kesehatan 3 gateway secara paralel (*live latency*, status aktif/siaga) dan rincian paket Pro. |
| `/sistem` | [`src/routes/sistem.tsx`](src/routes/sistem.tsx) | Dokumentasi arsitektur SSR, topologi failover 3 server, isolasi API key, dan prinsip zero-password. |
| `/donasi` | [`src/routes/donasi.tsx`](src/routes/donasi.tsx) | Dukungan sukarela pemeliharaan server & kuota API via QRIS dengan unggah bukti transfer ke Telegram. |
| `/kontribusi` | [`src/routes/kontribusi.tsx`](src/routes/kontribusi.tsx) | Profil pengembang (**Nimzz**) beserta tautan resmi komunitas. |
| `/api/nimzz-ai` | [`src/routes/api/nimzz-ai.ts`](src/routes/api/nimzz-ai.ts) | Endpoint POST *streaming* untuk asisten Nimzz AI. |
| `/api/testimonials-stream` | [`src/routes/api/testimonials-stream.ts`](src/routes/api/testimonials-stream.ts) | Endpoint GET *Server-Sent Events (SSE)* untuk stream testimoni real-time. |

---

## 4. Tech Stack & Spesifikasi Teknis

| Kategori | Teknologi | Versi | Kegunaan |
| :--- | :--- | :---: | :--- |
| **Core Framework** | React + TypeScript | `19.2.0` / `5.8.3` | Antarmuka deklaratif dengan *strict type safety* (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`). |
| **SSR & Routing** | TanStack Start + Router | `^1.169.3` / `^1.170.45` | Full-stack SSR, *file-based routing*, dan *type-safe Server Functions*. |
| **Build & Runtime** | Vite + Nitro | `8.1.5` / `3.0.x` | Bundler generasi terbaru dan *universal server adapter* (Vercel, Cloudflare, Node, Netlify). |
| **Styling & UI** | Tailwind CSS v4 + Radix UI | `^4.2.1` | Sistem token OKLCH (Light/Dark), komponen aksesibel (`shadcn/ui`), dan dekorasi SVG vektor kustom. |
| **Data & State** | TanStack React Query | `^5.101.1` | Manajemen cache asinkron, *polling* status 3 gateway, dan mutasi aktivasi. |
| **Validation** | Zod + React Hook Form | `^3.25.76` | Validasi ketat seluruh input klien dan payload RPC server. |
| **Typography & Icons** | Google Fonts + Font Awesome + SVG | `6.5.2` | *Bricolage Grotesque*, *Plus Jakarta Sans*, *JetBrains Mono*, serta ikonografi & ornamen vektor SVG. |

---

## 5. Struktur Direktori

```text
alight-motion-premium-website/
├── public/
│   ├── images/
│   │   ├── panduan/                  # Tangkapan layar panduan Gmail (01 s/d 05)
│   │   ├── logo.png                  # Logo identitas aplikasi
│   │   ├── og-image.jpg              # Banner OpenGraph social preview (1200x640)
│   │   └── thumbnail.png             # Ilustrasi showcase Alight Motion Pro
│   ├── avatar.jpg · banner.jpg       # Aset profil halaman Kontribusi
│   ├── qris.jpg                      # Kode QRIS dukungan komunitas
│   └── robots.txt · sitemap.xml · site.webmanifest
├── src/
│   ├── components/
│   │   ├── site/
│   │   │   ├── activation/           # Modul konsol aktivasi terpecah rapi
│   │   │   │   ├── ActivationHelpers.tsx     # Notice, CountdownBanner, konstanta step
│   │   │   │   ├── ActivationStepper.tsx     # Timeline stepper 5 tahap
│   │   │   │   └── ActivationSuccessCard.tsx # Kartu hasil Pro + Celebration SVG + Canvas
│   │   │   ├── ActivationFlow.tsx    # Orkestrator alur 5 langkah & state persistence
│   │   │   ├── AfterSuccess.tsx      # Panduan 5 langkah pasca-aktivasi
│   │   │   ├── ApiStatusCard.tsx     # Kartu status operasional & ringkasan 3 gateway
│   │   │   ├── ApiStatusDot.tsx      # Pill indikator status failover inline
│   │   │   ├── BottomNav.tsx         # Navigasi bawah seluler + Drawer direktori
│   │   │   ├── Disclaimer.tsx        # Klausul transparansi & anti-resale
│   │   │   ├── DonationForm.tsx      # Formulir unggah bukti transfer QRIS
│   │   │   ├── Footer.tsx            # Footer arsitektural dengan ornamen SVG
│   │   │   ├── GatewayTopology.tsx   # Diagram SVG & kartu status 3-tier failover
│   │   │   ├── MotionPrimitives.tsx  # Reveal, SpotlightSurface, SectionIndex, SignalPipeline
│   │   │   ├── Navbar.tsx            # Navigasi pill 3-zona + Light/Dark theme toggle
│   │   │   ├── NimzzAI.tsx           # Widget asisten chat streaming SSE
│   │   │   ├── PageHeader.tsx        # Header subhalaman seragam dengan SVG blueprint
│   │   │   ├── StudioDecor.tsx       # Pustaka dekorasi SVG (HeroBackdrop, MotionStageFrame, dll.)
│   │   │   ├── TestimonialCanvas.tsx # Engine HTML5 <canvas> renderer & PNG exporter
│   │   │   └── WelcomeModal.tsx      # Dialog informasi layanan kontekstual
│   │   └── ui/                       # Komponen primitif berbasis Radix UI / shadcn
│   ├── config/
│   │   ├── api.ts                    # Konfigurasi 3-tier gateway (Theresa, Kyzz, Nimzz)
│   │   └── site.ts                   # Konfigurasi terpusat domain, SEO, & OpenGraph
│   ├── hooks/
│   │   └── use-api-status.ts         # Hook telemetri 3-tier health check & paket
│   ├── lib/
│   │   ├── am-api.functions.ts       # Server Functions: 3-tier failover send, verify, health, info
│   │   ├── donation.functions.ts     # Server Function: pengiriman bukti QRIS ke Telegram Bot
│   │   ├── testimonials.functions.ts # Server Functions & PII Redactor kanvas testimoni
│   │   └── unlimitedai.ts            # Klien streaming LLM untuk Nimzz AI
│   ├── routes/                       # File-based routing TanStack Router
│   ├── server.ts · start.ts          # Entrypoint SSR, CSRF middleware, & error handler
│   └── styles.css                    # Token Tailwind v4 (Light/Dark) & keyframe 60fps
├── .env.example                      # Template variabel lingkungan (tanpa kunci rahasia)
├── package.json · tsconfig.json · vite.config.ts
└── README.md
```

---

## 6. Panduan Instalasi & Pengembangan Lokal

### Prasyarat Sistem
- **Node.js** `>= 20.12.0` (direkomendasikan Node.js 22 LTS / 24 LTS)
- **npm** `>= 10`

### Langkah Menjalankan

```bash
# 1. Kloning repositori
git clone https://github.com/NimzzAI/Alight-motion-premium-website.git
cd Alight-motion-premium-website

# 2. Instal seluruh dependensi
npm install

# 3. Salin template environment lalu isi API key server
cp .env.example .env

# 4. Jalankan server pengembangan (http://localhost:3000)
npm run dev
```

### Daftar Skrip (`package.json`)

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite + TanStack Start pada port `3000`. |
| `npm run build` | Membangun bundel produksi (*client* & *SSR server*) menggunakan Vite dan Nitro. |
| `npm run preview` | Menjalankan pratinjau hasil *build* produksi secara lokal. |
| `npm run lint` | Memvalidasi kualitas kode TypeScript dan React menggunakan ESLint 9. |
| `npm run format` | Merapikan format seluruh kode sumber menggunakan Prettier. |

---

## 7. Konfigurasi Environment Variables

Salin [`.env.example`](.env.example) menjadi `.env` (untuk lokal) atau atur langsung pada dashboard *Environment Variables* penyedia hosting (Vercel / Cloudflare / VPS):

```dotenv
# Tier 1 (Primary) — Theresa API (https://api.theresav.eu/docs)
THERESAV_API_KEY=

# Tier 2 (Fallback #1) — Kyzz API (https://api.kyzzz.xyz/docs/premium)
KYU_API_KEY=

# Tier 3 (Fallback #2) — Legacy AM Premium Nimzz API (Opsional)
VITE_API_BASE_URL=https://am-premium-nimzz.vercel.app

# Konfigurasi Bot Telegram untuk Fitur Unggah Bukti Donasi (Opsional / Server-Only)
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

| Variabel | Sifat | Wajib? | Keterangan |
| :--- | :--- | :---: | :--- |
| `THERESAV_API_KEY` | **Rahasia (Server)** | Disarankan | API key untuk gateway utama **Theresa API** (`/api/premium/alightmotion/send` & `verify`). |
| `KYU_API_KEY` | **Rahasia (Server)** | Disarankan | API key (`x-api-key`) untuk fallback tier 2 **Kyzz API** (`/api/premium/amprem` & `amprem-verif`). |
| `VITE_API_BASE_URL` | Publik | Tidak | URL gateway cadangan tier 3 (default `https://am-premium-nimzz.vercel.app`). |
| `TELEGRAM_BOT_TOKEN` | **Rahasia (Server)** | Opsional | Token otorisasi HTTP API dari `@BotFather` untuk menerima bukti donasi QRIS. |
| `TELEGRAM_CHAT_ID` | **Rahasia (Server)** | Opsional | ID pengguna/grup/channel Telegram tujuan notifikasi bukti donasi. |

> **Catatan Keamanan:** Jangan pernah menaruh `THERESAV_API_KEY` atau `KYU_API_KEY` dengan awalan `VITE_` agar tidak ikut ter-bundle ke kode browser klien. File `.env` dan `api.txt` sudah masuk daftar `.gitignore`.

---

## 8. Standar Keamanan & Privasi Data (PII Redaction)

1. **Isolasi Kunci API & Sanitasi Respons (`src/lib/am-api.functions.ts`)**  
   Seluruh panggilan ke Theresa API, Kyzz API, dan Nimzz Gateway dieksekusi di sisi server. Properti maupun pesan error yang cocok dengan pola sensitif (`/token|secret|credential|password|cookie|refresh|idtoken|apikey|authorization/i`) diblokir sebelum dikirim ke klien.
2. **Sensor Identitas Otomatis (`src/lib/testimonials.functions.ts`)**  
   Setiap testimoni aktivasi otomatis disamarkan menjadi format aman:
   - Email: `ri••••••99@gmail.com`
   - Order ID: `GPA.3389-••••-••••-7741`
   - UID: `mP9x••••••••••8cA1`
3. **CSRF Protection & Validasi Skema Zod (`src/start.ts`)**  
   Seluruh *Server Functions* dilindungi `createCsrfMiddleware` serta validasi ketat skema Zod (termasuk pembatasan tipe MIME dan ukuran maksimal 5MB pada unggahan bukti donasi).
4. **Rate Limiting & Anti-Jailbreak (`src/routes/api/nimzz-ai.ts`)**  
   Endpoint Nimzz AI menerapkan pembatasan permintaan per IP dan penyaringan upaya manipulasi instruksi sistem.

---

## 9. SEO, OpenGraph & Structured Data (JSON-LD)

Seluruh konfigurasi metadata terpusat di [`src/config/site.ts`](src/config/site.ts):

- **Canonical & Robots Directives**: Tag `<link rel="canonical">` spesifik tiap halaman dengan arahan `index, follow, max-image-preview:large`.
- **OpenGraph & Twitter Cards**: Kartu pratinjau penuh `summary_large_image` (`1200x640`) untuk WhatsApp, Telegram, Discord, dan X.
- **Schema.org JSON-LD**: `WebSite`, `Organization`, `WebApplication` pada layout akar, `HowTo` pada `/panduan`, dan `FAQPage` pada `/faq`.

---

## 10. Build & Deployment Produksi

Proyek ini menggunakan **Nitro** sehingga siap di-deploy ke **Vercel**, **Cloudflare Pages/Workers**, **Netlify**, maupun **VPS (Node.js/Docker)**:

```bash
# 1. Validasi tipe & linting
npx tsc --noEmit && npm run lint

# 2. Bangun bundel produksi
npm run build
```

Pastikan `THERESAV_API_KEY` dan `KYU_API_KEY` sudah ditambahkan pada pengaturan *Environment Variables* di platform deployment Anda.

---

## 11. Disclaimer & Komunitas

- **Independen & Unofficial**: Proyek ini adalah inisiatif komunitas independen oleh **Nimzz** dan tidak berafiliasi dengan, disponsori oleh, maupun disetujui oleh **Alight Creative, Inc.**
- **Gratis & Anti-Resale**: Layanan ini disediakan secara gratis untuk tujuan edukasi dan utilitas komunitas kreator. Dilarang keras memperjualbelikan akses situs ini.

<div align="center">

Dikembangkan dan dikelola oleh **[Nimzz](https://github.com/Nimzz-pemboy)**  
[Website Resmi](https://alight-motion-premium-nimzz.web.id/) · [Telegram](https://t.me/Nimzz4) · [Saluran WhatsApp](https://whatsapp.com/channel/0029VbBhZWdGJP8HlbGaE63Q) · [TikTok](https://tiktok.com/@nimzz_bocil_pokemon)

</div>
