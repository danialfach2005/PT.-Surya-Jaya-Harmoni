# PT. Surya Jaya Harmoni — Corporate Website

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel)

**Platform B2B lead-generation untuk supplier sparepart alat berat terpercaya di Indonesia.**

[🌐 Live Site](https://suryajayaharmoni.com) · [📞 Hubungi Kami](https://suryajayaharmoni.com/contact) · [📦 Produk](https://suryajayaharmoni.com/products)

</div>

---

## 📋 Tentang Proyek

**PT. Surya Jaya Harmoni** adalah perusahaan supplier sparepart alat berat yang melayani klien korporat (B2B) di seluruh Indonesia. Website ini dibangun sebagai platform lead-generation kelas enterprise dengan arsitektur modern, performa tinggi, dan sistem self-healing UI otomatis.

### 🎯 Tujuan Bisnis

- Menjadi **digital storefront** profesional untuk klien industri pertambangan, konstruksi, dan perkebunan
- Menghadirkan **pengalaman pengguna premium** yang mencerminkan kualitas layanan perusahaan
- Mengotomasi alur **lead capture & follow-up** melalui integrasi WhatsApp dan form kontak
- Meningkatkan **kepercayaan brand** melalui desain modern dan konten yang terstruktur

### 🏭 Cakupan Layanan

| Kategori | Detail |
|----------|--------|
| **Sparepart Excavator** | Komatsu, Caterpillar, Hitachi, Volvo, Doosan |
| **Sparepart Bulldozer** | Komatsu D85, D155, Caterpillar D6–D10 |
| **Sparepart Crane & Lifting** | Liebherr, Manitowoc, Tadano |
| **Konsultasi Teknis** | Analisis kebutuhan, rekomendasi part, garansi keaslian |
| **Supply Chain** | Pengiriman ke seluruh Indonesia, termasuk wilayah terpencil |

---

## 🚀 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Runtime** | [Bun](https://bun.sh) |
| **Framework** | [Next.js 15](https://nextjs.org) (App Router) |
| **UI** | [React 19](https://react.dev) + [Framer Motion](https://www.framer.com/motion/) |
| **Styling** | [TailwindCSS 3.4](https://tailwindcss.com) + Custom Design System |
| **Icons** | [Lucide React](https://lucide.dev) |
| **State** | [Redux Toolkit](https://redux-toolkit.js.org) + [Zustand](https://zustand-demo.pmnd.rs) |
| **HTTP Client** | [Axios](https://axios-http.com) + Next.js API Routes |
| **Performance** | [web-vitals](https://web.dev/vitals/) |
| **Deployment** | [Vercel](https://vercel.com) (Singapore region) |
| **Type Safety** | TypeScript 5.7 (strict mode) |

---

## 🤖 AI Auto-Fix System

Website ini dilengkapi dengan **sistem self-healing UI** yang secara otomatis mendeteksi dan memperbaiki anomali tampilan tanpa intervensi manual.

```
monitor → detect → auto-fix → log → prevent recurrence
```

### Deteksi & Perbaikan Otomatis

| Issue | Detector | Fix Engine |
|-------|----------|------------|
| Navbar flicker | `detectNavbarGlitch.ts` | `autoFixNavbar.ts` — GPU layer promotion |
| Scroll jump | `useScrollMonitor.ts` | Log + alert |
| Layout shift (CLS) | `webVitals.ts` | Log + CLS metric tracking |
| Animation overload | `animationFix.ts` | `.animation-throttle` CSS class |
| Reduced motion | `animationFix.ts` | `.reduce-motion` CSS class |
| Render anomaly | `DebugProvider.tsx` | PerformanceObserver long-task detection |

### Store Terpusat

```ts
// Semua issue & resolusi tersimpan di:
import { useAutoFixStore } from '@/core/debug/autoFixStore'

const { issues, resolved, fixCount } = useAutoFixStore()
```

### Error Boundary

```tsx
import ErrorBoundary from '@/shared/components/ErrorBoundary'

// Wrap section kritis untuk UI isolation:
<ErrorBoundary>
  <CriticalSection />
</ErrorBoundary>
```

---

## 🏗️ Struktur Proyek

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout — SEO, Navbar, Footer, Providers
│   ├── page.tsx                # Landing page (Hero, Features, CTA)
│   ├── about/                  # Halaman profil perusahaan
│   ├── products/               # Katalog & detail produk
│   ├── services/               # Halaman layanan
│   ├── contact/                # Form kontak & informasi
│   └── api/
│       └── debug/              # POST /api/debug — server-side error logging
│
├── core/                       # Infrastruktur & logika inti
│   ├── api/                    # Axios instance (interceptors, base URL)
│   ├── config/                 # site.ts — nama, URL, meta, kontak
│   ├── debug/                  # 🤖 AI Auto-Fix System
│   │   ├── autoFixStore.ts     # Zustand store untuk issues & resolved
│   │   ├── detectNavbarGlitch.ts  # Polling detector anomali navbar
│   │   ├── autoFixNavbar.ts    # Engine perbaikan navbar (GPU promotion)
│   │   ├── animationFix.ts     # Reduced-motion + animation count audit
│   │   ├── hydrationFix.ts     # SSR guard + onClientReady helper
│   │   ├── DebugProvider.tsx   # Client provider — wires semua sistem
│   │   ├── debugStore.ts       # Zustand store untuk debug logs
│   │   ├── logger.ts           # logDebug() — console + store logging
│   │   ├── sendLog.ts          # POST ke /api/debug
│   │   ├── useScrollMonitor.ts # Hook deteksi scroll jump
│   │   └── webVitals.ts        # CLS, LCP, INP, FCP, TTFB monitoring
│   ├── hooks/                  # Custom React hooks
│   └── store/                  # Redux store (RTK)
│
├── modules/                    # Feature modules (domain-driven)
│   ├── company/                # Hero, Stats, About, CTA sections
│   ├── product/                # ProductCard, FeaturedProducts, catalog
│   ├── lead/                   # Lead capture form & service
│   └── contact/                # Contact form & Redux slice
│
├── shared/                     # Komponen UI yang dapat digunakan ulang
│   └── components/
│       ├── Navbar.tsx          # Sticky navbar dengan backdrop blur
│       ├── Footer.tsx          # Footer korporat
│       ├── ErrorBoundary.tsx   # Production error boundary
│       ├── SectionReveal.tsx   # Framer Motion scroll reveal
│       ├── Reveal.tsx          # Animasi reveal generik
│       ├── WhatsAppFloat.tsx   # Tombol WhatsApp mengambang
│       └── ReduxProvider.tsx   # Redux store provider
│
└── styles/
    └── globals.css             # Design system — tokens, utilities, animasi
```

---

## ⚡ Getting Started

### Prasyarat

- [Bun](https://bun.sh) >= 1.0
- Node.js >= 20 (fallback)

### Instalasi

```bash
# Clone repo
git clone https://github.com/your-org/surya-jaya-harmoni.git
cd surya-jaya-harmoni

# Install dependencies
bun install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local sesuai kebutuhan
```

### Development

```bash
bun dev
# → http://localhost:3000
```

### Build & Production

```bash
# Type check + build
bun run build

# Jalankan production server lokal
bun start

# Lint
bun run lint

# Format
bun run format

# Test
bun run test
```

---

## 🌐 Environment Variables

Salin `.env.example` ke `.env.local` lalu isi nilai yang sesuai:

```bash
cp .env.example .env.local
```

| Variable | Keterangan | Contoh |
|----------|------------|--------|
| `NEXT_PUBLIC_APP_URL` | URL publik website | `https://suryajayaharmoni.com` |
| `NEXT_PUBLIC_API_URL` | Base URL API | `https://suryajayaharmoni.com/api` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp bisnis | `628123456789` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID (opsional) | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN (opsional) | `https://xxx@sentry.io/xxx` |

> ⚠️ **Jangan pernah** commit file `.env.local` ke repository. File ini sudah ditambahkan ke `.gitignore`.

---

## 🚀 Deployment (Vercel)

### Deploy Manual

```bash
# Install Vercel CLI
bun add -g vercel

# Login
vercel login

# Deploy ke production
vercel --prod
```

### Deploy Otomatis via GitHub

1. Push repository ke GitHub
2. Buka [Vercel Dashboard](https://vercel.com/dashboard)
3. **Import Project** → pilih repository ini
4. Vercel akan otomatis mendeteksi Next.js
5. Tambahkan environment variables di Settings → Environment Variables
6. Setiap push ke `main` akan men-trigger production deploy

### Konfigurasi Vercel

File `vercel.json` sudah dikonfigurasi dengan:

- ✅ Region: **Singapore** (`sin1`) — latensi optimal untuk Indonesia
- ✅ Build command: `bun run build`
- ✅ Package manager: Bun
- ✅ Headers keamanan tambahan (HSTS, Permissions-Policy)
- ✅ Cache immutable untuk aset statis

---

## 🛡️ Security Headers

Header keamanan dikonfigurasi di `next.config.ts` dan `vercel.json`:

| Header | Nilai |
|--------|-------|
| `Content-Security-Policy` | Membatasi sumber script, style, dan koneksi |
| `X-Frame-Options` | `DENY` — mencegah clickjacking |
| `X-Content-Type-Options` | `nosniff` — mencegah MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Strict-Transport-Security` | HSTS 2 tahun + preload |
| `Permissions-Policy` | Menonaktifkan kamera, mikrofon, geolokasi |

---

## 📊 Performance Target

| Metrik | Target | Keterangan |
|--------|--------|------------|
| Lighthouse Score | ≥ 90 | Performance, Accessibility, SEO |
| LCP | < 2.5s | Largest Contentful Paint |
| CLS | < 0.1 | Cumulative Layout Shift |
| INP | < 200ms | Interaction to Next Paint |
| TTFB | < 800ms | Time to First Byte |

---

## 📄 License

© 2025 PT. Surya Jaya Harmoni. All rights reserved.

Website ini adalah properti eksklusif PT. Surya Jaya Harmoni. Dilarang mendistribusikan, memodifikasi, atau menggunakan kode ini tanpa izin tertulis.
