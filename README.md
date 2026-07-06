# Cermin Web App

Cermin adalah aplikasi web refleksi pribadi. Pengguna dapat masuk dengan email atau OAuth, menulis jurnal, memilih mode refleksi, melihat hasil refleksi, dan membuka arsip jurnal.

Project ini memakai Next.js App Router, React 19, TanStack Query, Axios, Tailwind CSS 4, dan komponen UI lokal.

## Stack

- Next.js `16.2.9`
- React `19.2.4`
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- Axios
- Sonner untuk toast
- Lucide React untuk icon

## Menjalankan Project

Install dependency:

```bash
bun install
```

Jalankan development server:

```bash
bun dev
```

Buka `http://localhost:3000`.

Command lain:

```bash
bun run build
bun run start
bun run lint
```

## Environment

Project membaca beberapa environment variable:

```bash
NEXT_PUBLIC_API_URL=https://cermin-api.tiarlab.com/api/v1
NEXT_PUBLIC_API_BASE_PATH=/api/v1
NEXT_PUBLIC_SITE_URL=https://cermin.tiarlab.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=google-search-console-token
AUTH_COOKIE_DOMAIN=.tiarlab.com
NEXT_PUBLIC_AUTH_COOKIE_DOMAIN=.tiarlab.com
```

Catatan:

- `NEXT_PUBLIC_API_URL` dipakai untuk OAuth redirect dan rewrite API di `next.config.ts`.
- `NEXT_PUBLIC_API_BASE_PATH` dipakai Axios client. Default-nya `/api/v1`, lalu Next.js rewrite meneruskan request ke API remote.
- `NEXT_PUBLIC_SITE_URL` dipakai untuk canonical URL, Open Graph, robots, dan sitemap.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` opsional untuk verifikasi Google Search Console lewat HTML meta tag.
- `AUTH_COOKIE_DOMAIN` atau `NEXT_PUBLIC_AUTH_COOKIE_DOMAIN` dipakai route logout untuk menghapus cookie lintas subdomain ketika diperlukan.

## Struktur Utama

```txt
src/
  app/                 Route entry, layout, route handler, dan metadata.
  components/          Komponen kecil dan reusable.
  lib/                 Utility umum seperti cn/class merging.
  screens/             UI halaman per feature.
  services/            API client, service feature, query hook, dan type API.
  proxy.ts             Next.js Proxy untuk redirect ringan berbasis cookie.
```

Route di `src/app` sengaja dijaga tipis. UI halaman berada di `src/screens`, sedangkan komunikasi API berada di `src/services`.

## Route Saat Ini

- `/` menampilkan landing page.
- `/login` dan `/register` menampilkan form autentikasi.
- `/auth/google` dan `/auth/apple` memulai OAuth redirect.
- `/dashboard` menampilkan composer jurnal dan pilihan mode refleksi.
- `/dashboard/journals` menampilkan arsip jurnal.
- `/dashboard/journals/[id]` menampilkan hasil refleksi jurnal.
- `/api/auth/logout` menghapus cookie sesi dari browser.

## Pola Data

- `src/services/api/client.ts` membuat Axios client, menyimpan token ke `localStorage` dan cookie, serta menormalisasi error API.
- `src/services/api/endpoint.ts` menjadi daftar endpoint dan helper path parameter.
- `src/services/query/QueryProvider.tsx` memasang TanStack Query global dan toast mutation/query.
- Folder feature seperti `src/services/auth` dan `src/services/journal` berisi service mentah, query hook, dan type API.

## Dokumentasi Internal

- [ARCHITECTURE.md](./ARCHITECTURE.md) menjelaskan aturan struktur folder dan alur data.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) menjelaskan prinsip visual dan komponen UI.
- [oauth.md](./oauth.md) menjelaskan catatan integrasi OAuth.

## Catatan Next.js

Project ini memakai Next.js 16. Mulai versi ini, konsep middleware disebut `proxy.ts`. Sebelum mengubah routing, proxy, caching, atau file convention Next.js, baca dokumentasi lokal di `node_modules/next/dist/docs/` sesuai instruksi `AGENTS.md`.
