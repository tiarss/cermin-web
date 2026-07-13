# Architecture

Dokumen ini menjadi acuan struktur folder dan cara menulis kode di project `cermin-web-app`. Project memakai Next.js 16 App Router. Folder `src/app` dijaga tetap tipis: route, layout, metadata, route handler, dan state file route saja. UI halaman tinggal di `src/screens`, sedangkan komunikasi API tinggal di `src/services`.

## Prinsip Utama

- `src/app` menentukan URL dan menghubungkan route ke screen.
- UI halaman berada di `src/screens`.
- Komponen kecil dan reusable berada di `src/components`.
- Module adalah susunan beberapa komponen yang membentuk bagian besar dari sebuah view.
- API client, query hook, service feature, dan type request/response berada di `src/services`.
- Utility umum berada di `src/lib`.
- Next.js Proxy berada di `src/proxy.ts`.
- Type API feature disimpan dekat service feature masing-masing.

## Struktur Folder Saat Ini

```txt
src/
  app/
    layout.tsx
    page.tsx
    login/
      page.tsx
    register/
      page.tsx
    dashboard/
      page.tsx
      journals/
        page.tsx
        [id]/
          page.tsx
    auth/
      google/
        page.tsx
      apple/
        page.tsx
    api/
      auth/
        logout/
          route.ts
    globals.css

  components/
    layout/
      LandingHeader.tsx
    ui/
      Button.tsx
      PopConfirm.tsx
      Textarea.tsx
      TextField.tsx
      sonner.tsx

  lib/
    utils.ts

  screens/
    home/
      view/
        HomeView.tsx
      modules/
        HeroSection.tsx
        FeatureSection.tsx
        HowItWorksSection.tsx
        SupportSection.tsx
        FinalCtaSection.tsx
        HomeFooter.tsx
      constants.ts
      index.ts

    auth/
      view/
        LoginView.tsx
        RegisterView.tsx
      modules/
        AuthShell.tsx
        LoginForm.tsx
        RegisterForm.tsx
        OAuthButtons.tsx
        NicknameModal.tsx
        AuthDivider.tsx
        AuthErrorSnackbar.tsx
      constants.ts
      index.ts

    dashboard/
      view/
        DashboardView.tsx
        JournalListView.tsx
        JournalResultView.tsx
      modules/
        DashboardHeader.tsx
        JournalComposer.tsx
        ModeChooser.tsx
        SessionGate.tsx
      constants.ts
      index.ts

  services/
    api/
      client.ts
      endpoint.ts
      error.ts
      index.ts
      type.ts
    auth/
      auth.query.ts
      auth.service.ts
      oauth.ts
      index.ts
      type.ts
    journal/
      journal.query.ts
      journal.service.ts
      index.ts
      type.ts
    query/
      QueryProvider.tsx
      index.ts
    docs/
      openapi.json

  proxy.ts
```

Folder tambahan seperti `src/hooks`, `src/constants`, atau `src/types` boleh ditambahkan nanti jika benar-benar ada kebutuhan lintas feature. Jangan membuat folder global hanya untuk satu pemakaian lokal.

## Aturan `src/app`

`src/app` adalah boundary routing Next.js. File di sini sebaiknya pendek dan hanya menghubungkan route ke screen, redirect, route handler, atau layout.

Contoh route tipis:

```tsx
import { HomeView } from "@/screens/home";

export default function Page() {
  return <HomeView />;
}
```

Yang boleh ada di `src/app`:

- `layout.tsx` untuk root layout, font, metadata, dan provider global.
- `page.tsx` untuk route entry.
- `loading.tsx`, `error.tsx`, dan `not-found.tsx` jika route butuh state khusus.
- route group seperti `(public)` atau `(protected)` jika butuh membagi layout tanpa mengubah URL.
- `route.ts` untuk API route atau backend-for-frontend endpoint kecil.
- redirect route seperti `src/app/auth/google/page.tsx`.

Yang tidak boleh jadi kebiasaan di `src/app`:

- JSX halaman yang panjang.
- Business logic halaman.
- API helper feature.
- Komponen kecil yang reusable.
- Custom hook feature.

Untuk Next.js 16, `params` dan `searchParams` pada page dapat berbentuk `Promise`. Ikuti pola lokal saat membaca nilai:

```tsx
type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const mode = params.mode;
  const initialMode =
    mode === "mirror" || mode === "free_write" ? mode : null;

  return <DashboardView initialMode={initialMode} />;
}
```

## Aturan `src/screens`

Setiap feature atau halaman besar punya folder sendiri di `src/screens/<feature>`.

Struktur umum:

```txt
screens/
  feature-name/
    view/
      FeatureNameView.tsx
    modules/
      FeatureHeader.tsx
      FeatureContent.tsx
    constants.ts
    index.ts
```

`view/` berisi root UI untuk route. View bertugas menyusun module, menerima initial props dari `src/app`, dan menjadi entry utama yang dipanggil route.

