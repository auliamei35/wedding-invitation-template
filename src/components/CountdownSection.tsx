import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Calendar, Heart } from "lucide-react";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export default function CountdownSection() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    // Saturday, 12 December 2026 09:00:00 (UTC+7 / Western Indonesian Time)
    // Coordinated Universal Time equivalents is Saturday, 12 Dec 2026 02:00:00 UTC
    const targetDate = new Date("2026-12-12T09:00:00+07:00").getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isCompleted: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeRemaining({
        days,
        hours,
        minutes,
        seconds,
        isCompleted: false,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Hari", value: timeRemaining.days },
    { label: "Jam", value: timeRemaining.hours },
    { label: "Menit", value: timeRemaining.minutes },
    { label: "Detik", value: timeRemaining.seconds },
  ];

  return (
    <section
      id="countdown"
      className="py-16 md:py-24 bg-bg relative overflow-hidden"
    >
      {/* Background Batik Motif Overlay */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.03] mix-blend-multiply"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        {/* Ornate Gold Top Separator Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="flex items-center gap-2 text-gold">
            <Heart className="w-4 h-4 fill-gold/10" />
            <span className="text-[10px] uppercase tracking-[0.4em] font-body font-bold">
              Menghitung Hari Bahagia
            </span>
            <Heart className="w-4 h-4 fill-gold/10" />
          </div>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mt-3"></div>
        </motion.div>

        {/* Dynamic Countdown Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full max-w-3xl bg-surface/80 border border-stroke rounded-3xl p-8 md:p-12 shadow-xl backdrop-blur-xs relative overflow-hidden"
        >
          {/* Subtle Corner Accents for Ultimate Prestige Styling */}
          <div className="absolute top-0 left-0 w-8 h-8 text-gold/30 pointer-events-none">
            <svg viewBox="0 0 10 10" className="w-full h-full">
              <path d="M 0,0 L 10,0 Q 5,5 0,10 Z" fill="currentColor" />
            </svg>
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 text-gold/30 pointer-events-none rotate-180">
            <svg viewBox="0 0 10 10" className="w-full h-full">
              <path d="M 0,0 L 10,0 Q 5,5 0,10 Z" fill="currentColor" />
            </svg>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
            {timeBlocks.map((block, index) => (
              <div
                key={block.label}
                className="flex flex-col items-center relative"
              >
                {/* Visual Segment Separator Line only for Desktop */}
                {index > 0 && (
                  <div className="hidden md:block absolute left-[-12px] top-4 bottom-4 w-[1px] bg-sky-950/10 dark:bg-gold/20"></div>
                )}

                <div className="w-full bg-white border border-stroke/70 rounded-2xl py-6 md:py-8 shadow-xs flex flex-col items-center transition-all duration-300 hover:shadow-md hover:border-gold/50 group select-none">
                  {/* Digital-Prestige Number Display */}
                  <span className="font-display text-4xl md:text-5xl font-extrabold text-maroon group-hover:scale-105 transition-transform duration-300">
                    {String(block.value).padStart(2, "0")}
                  </span>

                  {/* Label Text */}
                  <span className="text-[10px] md:text-xs uppercase font-bold text-muted tracking-widest mt-2 group-hover:text-gold transition-colors duration-300">
                    {block.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Event Save The Date Invitation Button / Helper line */}
          <div className="mt-8 flex flex-col items-center justify-center text-center">
            {timeRemaining.isCompleted ? (
              <p className="font-display italic text-lg text-gold font-medium">
                Hari Pernikahan Telah Tiba!
              </p>
            ) : (
              <div className="flex items-center gap-2 text-xs md:text-sm text-text-primary/95 font-body">
                <Calendar className="w-4 h-4 text-gold shrink-0" />
                <p>
                  Menuju hari persatuan suci{" "}
                  <span className="font-semibold text-maroon">Raden & Ayu</span>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Ornate bottom border tiling */}
      <div className="absolute bottom-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>
    </section>
  );
}
