# Berkah Jaya Broiler

Beranda dan katalog produk (`/products`) untuk bjbroiler.com. Proyek menggunakan Next.js App Router, TypeScript, Tailwind CSS dan Lucide. Font disajikan dari paket lokal Fontsource.

## Menjalankan proyek

Gunakan Node.js 24 dan npm. Jalankan `npm ci`, lalu `npm run dev`. Buka http://localhost:3000.

## Verifikasi

1. Jalankan `npm run lint` dan `npm run build`. Build menggunakan Webpack agar pemrosesan CSS tidak membutuhkan port sementara Turbopack.
2. Jalankan `npm start -- --hostname 127.0.0.1 --port 3001`.
3. Di terminal lain, jalankan `node check.mjs` dan `node check-products.mjs` dengan Google Chrome terpasang. Tes memeriksa tujuh lebar layar, navigasi dan tautan WhatsApp tanpa mengirim pesan. Tangkapan layar tersimpan di /private/tmp pada macOS.

## Sebelum publikasi

- Sesuaikan data perusahaan, produk dan tujuan WhatsApp di `config.ts`.
- Foto dalam `public/images` adalah ilustrasi AI. Prioritaskan penggantian `tentang.webp` dengan dokumentasi operasional yang disetujui. Gunakan nama file yang sama untuk mengganti gambar. Periksa ulang teks alternatif dan pemotongan foto.
- Setelah desain disetujui, hubungkan repositori GitHub ke Vercel dengan preset Next.js dan perintah build `npm run build`. Tidak diperlukan variabel lingkungan. Konfigurasikan domain bjbroiler.com di Vercel.
