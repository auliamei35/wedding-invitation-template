import { motion } from "motion/react";
import { Calendar, Clock, MapPin, Map, Bell } from "lucide-react";

export default function DetailsSection() {
  const handleAddToCalendar = (type: "akad" | "resepsi") => {
    // Generate Google Calendar Link
    const base = "https://calendar.google.com/calendar/render?action=TEMPLATE";
    let title = "";
    let dates = "";
    let details = "";
    let location = "";

    if (type === "akad") {
      title = "Akad Nikah Raden & Ayu";
      // Sabtu, 12 Desember 2026 09:00 - 11:00 WIB (UTC+7, so UTC is 02:00 - 04:00)
      dates = "20261212T020000Z/20261212T040000Z";
      details = "Kami mengundang Anda menghadiri Akad Nikah suci kami.";
      location = "Masjid Raya Kasultanan Yogyakarta";
    } else {
      title = "Resepsi Pernikahan Raden & Ayu";
      // Sabtu, 12 Desember 2026 13:00 - 17:00 WIB (UTC+7, so UTC is 06:00 - 10:00)
      dates = "20261212T060000Z/20261212T100000Z";
      details = "Bergabunglah bersenang-senang merayakan ikatan pernikahan kami.";
      location = "Pendopo Agung Kraton Hardjowibowo, Yogyakarta";
    }

    const url = `${base}&text=${encodeURIComponent(title)}&dates=${dates}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="details" className="py-20 md:py-28 bg-bg relative overflow-hidden">
      {/* Background Batik Motif Layer with custom low opacity */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.04] mix-blend-multiply"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xs text-muted uppercase tracking-[0.3em]"
          >
            RANGKAIAN ACARA
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl text-maroon mt-2 font-medium"
          >
            Akad & <span className="italic">Resepsi</span>
          </motion.h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        {/* Ornate Ticket-Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          {/* Card 1: Akad Nikah */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-surface/95 border border-stroke rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-lg flex flex-col justify-between group"
          >
            {/* Gold Corner Ornaments (Top-Left and Bottom-Right) */}
            <div className="absolute top-0 left-0 w-16 h-16 text-gold/35 pointer-events-none">
              <svg viewBox="0 0 50 50" className="w-full h-full rotate-0">
                <path d="M 0,0 L 50,0 Q 25,25 0,50 Z" fill="currentColor" opacity="0.4" />
                <path d="M 3,3 L 3,40 M 3,3 L 40,3" stroke="currentColor" strokeWidth="0.75" fill="none" />
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 w-16 h-16 text-gold/35 pointer-events-none">
              <svg viewBox="0 0 50 50" className="w-full h-full rotate-180">
                <path d="M 0,0 L 50,0 Q 25,25 0,50 Z" fill="currentColor" opacity="0.4" />
                <path d="M 3,3 L 3,40 M 3,3 L 40,3" stroke="currentColor" strokeWidth="0.75" fill="none" />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Card Label Header */}
              <div className="flex items-center justify-between mb-8 border-b border-stroke pb-4 h-12">
                <h4 className="font-display italic text-xl font-bold text-maroon">
                  Akad Nikah
                </h4>
                <div className="bg-maroon/10 text-maroon text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-maroon/20">
                  SUCI
                </div>
              </div>

              {/* Event Meta list */}
              <div className="space-y-6 text-sm text-text-primary font-body">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <Calendar className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Hari & Tanggal</p>
                    <p className="font-semibold text-base mt-0.5">Sabtu, 12 Desember 2026</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <Clock className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Waktu Pelaksanaan</p>
                    <p className="font-semibold text-base mt-0.5">09:00 - 11:00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Lokasi Acara</p>
                    <p className="font-semibold text-base mt-0.5">Masjid Raya Kasultanan</p>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Jalan Kasultanan Barat No. 1, Kraton, Yogyakarta
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="mt-10 pt-6 border-t border-stroke flex flex-col sm:flex-row gap-4 relative z-10">
              <a
                href="https://maps.google.com/?q=Masjid+Gede+Kauman+Yogyakarta"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-gold text-maroon hover:bg-maroon hover:text-white hover:border-maroon text-xs font-semibold tracking-wider transition-all duration-300 shadow-sm"
              >
                <Map className="w-3.5 h-3.5 text-gold" />
                <span>LIHAT LOKASI</span>
              </a>
              <button
                onClick={() => handleAddToCalendar("akad")}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-maroon text-bg hover:scale-[1.02] active:scale-[0.98] text-xs font-semibold tracking-wider transition-all duration-300 shadow-md border border-gold/40 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5 text-gold" />
                <span>PENGINGAT</span>
              </button>
            </div>
          </motion.div>

          {/* Card 2: Resepsi Pernikahan */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-surface/95 border border-stroke rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-lg flex flex-col justify-between group"
          >
            {/* Gold Corner Ornaments (Top-Left and Bottom-Right) */}
            <div className="absolute top-0 left-0 w-16 h-16 text-gold/35 pointer-events-none">
              <svg viewBox="0 0 50 50" className="w-full h-full rotate-0">
                <path d="M 0,0 L 50,0 Q 25,25 0,50 Z" fill="currentColor" opacity="0.4" />
                <path d="M 3,3 L 3,40 M 3,3 L 40,3" stroke="currentColor" strokeWidth="0.75" fill="none" />
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 w-16 h-16 text-gold/35 pointer-events-none">
              <svg viewBox="0 0 50 50" className="w-full h-full rotate-180">
                <path d="M 0,0 L 50,0 Q 25,25 0,50 Z" fill="currentColor" opacity="0.4" />
                <path d="M 3,3 L 3,40 M 3,3 L 40,3" stroke="currentColor" strokeWidth="0.75" fill="none" />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Card Label Header */}
              <div className="flex items-center justify-between mb-8 border-b border-stroke pb-4 h-12">
                <h4 className="font-display italic text-xl font-bold text-maroon">
                  Resepsi Pernikahan
                </h4>
                <div className="bg-maroon/10 text-maroon text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-maroon/20">
                  PERAYAAN
                </div>
              </div>

              {/* Event Meta list */}
              <div className="space-y-6 text-sm text-text-primary font-body">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <Calendar className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Hari & Tanggal</p>
                    <p className="font-semibold text-base mt-0.5">Sabtu, 12 Desember 2026</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <Clock className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Waktu Pelaksanaan</p>
                    <p className="font-semibold text-base mt-0.5">13:00 - 17:00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-bg text-maroon border border-stroke mt-0.5">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wider">Lokasi Acara</p>
                    <p className="font-semibold text-base mt-0.5">Pendopo Agung Hardjowibowo</p>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Kawasan Kraton Baru Kasultanan, Yogyakarta
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="mt-10 pt-6 border-t border-stroke flex flex-col sm:flex-row gap-4 relative z-10">
              <a
                href="https://maps.google.com/?q=Kraton+Yogyakarta"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-gold text-maroon hover:bg-maroon hover:text-white hover:border-maroon text-xs font-semibold tracking-wider transition-all duration-300 shadow-sm"
              >
                <Map className="w-3.5 h-3.5 text-gold" />
                <span>LIHAT LOKASI</span>
              </a>
              <button
                onClick={() => handleAddToCalendar("resepsi")}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-maroon text-bg hover:scale-[1.02] active:scale-[0.98] text-xs font-semibold tracking-wider transition-all duration-300 shadow-md border border-gold/40 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5 text-gold" />
                <span>PENGINGAT</span>
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
