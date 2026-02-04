# PT Gaspoll Management Center — Website (Next.js)

Situs ini adalah basis dari template portofolio Next.js yang sudah disesuaikan menjadi situs profil perusahaan untuk PT Gaspoll Management Center (manajemen aset kuliner / F&B Management) — menampilkan ringkasan perusahaan, brand yang dikelola, operasional, rekrutmen, dan kontak.

Ringkasan
- Framework: Next.js 16 (React 19, TypeScript)
- Styling: Tailwind CSS
- Tooling: pnpm, TypeScript

Direktori penting
- `src/data/content.ts` — konfigurasi konten utama: nama perusahaan, `companyProfile` (identity, address, brands, shifts, recruitment, vendors, locations), footer social links (termasuk WhatsApp/email). Ubah data perusahaan di sini.
- `src/data/metadata.ts` — metadata situs (title, description, og image, siteUrl).
- `src/components/content/HomeContent.tsx` — komponen yang merender halaman beranda, termasuk bagian Profil Perusahaan.
- `src/components/Footer.tsx` — footer dan tombol sosial.
- `src/data/blog/`, `src/data/projects/`, `src/data/work/` — konten MDX untuk blog, proyek dan riwayat kerja.

Persyaratan
- Node.js 18+ direkomendasikan
- pnpm (direkomendasikan) — instalasi: `npm i -g pnpm`

Cara menjalankan (development)

1. Pasang dependensi

```bash
pnpm install
```

2. Jalankan server development

```bash
pnpm run dev
```

3. Pengecekan tipe (TypeScript)

```bash
pnpm run types:check
```

Build & deploy

```bash
pnpm run build
pnpm run start
```

Catatan: untuk deploy ke platform seperti Vercel, cukup hubungkan repo ke Vercel dan atur single command build (`pnpm run build`) serta environment default. Pastikan `siteUrl` di `src/data/metadata.ts` diisi dengan URL produksi untuk canonical/OG yang benar.

Kustomisasi konten perusahaan

- Ubah konten utama perusahaan pada `src/data/content.ts`. Beberapa field penting:
  - `homeIntroConfig.name` / `shortName` — nama perusahaan.
  - `homeIntroConfig.introParagraphs` — paragraf pembuka pada beranda.
  - `homeIntroConfig.companyProfile` — objek lengkap yang berisi identity, address, functions, vision, brands, operations (shifts), recruitment (positions, contact), vendors, dan locations.
  - `footerConfig.socialLinks` — tambahkan/ubah `email`, `whatsapp` (gunakan URL `https://wa.me/<number-with-country-code>`).

Contoh perubahan cepat (alamat / kontak):

```ts
// src/data/content.ts
homeIntroConfig.companyProfile.address = 'Jl. Perumnas, Mundusaren, Caturtunggal, Depok, Sleman, DIY'
homeIntroConfig.companyProfile.recruitment.contact.whatsapp = 'https://wa.me/6281703055758'
homeIntroConfig.footerConfig.socialLinks.email = 'gaspollmanagementcenter@gmail.com'
```

Tata letak & tampilan
- Komponen `HomeContent.tsx` sudah diupdate untuk menampilkan kartu profil perusahaan dengan layout responsif (grid) dan kartu kontak sticky di kanan pada layar lebar.
- Styling memakai utilitas Tailwind, jadi ubahan style bisa dilakukan lewat className di komponen.

Menambahkan logo / gambar
- Letakkan gambar/logo di `public/` (mis. `public/logo.png`) lalu import atau gunakan path `/logo.png` pada komponen layout (`src/app/layout.tsx` atau komponen Header).

Menjaga history Git / memindahkan repo
- Jika Anda memindahkan repo ke folder baru dan ingin memulai ulang git tanpa riwayat: gunakan `rsync --exclude='.git'` atau `tar` untuk menyalin file, kemudian `git init` di folder baru.
- Jika Anda ingin mempertahankan riwayat, cukup push ke remote (GitHub/GitLab) lalu clone di lokasi baru.

Debugging cepat
- Jika muncul error runtime seperti `Invalid URL` terkait metadata, periksa `siteUrl` di `src/data/metadata.ts`. Pastikan bukan string kosong saat kode memanggil `new URL(siteMetadata.siteUrl)`.

Kontribusi
- Jika Anda ingin menambah fitur atau memperbaiki tampilan, buat branch baru dan ajukan PR. Ikuti gaya kode (TypeScript + Tailwind). Ada script yang disarankan:
  - `pnpm run format` — format dengan Prettier
  - `pnpm run lint` — jalankan ESLint

Lisensi
- Tersedia file `LICENSE` di repo. Sesuaikan sesuai kebutuhan perusahaan.

Pertanyaan umum
- Dimana ubah teks "Hi, I'm" di beranda? => `src/components/content/HomeContent.tsx` (sudah diganti menjadi sambutan perusahaan).
- Di mana menambah lowongan baru? => Tambahkan pada `homeIntroConfig.companyProfile.recruitment.positions` di `src/data/content.ts`.

Butuh bantuan lanjutan?
- Saya bisa bantu: memperbarui halaman lowongan kerja terpisah, menambah halaman karier, menambahkan form kontak, atau mempersiapkan deployment (Vercel). Cukup beri tahu prioritas Anda.
