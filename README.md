# ⚜️ Premium Wedding Invitation Template - Luxury & Prestige Edition

Selamat datang di template **Undangan Pernikahan Digital Eksklusif (Edisi Luxury / Prestige)**. Template ini dirancang menggunakan **React, TypeScript, Tailwind CSS, dan Motion** untuk menghadirkan visualisasi yang anggun, responsif, dan kaya akan detail tradisional bercita rasa modern kelas tinggi.

Dokumen ini adalah panduan lengkap bagi Anda (atau pembeli template) untuk melakukan kustomisasi penuh—mulai dari musik, foto, cerita cinta, tanggal pernikahan, nomor rekening, peta lokasi, hingga cara mempublikasikannya secara gratis ke internet dalam hitungan menit.

---

## 📂 Struktur Utama Proyek

Berikut adalah berkas-berkas penting yang perlu Anda ketahui untuk melakukan kustomisasi:

- `/src/assetsConfig.ts` — **Pusat Pengaturan Aset Utama** (Musik latar, foto profil, dan galeri bento).
- `/src/components/` — Folder komponen visual utama:
  - `CoverEnvelope.tsx` — Tampilan amplop depan penerima undangan (disertai monogram nama inisial).
  - `HeroSection.tsx` — Bagian pembuka selamat datang setelah amplop dibuka.
  - `CountdownSection.tsx` — Widget jam hitung mundur otomatis menuju hari pernikahan.
  - `ProfileSection.tsx` — Informasi detail kedua mempelai beserta nama orang tua & sosial media.
  - `DetailsSection.tsx` — Detail waktu, tanggal, alamat, tombol pengingat Google Calendar, dan peta Google Maps untuk Akad & Resepsi.
  - `TimelineSection.tsx` — Linimasa kisah cinta romantis kedua mempelai.
  - `GallerySection.tsx` — Galeri bento grid interaktif dengan fitur Zoom Lightbox.
  - `RsvpSection.tsx` — Form Konfirmasi kehadiran (RSVP) & Buku Tamu (Guest Book) interaktif yang **langsung diperbarui secara Live**.
  - `GiftSection.tsx` — Informasi kado digital, nomor rekening bank transfer, dan alamat kirim bingkisan fisik.
  - `ClosingSection.tsx` — Penutup doa restu hangat, tanda tangan keluarga besar, monogram akhir, dan hak cipta footer.

---

## 🛠️ Panduan Kustomisasi Lengkap

### 1. 🎵 Musik & 📸 Galeri Foto (Sangat Mudah!)
Kami menyediakan berkas khusus `/src/assetsConfig.ts` agar Anda tidak perlu mencari-cari file kode program. Anda bisa mengubah foto dan musik melalui **2 cara**:

#### Cara A: Ganti File Langsung (Tanpa Ubah Kode)
Cukup timpa file bawaan di dalam folder `/public/assets/` dengan file Anda yang memiliki **nama dan format yang sama persis**:
- **Lagu Latar**: Ganti berkas `/public/assets/music/wedding-song.mp3` dengan lagu pilihan Anda.
- **Foto Pria**: Ganti `/public/assets/images/mempelai-pria.jpg`.
- **Foto Wanita**: Ganti `/public/assets/images/mempelai-wanita.jpg`.
- **Galeri Foto (Bento Grid)**: Ganti file `/public/assets/images/gallery-1.jpg` hingga `gallery-6.jpg`.

#### Cara B: Ganti dengan URL Internet (Cloud / Google Drive / Image Hosting)
Buka file `/src/assetsConfig.ts` dan ganti nilai variabel `fallbackUrl` atau `localUrl` dengan link internet langsung Anda:
```typescript
export const ASSETS_CONFIG = {
  music: {
    localUrl: "/assets/music/wedding-song.mp3",
    fallbackUrl: "https://url-hosting-lagu-anda.mp3", // Ganti link ini
    volume: 0.45,
  },
  mempelai: {
    pria: {
      localUrl: "/assets/images/mempelai-pria.jpg",
      fallbackUrl: "https://url-foto-pria-anda.jpg", // Ganti link ini
      instagram: "@username_pria",
      instagramUrl: "https://instagram.com/username_pria",
    },
    // ... dst
  }
};
```

---

