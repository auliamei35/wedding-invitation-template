import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { ASSETS_CONFIG } from "../assetsConfig";

export default function GallerySection() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [failedImageIds, setFailedImageIds] = useState<Record<number, boolean>>({});

  const handlePrev = () => {
    if (activeId === null) return;
    setActiveId((prev) => (prev !== null && prev > 0 ? prev - 1 : ASSETS_CONFIG.gallery.length - 1));
  };

  const handleNext = () => {
    if (activeId === null) return;
    setActiveId((prev) => (prev !== null && prev < ASSETS_CONFIG.gallery.length - 1 ? prev + 1 : 0));
  };

  // Bind arrow keys for keyboard navigation when lightbox is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeId === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setActiveId(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId]);

  const getImgUrl = (img: typeof ASSETS_CONFIG.gallery[0]) => {
    return failedImageIds[img.id] ? img.fallbackUrl : img.localUrl;
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-surface relative overflow-hidden">
      {/* Decorative top border tiling */}
      <div className="absolute top-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header pattern */}
        <div className="text-center mb-16">
          <p className="text-xs text-muted uppercase tracking-[0.3em]">
            GALERI MOMEN
          </p>
          <h3 className="font-display text-3xl md:text-4xl text-maroon mt-2 font-medium">
            Kisah Terindah <span className="italic">Kami</span>
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        {/* Bento Board Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {ASSETS_CONFIG.gallery.map((img) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: img.id * 0.05 }}
              onClick={() => setActiveId(img.id)}
              className={`${img.gridClass} group relative overflow-hidden rounded-2xl border border-stroke cursor-zoom-in shadow-md`}
            >
              <div className="absolute inset-0 bg-maroon/20 opacity-0 group-hover:opacity-40 transition-opacity duration-300 z-10 flex items-center justify-center">
                <div className="p-3 bg-bg/90 rounded-full border border-gold scale-75 group-hover:scale-100 transition-transform duration-300 text-maroon">
                  <ZoomIn className="w-4 h-4 text-gold" />
                </div>
              </div>
              
              <img
                src={getImgUrl(img)}
                onError={() => {
                  setFailedImageIds((prev) => ({ ...prev, [img.id]: true }));
                }}
                alt={img.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-[1.03] sepia-[0.08] hover:scale-105 hover:sepia-0 hover:grayscale-0 transition-all duration-700"
              />

              <div className="absolute bottom-0 inset-x-0 p-3 md:p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
                <p className="text-[10px] md:text-xs font-medium uppercase tracking-wide">MOMEN</p>
                <p className="font-display italic text-xs md:text-sm mt-0.5 line-clamp-1">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Modern Lightbox overlay inside Framer Motion AnimatePresence */}
      <AnimatePresence>
        {activeId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[10000] bg-black/95 flex flex-col justify-between items-center px-4 py-8 select-none"
          >
            {/* Upper control header */}
            <div className="w-full max-w-5xl flex items-center justify-between text-white border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-white/60 font-body">
                {activeId + 1} / {ASSETS_CONFIG.gallery.length}
              </span>
              <button
                onClick={() => setActiveId(null)}
                className="p-2 rounded-full border border-white/20 hover:border-white hover:bg-white/10 text-white transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Stage with Center Picture */}
            <div className="relative w-full max-w-4xl max-h-[70vh] flex items-center justify-center px-8">
              
              {/* Left Arrow Button */}
              <button
                onClick={handlePrev}
                className="absolute left-0 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
              </button>

              {/* Central Box for active image */}
              <motion.div
                key={activeId}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-full max-h-[60vh] md:max-h-[66vh] overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-black"
              >
                <img
                  src={getImgUrl(ASSETS_CONFIG.gallery[activeId])}
                  onError={() => {
                    setFailedImageIds((prev) => ({ ...prev, [activeId]: true }));
                  }}
                  alt={ASSETS_CONFIG.gallery[activeId].caption}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[60vh] md:max-h-[66vh] object-contain mx-auto"
                />
              </motion.div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNext}
                className="absolute right-0 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
              </button>
            </div>

            {/* Bottom Caption Container */}
            <div className="w-full text-center text-white/95 max-w-xl pb-6">
              <p className="font-display italic text-lg md:text-xl">
                {ASSETS_CONFIG.gallery[activeId].caption}
              </p>
              <p className="text-[10px] uppercase text-gold tracking-widest mt-2">
                #RadenAyuWedding
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative bottom border tiling */}
      <div className="absolute bottom-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>
    </section>
  );
}
