# Panduan Pengeditan Aset Undangan Pernikahan (Luxury / Prestige)

Halo! Terima kasih telah memilih template Undangan Pernikahan Eksklusif ini. Kami telah menyusun struktur aset agar Anda dapat mengubah musik latar dan seluruh foto undangan dengan sangat mudah.

## Cara 1: Mengganti File Langsung di Folder Aset
Anda hanya perlu menaruh file audio/gambar milik Anda ke dalam folder ini dengan menggunakan **nama file dan format yang sama persis** untuk menimpa file aslinya:

1. **Musik Latar Belakang (Soundtrack)**
   - Taruh lagu romantis pilihan Anda ke folder: `/public/assets/music/`
   - Beri nama file: `wedding-song.mp3`

2. **Foto Profil Pengantin**
   - Foto Pengantin Pria: taruh di `/public/assets/images/mempelai-pria.jpg`
   - Foto Pengantin Wanita: taruh di `/public/assets/images/mempelai-wanita.jpg`

3. **Foto-Foto Galeri (Bento Grid)**
   - Foto 1 (Utama Kiri): `/public/assets/images/gallery-1.jpg`
   - Foto 2 (Kanan Atas-1): `/public/assets/images/gallery-2.jpg`
   - Foto 3 (Kanan Atas-2): `/public/assets/images/gallery-3.jpg`
   - Foto 4 (Kiri Bawah): `/public/assets/images/gallery-4.jpg`
   - Foto 5 (Kanan Bawah-1): `/public/assets/images/gallery-5.jpg`
   - Foto 6 (Kanan Bawah-2): `/public/assets/images/gallery-6.jpg`

---

## Cara 2: Mengedit URL / Link di File Konfigurasi
Jika Anda ingin menyematkan foto dari hosting eksternal (seperti Google Drive, Cloudinary, Imgbb, dll) atau lagu dari siber internet:

1. Buka file konfigurasi utama di: `/src/assetsConfig.ts`
2. Cari properti `localUrl` dan `fallbackUrl`
3. Cukup ubah isinya menjadi URL tujuan Anda. Contoh:
   ```typescript
   mempelai: {
     pria: {
       localUrl: "https://your-domain.com/photo-groom.jpg",
       // ...
     }
   }
   ```

Penyuntingan dijamin selesai kurang dari 5 menit! Selamat merayakan hari kebahagiaan Anda.