`modules/` berisi bagian halaman yang lebih besar dari komponen kecil, misalnya `HeroSection`, `JournalComposer`, `ModeChooser`, atau `LoginForm`. Module boleh memanggil komponen kecil dari `src/components`.

`constants.ts` berisi data statis milik screen, seperti copy section, menu lokal, pilihan mode, atau daftar fitur.

`index.ts` menjadi public export screen agar import tetap bersih:

```ts
export { HomeView } from "./view/HomeView";
```

Hook feature-specific boleh ditambahkan di `src/screens/<feature>/hooks` jika logic client-side mulai kompleks dan hanya dipakai oleh screen tersebut.

### Catatan Dashboard dan Jurnal

Dashboard memakai `src/screens/dashboard/constants.ts` sebagai sumber pilihan mode lokal:

- `mirror` untuk mode reflektif `Cerminkan`; payload API mengirim `mode: "reflective"` dan backend menghasilkan pantulan AI.
- `free_write` untuk mode `Simpan Jejak`; payload API mengirim `mode: "free_write"` dan wajib membawa `dominant_emotion` pilihan pengguna. Detail jurnal mode ini tidak menampilkan panel pantulan AI.
- `release` untuk `Lepaskan`; mode ini masih terkunci dan tidak mengirim payload karena filosofinya tidak menyimpan jurnal.

`src/app/dashboard/page.tsx` hanya membaca `searchParams.mode` dan meneruskan `initialMode` ke `DashboardView`. Mapping mode UI ke payload API tetap berada di `JournalComposer`, bukan di route.

## Aturan `src/components`

`src/components` berisi komponen kecil, reusable, dan tidak tahu konteks bisnis terlalu dalam.

Contoh komponen yang cocok:

- `Button`
- `TextField`
- `Textarea`
- `PopConfirm`
- `LandingHeader`
- `Toaster`

Komponen di folder ini menerima data lewat props. Hindari memanggil service API langsung dari komponen kecil. Jika komponen perlu interaksi client-side, tambahkan `"use client"` hanya di file yang memang butuh state, event handler, effect, browser API, atau custom hook client.

## Aturan `src/services`

`src/services` mengelola komunikasi API, state server di browser, dan type API.

`services/api` adalah fondasi umum:

- `client.ts` membuat Axios client, base URL, default header, token persistence, dan response interceptor.
- `endpoint.ts` menyimpan daftar endpoint dan helper `buildEndpoint`.
- `error.ts` menormalisasi error API.
- `type.ts` menyimpan type umum API.
- `index.ts` menjadi public export untuk API helper.

Setiap feature API punya folder sendiri:

```txt
services/
  journal/
    journal.service.ts
    journal.query.ts
    type.ts
    index.ts
```

Pola service:

```ts
import { API_ENDPOINT, apiClient } from "@/services/api";
import type { CreateJournalRequest, JournalEntry } from "./type";

export async function createJournal(payload: CreateJournalRequest) {
  const response = await apiClient.post<JournalEntry>(
    API_ENDPOINT.journals.list,
    payload,
  );

  return response.data;
}
```

Pola query hook:

```ts
"use client";

import { useMutation } from "@tanstack/react-query";
import type { ApiError } from "@/services/api";
import { createJournal } from "./journal.service";
import type { CreateJournalRequest, JournalEntry } from "./type";

export function useCreateJournalMutation() {
  return useMutation<JournalEntry, ApiError, CreateJournalRequest>({
    mutationFn: createJournal,
  });
}
```

Aturan service:

- File service tidak berisi JSX.
- Request/response type feature berada di `type.ts` dalam folder feature tersebut.
- Service feature memakai `services/api/client.ts`, bukan memanggil `fetch` mentah berulang-ulang.
- Query hook client berada di `*.query.ts` dan diawali `"use client"`.
- Jangan taruh state UI di service.
- Untuk feature jurnal, `type.ts` harus sinkron dengan `services/docs/openapi.json`, termasuk `JournalMode`, daftar `JournalEmotion`, field `mode`, dan field top-level `dominant_emotion`.
- Mode jurnal `reflective` tidak membutuhkan emosi manual, sedangkan `free_write` membutuhkan `dominant_emotion` dari pengguna.

## Query Provider

`src/services/query/QueryProvider.tsx` dipasang di root layout. Provider ini:

- membuat `QueryClient`;
- mengatur default query behavior;
- menampilkan toast sukses, loading, dan error berdasarkan `meta`;
- memasang `Toaster`.

Jika menambah mutation atau query baru, gunakan `meta` untuk pesan toast ketika flow-nya user-facing:

```ts
meta: {
  loadingMessage: "Menyimpan...",
  successMessage: "Berhasil disimpan.",
  errorMessage: "Data belum berhasil dimuat.",
}
```

Set `toast: false` di `meta` jika query atau mutation tidak boleh memunculkan toast.