### 2. 📝 Informasi Mempelai & Sosial Media
Buka berkas `/src/components/ProfileSection.tsx`. Di dalam file ini, Anda bisa mengedit nama lengkap, nama panggilan, serta nama orang tua kedua mempelai:
- **Mempelai Pria**: Cari baris teks nama "Raden Hardjowibowo" dan ubah sesuai nama Anda. Serta sesuaikan nama ayah & ibu di bawahnya.
- **Mempelai Wanita**: Cari baris teks nama "Ayu Kartika Syahputra" dan sesuaikan.
- **Username Instagram**: Untuk mengganti nama dan tautan Instagram, Anda cukup mengubahnya langsung melalui file `/src/assetsConfig.ts` pada bagian properti `instagram` dan `instagramUrl`.

---

### 3. 📅 Tanggal Pernikahan & ⏱️ Countdown (Hitung Mundur)
Agar hitung mundur berjalan akurat menuju hari bahagia Anda, ubahlah target waktu pernikahan pada file-file berikut:

#### A. Waktu Hitung Mundur (Countdown)
Buka `/src/components/CountdownSection.tsx` dan cari baris kode penentuan target tanggal:
```typescript
// Ganti format ISO di bawah ini dengan tanggal pernikahan Anda
// Format: YYYY-MM-DDTHH:mm:ss+Timezone (Contoh: +07:00 untuk WIB)
const targetDate = new Date("2026-12-12T09:00:00+07:00").getTime();
```

#### B. Pengingat Kalender (Add To Google Calendar)
Buka `/src/components/DetailsSection.tsx` untuk mengubah link otomatis penambahan jadwal kalender bagi para tamu:
```typescript
if (type === "akad") {
  title = "Akad Nikah NamaPria & NamaWanita";
  // Gunakan format waktu UTC: YYYYMMDDTHHMMSSZ/YYYYMMDDTHHMMSSZ
  dates = "20261212T020000Z/20261212T040000Z"; 
  details = "Kami mengundang Anda menghadiri Akad Nikah suci kami.";
  location = "Masjid Raya Kebahagiaan";
}
```

---

### 4. 🕌 Detail Acara (Akad, Resepsi, Alamat & Peta Google Maps)
Buka berkas `/src/components/DetailsSection.tsx`. Anda dapat menyesuaikan nama tempat, jalan, hari, tanggal, dan link navigasi Google Maps:
- **Ubah Teks Alamat**: Cari elemen paragraf alamat dan gantilah dengan alamat lokasi gedung pernikahan Anda.
- **Link Tombol Peta**: Ganti URL pada bagian `href="https://maps.google.com/?q=..."` dengan tautan lokasi Google Maps gedung Anda agar ketika tamu menekan tombol "LIHAT LOKASI", navigasi GPS langsung terbuka secara otomatis di handphone mereka.

---

### 5. 🗺️ Monogram Nama Inisial (Logo Branding)
Pernikahan mewah identik dengan monogram inisial khusus. Anda bisa mengubahnya dengan mudah:
- **Amplop Depan**: Buka `/src/components/CoverEnvelope.tsx`. Cari teks `Raden & Ayu` dan ubah menjadi inisial atau nama panggilan Anda berdua.
- **Bagian Penutup**: Buka `/src/components/ClosingSection.tsx`. Cari teks inisial `<span className="font-script italic text-2xl text-gold font-bold">R & A</span>` (Baris 60) dan tanggal di bawahnya untuk diselaraskan.

---

### 6. 💬 Kisah Perjalanan Cinta (Love Timeline)
Buka `/src/components/TimelineSection.tsx`. Kami telah memisahkannya ke dalam array objek yang bersih. Anda tinggal mengedit isi teksnya:
```typescript
const TIMELINE_NODES: TimelineNode[] = [
  {
    id: 1,
    title: "Pertama Bertemu",
    date: "Agustus 2020",
    desc: "Tulis cerita manis pertemuan pertama Anda di sini...",
    icon: <Landmark className="w-4 h-4 text-gold" />,
  },
  // Tambah atau kurangi node sesuai perjalanan kisah cinta Anda!
];
```

---

