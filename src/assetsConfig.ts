/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * WEDDING ASSETS CONFIGURATION
 * 
 * Pengaturan aset utama undangan pernikahan digital.
 * Pembeli dapat dengan mudah mengganti link foto dan lagu latar belakang di sini,
 * atau dengan cara mengganti file terkait di folder `/public/assets/` dengan nama yang sama.
 */

export const ASSETS_CONFIG = {
  // Musik Latar Belakang (Background Music Audio)
  music: {
    // Jalur lokal di folder public/assets/music/ (prioritas utama)
    localUrl: "/assets/music/wedding-song.mp3",
    // Link fallback internet jika file lokal belum diunggah
    fallbackUrl: "https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3",
    volume: 0.45,
  },

  // Foto Profil Kedua Mempelai (Couple Profiles Photos)
  mempelai: {
    pria: {
      localUrl: "/assets/images/mempelai-pria.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=600",
      instagram: "@raden_hardjo",
      instagramUrl: "https://instagram.com",
    },
    wanita: {
      localUrl: "/assets/images/mempelai-wanita.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=600",
      instagram: "@ayu_kartika",
      instagramUrl: "https://instagram.com",
    },
  },

  // Galeri Foto Momen Bahagia Bento Grid (Bento Grid Gallery Images)
  gallery: [
    {
      id: 0,
      localUrl: "/assets/images/gallery-1.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=700",
      caption: "Langkah Pertama Menuju Keabadian",
      gridClass: "col-span-2 row-span-2 h-[320px] md:h-[480px]",
    },
    {
      id: 1,
      localUrl: "/assets/images/gallery-2.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600",
      caption: "Komitmen yang Terpatri Indah",
      gridClass: "col-span-1 row-span-1 h-[150px] md:h-[230px]",
    },
    {
      id: 2,
      localUrl: "/assets/images/gallery-3.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600",
      caption: "Genggaman Hangat Penuh Janji",
      gridClass: "col-span-1 row-span-1 h-[150px] md:h-[230px]",
    },
    {
      id: 3,
      localUrl: "/assets/images/gallery-4.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=700",
      caption: "Keharmonisan dalam Tradisi Klasik",
      gridClass: "col-span-1 row-span-2 h-[320px] md:h-[480px]",
    },
    {
      id: 4,
      localUrl: "/assets/images/gallery-5.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=700",
      caption: "Senyuman Hangat di Bawah Langit Sore",
      gridClass: "col-span-2 row-span-1 h-[150px] md:h-[230px]",
    },
    {
      id: 5,
      localUrl: "/assets/images/gallery-6.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600",
      caption: "Tatapan Penuh Harapan dan Masa Depan",
      gridClass: "col-span-1 row-span-1 h-[150px] md:h-[230px]",
    },
  ],
};
