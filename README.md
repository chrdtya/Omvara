# Novaterra Labs — Company Profile

Website company profile (frontend only, data dummy) dengan **Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, lucide-react**.

## Menjalankan

Butuh Node.js 18.18+ (disarankan 20+).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # mode produksi
```

## Struktur

```
src/
├─ app/            # halaman (App Router), sitemap.ts, robots.ts
├─ components/
│  ├─ ui/          # Button, Container, Reveal, SectionHeading, PageHeader, Icon
│  ├─ layout/      # Navbar, Footer, ThemeToggle, WhatsAppFloat, Providers
│  ├─ home/ about/ portfolio/ blog/ contact/ shared/
├─ config/site.ts  # ← branding & kontak
├─ data/*.ts       # data dummy (JANGAN di-import dari komponen)
├─ services/*.ts   # satu-satunya pintu akses data (async)
├─ types/          # tipe data
└─ lib/            # utils & schema zod
```

## Ganti branding untuk klien lain

1. **`src/config/site.ts`** — nama, tagline, deskripsi, URL, email, telepon, WhatsApp, alamat, embed peta, sosmed, menu, kata di hero.
2. **Warna** — `tailwind.config.ts` → `colors` (`navy`, `brand`, `lemon`, `paper`, `ink`). Gradient hero ada di `.mesh` pada `src/app/globals.css`.
3. **Font** — ganti paket `@fontsource-variable/*` di `package.json`, import di `src/app/layout.tsx`, dan `fontFamily` di `tailwind.config.ts`.
4. **Logo** — `src/components/layout/Logo.tsx`.
5. **Konten** — edit file di `src/data/`.

## Menyambung ke backend

Komponen hanya memanggil fungsi di `src/services/` (mis. `getServices()`, `getPortfolioBySlug()`, `submitContact()`). Saat API siap, ganti isi fungsi tersebut dengan `fetch()` — tipe kembalian tetap sama, jadi komponen tidak perlu diubah. Base URL bisa diatur lewat env `NEXT_PUBLIC_API_URL` (lihat `src/services/_client.ts`).

Contoh:

```ts
export async function getServices(): Promise<Service[]> {
  const res = await fetch(`${API_BASE_URL}/services`, { next: { revalidate: 60 } });
  return res.json();
}
```

## Catatan

- Gambar placeholder dari Unsplash (`images.unsplash.com` sudah diizinkan di `next.config.ts`).
- Animasi otomatis dimatikan bila pengguna mengaktifkan *reduce motion* di OS.
- Form kontak saat ini hanya `console.log` + toast sukses.
