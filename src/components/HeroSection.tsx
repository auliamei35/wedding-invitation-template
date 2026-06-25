import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between items-center px-4 py-16 text-center select-none overflow-hidden"
    >
      {/* Decorative corner batik framing vectors at ~10% opacity */}
      <div className="absolute top-4 left-4 w-28 h-28 text-maroon/20 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full rotate-0">
          <path d="M0,0 L100,0 C70,10 60,30 50,50 C30,60 10,70 0,100 Z" fill="currentColor" />
          <path d="M0,0 L35,35" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="absolute top-4 right-4 w-28 h-28 text-maroon/20 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full rotate-90">
          <path d="M0,0 L100,0 C70,10 60,30 50,50 C30,60 10,70 0,100 Z" fill="currentColor" />
          <path d="M0,0 L35,35" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* Top Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-8 z-10"
      >
        <p className="text-xs text-muted uppercase tracking-[0.4em] font-medium font-body">
          WE ARE GETTING MARRIED
        </p>
        <div className="w-16 h-[1px] bg-gold mx-auto mt-2"></div>
      </motion.div>

      {/* Couple's Big Display Names */}
      <div className="my-auto z-10 max-w-2xl px-2">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)", y: 40 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-display italic text-6xl md:text-8xl text-maroon leading-tight"
        >
          Raden
        </motion.h2>

        {/* Elegant Gold Flourish SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="my-3 flex items-center justify-center gap-4 text-gold"
        >
          <div className="w-16 h-[1px] bg-gold/50"></div>
          <svg className="w-10 h-10" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50,15 C45,25 35,35 25,40 C35,45 45,55 50,65 C55,55 65,45 75,40 C65,35 55,25 50,15 Z" />
            <circle cx="50" cy="40" r="4" fill="currentColor" />
            <circle cx="35" cy="40" r="2.5" fill="currentColor" />
            <circle cx="65" cy="40" r="2.5" fill="currentColor" />
          </svg>
          <div className="w-16 h-[1px] bg-gold/50"></div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)", y: 40 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-display italic text-6xl md:text-8xl text-maroon leading-tight"
        >
          Ayu
        </motion.h2>

        {/* Saved Date Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 font-display text-lg md:text-xl text-text-primary tracking-wide"
        >
          12 Desember 2026
        </motion.div>
      </div>

      {/* Down Quote / Quranic Verse */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1 }}
        className="max-w-md mx-auto px-4 z-10 mb-8"
      >
        <p className="text-xs md:text-sm text-muted italic font-body leading-relaxed">
          &ldquo;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.&rdquo;
        </p>
        <p className="text-[10px] uppercase font-bold tracking-widest text-gold mt-2">
          QS. Ar-Rum: 21
        </p>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="z-10 flex flex-col items-center gap-1.5 cursor-pointer select-none pb-4"
        onClick={() => {
          document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-muted font-body">
          GESER KE BAWAH
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