## API, OAuth, dan Session

Alur API utama:

```txt
screen/module
  -> services/<feature>/*.query.ts
    -> services/<feature>/*.service.ts
      -> services/api/client.ts
        -> /api/v1/* rewrite
          -> NEXT_PUBLIC_API_URL
```

`next.config.ts` me-rewrite `/api/v1/:path*` ke `NEXT_PUBLIC_API_URL`. Axios memakai `NEXT_PUBLIC_API_BASE_PATH` dan default-nya `/api/v1`, sehingga request browser tetap melewati origin web app.

Auth token disimpan oleh `setApiAccessToken` ke:

- `localStorage` dengan key `cermin.accessToken`;
- cookie `auth_token` untuk redirect ringan di Next.js Proxy.

`src/app/api/auth/logout/route.ts` menghapus cookie sesi, termasuk domain cookie ketika `AUTH_COOKIE_DOMAIN` atau `NEXT_PUBLIC_AUTH_COOKIE_DOMAIN` tersedia.

OAuth start route berada di:

- `src/app/auth/google/page.tsx`
- `src/app/auth/apple/page.tsx`

Keduanya memakai `redirect(getOAuthStartUrl(provider))`.

## Next.js Proxy

Next.js 16 memakai istilah Proxy, bukan Middleware. File proxy project ada di `src/proxy.ts`.

Proxy saat ini dipakai untuk redirect ringan:

- pengguna yang sudah punya cookie `auth_token`;
- ketika membuka `/login` atau `/register`;
- akan diarahkan ke `/dashboard`.

Jangan memakai Proxy untuk data fetching berat atau full session validation. Proxy cocok untuk pemeriksaan cepat berbasis request seperti cookie, header, redirect, atau rewrite ringan.

## Server dan Client Component

Default App Router adalah Server Component. Gunakan Server Component untuk route entry, layout, dan UI statis.

Gunakan `"use client"` hanya ketika file membutuhkan:

- `useState`, `useEffect`, atau hook React client lainnya.
- event handler seperti `onClick` dan `onChange`.
- browser API seperti `window`, `localStorage`, atau `navigator`.
- TanStack Query hook.
- custom hook yang bergantung pada client behavior.

Jika hanya satu module yang interaktif, jadikan module itu Client Component. Jangan menjadikan seluruh view client component kecuali memang seluruh view membutuhkan state atau browser API.

## Utility

`src/lib/utils.ts` berisi utility umum. Saat ini pola utama adalah helper class name seperti `cn`.

Jika utility hanya relevan untuk satu feature, simpan dekat feature tersebut lebih dulu. Pindahkan ke `src/lib` hanya ketika sudah dipakai lintas feature.

## Naming Convention

- View: `HomeView.tsx`, `LoginView.tsx`, `DashboardView.tsx`.
- Module: `HeroSection.tsx`, `JournalComposer.tsx`, `SessionGate.tsx`.
- Component: `Button.tsx`, `TextField.tsx`, `LandingHeader.tsx`.
- Service: `journal.service.ts`, `auth.service.ts`.
- Query hook: `journal.query.ts`, `auth.query.ts`, `session.query.ts`.
- API type per feature: `type.ts`.
- Barrel export: `index.ts`.

## Alur Data

```txt
src/app route
  -> screens/<feature>/view
    -> screens/<feature>/modules
      -> components
    -> services/<feature>/*.query
      -> services/<feature>/*.service
        -> services/api/client
    -> lib/utils
```

Dengan alur ini, route tetap tipis, view mudah dibaca, module bisa dipisah per bagian halaman, dan API logic tidak tercampur dengan JSX.

## Checklist Saat Menambah Feature Baru

- Buat route tipis di `src/app/.../page.tsx`.
- Buat `src/screens/<feature>/view/<Feature>View.tsx`.
- Buat module di `src/screens/<feature>/modules` jika view mulai panjang.
- Buat `src/screens/<feature>/constants.ts` jika ada data statis lokal.
- Buat `src/services/<feature>/<feature>.service.ts` jika feature memanggil API.
- Buat `src/services/<feature>/<feature>.query.ts` jika API dipakai lewat TanStack Query.
- Buat `src/services/<feature>/type.ts` untuk request/response type API.
- Export public API feature dari `src/services/<feature>/index.ts`.
- Import screen dari route, bukan menulis UI panjang langsung di `src/app`.

## Catatan Dokumentasi Next.js

Project ini memakai Next.js 16. Sebelum mengubah routing, proxy, caching, route handler, atau file convention Next.js, baca dokumentasi lokal di `node_modules/next/dist/docs/`. Dokumentasi yang relevan untuk arsitektur ini:

- `01-app/01-getting-started/02-project-structure.md`
- `01-app/01-getting-started/03-layouts-and-pages.md`
- `01-app/01-getting-started/05-server-and-client-components.md`
- `01-app/01-getting-started/16-proxy.md`
