import { motion } from "motion/react";
import { Instagram, Heart } from "lucide-react";
import { ASSETS_CONFIG } from "../assetsConfig";

export default function ProfileSection() {
  return (
    <section id="profile" className="py-20 md:py-28 bg-surface relative overflow-hidden">
      {/* Horizontally Repeating Batik Border Strip on Top */}
      <div className="absolute top-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Entrance Introduction Title */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xs text-muted uppercase tracking-[0.3em]"
          >
            ASSALAMU'ALAIKUM WR. WB.
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display italic text-3xl md:text-4xl text-maroon mt-2"
          >
            Mempelai *Pernikahan*
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xs md:text-sm text-muted max-w-lg mx-auto mt-4 leading-relaxed font-body"
          >
            Dengan memohon rahmat dan rida Allah SWT, kami dengan hormat mengundang Anda untuk menyaksikan persatuan suci kedua mempelai kami.
          </motion.p>
        </div>

        {/* Profiles Layout (Two columns stacking, separated by desktop vertical rule) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-4 relative">
          
          {/* Middle Decorative Divider for Desktop */}
          <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 flex-col items-center justify-center pointer-events-none z-10">
            <div className="w-[1.5px] h-full bg-gold/30"></div>
            <div className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-maroon border border-gold flex items-center justify-center shadow-lg">
              <Heart className="w-4 h-4 text-gold fill-gold" />
            </div>
          </div>

          {/* Groom Profile Column (Raden) */}
          <div className="flex flex-col items-center text-center md:pr-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-48 h-48 md:w-56 md:h-56 mb-6 group cursor-pointer"
            >
              {/* Outer double gold rings */}
              <div className="absolute inset-0 rounded-full border border-gold rotate-45 group-hover:rotate-90 transition-transform duration-700"></div>
              <div className="absolute inset-2 rounded-full border border-gold/40 -rotate-12 group-hover:rotate-12 transition-transform duration-700"></div>
              
              {/* Image Circle with Sepia Filter */}
              <div className="absolute inset-4 rounded-full overflow-hidden border border-stroke shadow-xl">
                <img
                  src={ASSETS_CONFIG.mempelai.pria.localUrl}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = ASSETS_CONFIG.mempelai.pria.fallbackUrl;
                  }}
                  alt="Raden Photo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-[1.05] sepia-[0.3] hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.h4
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display italic text-2xl md:text-3xl text-maroon font-bold"
            >
              Raden Hardjowibowo, S.T.
            </motion.h4>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-xs md:text-sm text-text-primary mt-1 tracking-widest font-body font-medium"
            >
              RADEN
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs text-muted max-w-xs mx-auto mt-4 space-y-1 font-body"
            >
              <p>Putra ke-dua dari pasangan:</p>
              <p className="font-semibold text-text-primary">Bapak Dr. R. Mas Hardjowibowo, M.Sc.</p>
              <p>&</p>
              <p className="font-semibold text-text-primary">Ibu Raden Ayu Sulastri</p>
              <p className="text-[11px] italic mt-1 text-gold">Yogyakarta, Indonesia</p>
            </motion.div>

            {/* Instagram Contact Button */}
            <motion.a
              href={ASSETS_CONFIG.mempelai.pria.instagramUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="mt-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-bg/50 border border-gold/30 hover:border-gold hover:bg-bg text-xs text-maroon tracking-wider font-semibold shadow-sm transition-all duration-300"
            >
              <Instagram className="w-3.5 h-3.5 text-gold" />
              <span>{ASSETS_CONFIG.mempelai.pria.instagram}</span>
            </motion.a>
          </div>

          {/* Bride Profile Column (Ayu) */}
          <div className="flex flex-col items-center text-center md:pl-12 mt-10 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-48 h-48 md:w-56 md:h-56 mb-6 group cursor-pointer"
            >
              {/* Outer double gold rings */}
              <div className="absolute inset-0 rounded-full border border-gold rotate-12 group-hover:rotate-45 transition-transform duration-700"></div>
              <div className="absolute inset-2 rounded-full border border-gold/40 -rotate-45 group-hover:-rotate-90 transition-transform duration-700"></div>
              
              {/* Image Circle with Sepia Filter */}
              <div className="absolute inset-4 rounded-full overflow-hidden border border-stroke shadow-xl">
                <img
                  src={ASSETS_CONFIG.mempelai.wanita.localUrl}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = ASSETS_CONFIG.mempelai.wanita.fallbackUrl;
                  }}
                  alt="Ayu Photo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-[1.05] sepia-[0.3] hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.h4
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display italic text-2xl md:text-3xl text-maroon font-bold"
            >
              Ayu Kartika Syahputra, S.Des.
            </motion.h4>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-xs md:text-sm text-text-primary mt-1 tracking-widest font-body font-medium"
            >
              AYU
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs text-muted max-w-xs mx-auto mt-4 space-y-1 font-body"
            >
              <p>Putri bungsu dari pasangan:</p>
              <p className="font-semibold text-text-primary">Bapak H. Ahmad Syahputra, S.E.</p>
              <p>&</p>
              <p className="font-semibold text-text-primary">Ibu Hj. Kartika Handayani, S.Pd.</p>
              <p className="text-[11px] italic mt-1 text-gold">Jakarta Selatan, Indonesia</p>
            </motion.div>

            {/* Instagram Contact Button */}
            <motion.a
              href={ASSETS_CONFIG.mempelai.wanita.instagramUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="mt-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-bg/50 border border-gold/30 hover:border-gold hover:bg-bg text-xs text-maroon tracking-wider font-semibold shadow-sm transition-all duration-300"
            >
              <Instagram className="w-3.5 h-3.5 text-gold" />
              <span>{ASSETS_CONFIG.mempelai.wanita.instagram}</span>
            </motion.a>
          </div>

        </div>

      </div>

      {/* Horizontally Repeating Batik Border Strip on Bottom */}
      <div className="absolute bottom-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>
    </section>
  );
}