### 7. 💳 Nomor Rekening Transfer & Alamat Pengiriman Kado
Buka berkas `/src/components/GiftSection.tsx`. Sesuaikan detail rekening bank Anda agar para tamu dapat memberikan tanda kasih dengan nyaman:
- Ganti nama bank pada bagian `bankName`.
- Masukkan nomor rekening Anda pada bagian `accountNumber` (Tamu bisa menyalin nomor rekening ini hanya dengan sekali klik saja!).
- Ganti nama pemilik rekening pada bagian `accountHolder`.
- Untuk **Alamat Pengiriman Kado Fisik**, cari teks alamat rumah pada baris di sekitar bagian `Kirim Kado / Bingkisan Fisik` dan sesuaikan nama penerimanya.

---

### 8. ✍️ Ucapan Penutup & Hak Cipta Footer
Buka berkas `/src/components/ClosingSection.tsx`. Anda bisa menyesuaikan:
- Kalimat doa penutup pernikahan.
- Nama penandatangan pengundang (misal: "Keluarga Besar Raden & Ayu").
- Teks hak cipta footer paling bawah.

---

## ⚡ Fitur RSVP & Guest Book Interaktif (100% LIVE!)

Template ini dilengkapi dengan sistem **Buku Tamu & RSVP Live otomatis**. 

### Bagaimana Fitur Live Ini Bekerja?
1. Ketika tamu mengisi nama, status kehadiran, jumlah rombongan, dan doa restu, lalu menekan tombol **"Kirim Ucapan & Doa"**, sistem akan meluncurkan animasi kembang api (*confetti*) yang spektakuler.
2. Data tersebut **seketika langsung masuk** dan dirender secara real-time pada daftar ucapan di sebelah kanan tanpa perlu memuat ulang halaman (*zero reload*).
3. Data secara bawaan disimpan menggunakan teknologi modern **Reactive Local State & Browser LocalStorage**. Hal ini sangat menguntungkan karena:
   - **Tanpa Biaya Server**: Anda tidak perlu membayar tagihan database bulanan (seperti Firebase/SQL).
   - **Keamanan Privasi**: Pesan tamu tersimpan dengan aman langsung di browser mereka.
   - **Super Cepat**: Waktu respon instan di bawah 1 milidetik.

#### Ingin Menggunakan Cloud Database Tambahan (Firebase Firestore)?
Jika Anda ingin agar ucapan dari seluruh tamu di penjuru dunia digabungkan dalam satu database pusat secara online, Anda cukup menghubungkan fungsi `handleSubmit` di `RsvpSection.tsx` ke layanan Firebase Firestore gratis Anda. Kami sudah menyusun kodenya agar sangat mudah dimigrasikan ke API database eksternal pilihan Anda kapan saja!

---

## 🚀 Panduan Deploy Gratis ke Internet (Kurang dari 5 Menit)

Setelah selesai melakukan pengeditan di laptop Anda, ikuti salah satu cara termudah berikut untuk meluncurkan undangan Anda secara online tanpa biaya sepeser pun:

### Opsi 1: Menggunakan Vercel (Paling Direkomendasikan ⭐)
1. Buat akun gratis di [Vercel](https://vercel.com).
2. Hubungkan akun GitHub Anda ke Vercel.
3. Klik **"Add New"** -> **"Project"** di dashboard Vercel Anda.
4. Pilih repositori undangan ini, lalu klik **"Deploy"**.
5. Selesai! Undangan Anda sudah aktif secara online dengan alamat domain gratis ramah pengguna (contoh: `undangan-kita.vercel.app`).

### Opsi 2: Menggunakan Netlify
1. Masuk ke [Netlify](https://www.netlify.com).
2. Seret (*Drag & Drop*) folder hasil kompilasi build `/dist` Anda langsung ke halaman dashboard Netlify.
3. Undangan Anda akan langsung online seketika!

### Opsi 3: Menggunakan GitHub Pages
1. Buat repositori baru di GitHub dan unggah file proyek ini.
2. Buka menu **Settings** -> **Pages** di repositori Anda.
3. Pada opsi "Build and deployment", pilih branch `main` dan folder `/docs` atau gunakan GitHub Actions bawaan untuk otomatisasi build Vite.
4. Simpan, dan undangan Anda siap dibagikan!

---

Selamat berkreasi dan semoga pernikahan Anda menjadi momen terindah penuh berkah serta kebahagiaan abadi! 🌸💍✨

JIKA ADA YANG INGIN DI TANYAKAN BISA LANGSUNG WA ADMIN: 0882022220086
