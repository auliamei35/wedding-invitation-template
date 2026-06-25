import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function ClosingSection() {
  return (
    <section
      id="closing"
      className="py-24 bg-maroon text-bg relative overflow-hidden text-center select-none"
    >
      {/* Gold Batik Motif Overlay at low opacity */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.05] brightness-200"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Heart Vector pulsing */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mb-8 p-3 rounded-full bg-bg/10 border border-gold/30 text-gold shadow-lg"
        >
          <Heart className="w-6 h-6 fill-gold text-gold" />
        </motion.div>

        {/* Closing Thank-You Note */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display italic text-2xl md:text-3xl lg:text-4xl text-bg leading-relaxed max-w-2xl"
        >
          &ldquo;Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu kepada kami.&rdquo;
        </motion.p>

        {/* Separator Line */}
        <div className="w-16 h-[1.5px] bg-gold/50 my-10"></div>

        {/* Signatures */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-body text-xs md:text-sm text-gold/80 tracking-[0.2em] uppercase font-medium mt-1 leading-relaxed"
        >
          <p className="mb-2">Dengan Hormat Kami Mengundang,</p>
          <p className="font-display text-lg md:text-xl italic text-bg normal-case tracking-normal font-semibold mt-1">
            Keluarga Besar Raden & Ayu
          </p>
        </motion.div>

        {/* Final Monogram Badge (Playfair serif italic) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-14 w-20 h-20 rounded-full border border-gold/40 flex flex-col items-center justify-center p-2 bg-gradient-to-br from-white/5 to-transparent shadow-xl relative group hover:border-gold transition-colors duration-500"
        >
          <span className="font-script italic text-2xl text-gold font-bold">R & A</span>
          <span className="text-[7px] text-white/50 tracking-wider font-mono absolute bottom-3">12.12.26</span>
        </motion.div>

        {/* Tiny clean credit lines at bottom */}
        <div className="mt-20 pt-8 border-t border-white/10 w-full text-white/40 text-[10px] md:text-xs font-body flex flex-col items-center justify-center gap-1">
          <p className="tracking-wide flex items-center gap-1 justify-center">
            Dibuat dengan <Heart className="w-3 h-3 text-gold fill-gold" /> untuk Pernikahan Raden & Ayu
          </p>
          <p className="tracking-widest uppercase text-[8px] text-opacity-70 mt-1 text-gold/53">
            © 2026 UNDANGAN PERNIKAHAN DIGITAL. ALL RIGHTS RESERVED.
          </p>
        </div>

      </div>
    </section>
  );
}
