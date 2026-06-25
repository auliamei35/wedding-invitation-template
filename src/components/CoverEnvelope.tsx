import { useRef, useState } from "react";
import { MailOpen } from "lucide-react";
import { gsap } from "gsap";

interface CoverEnvelopeProps {
  guestName: string;
  onOpen: () => void;
}

export default function CoverEnvelope({ guestName, onOpen }: CoverEnvelopeProps) {
  const coverContainerRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Timeline for coordinated envelope opening transition
    const tl = gsap.timeline({
      onComplete: () => {
        onOpen();
      },
    });

    // 1. Rotate the flap upwards
    if (flapRef.current) {
      tl.to(flapRef.current, {
        rotateX: -180,
        backgroundColor: "hsl(24 25% 75%)", // slightly darker inside shadow
        duration: 0.8,
        ease: "power2.inOut",
      });
    }

    // 2. Crack / fade out the gold wax seal
    if (sealRef.current) {
      tl.to(sealRef.current, {
        scale: 1.3,
        opacity: 0,
        filter: "blur(4px)",
        duration: 0.5,
        ease: "power2.in",
      }, "-=0.5");
    }

    // 3. Slide key elements down slightly before cover rises
    if (contentRef.current) {
      tl.to(contentRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
      }, "-=0.2");
    }

    // 4. Slide up the whole screen beautifully
    if (coverContainerRef.current) {
      tl.to(coverContainerRef.current, {
        yPercent: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
      }, "-=0.2");
    }
  };

  return (
    <div
      ref={coverContainerRef}
      id="cover-envelope"
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between items-center px-4 py-12 md:py-16 select-none overflow-hidden"
    >
      {/* Background Batik Pattern Overlay with low opacity */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.035] mix-blend-multiply z-0"></div>

      {/* Radial soft lighting mask to fade pattern near the center, ensuring maximum text visibility */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,240,235,1)_0%,rgba(245,240,235,0.85)_40%,rgba(245,240,235,0.4)_100%)] pointer-events-none z-0"></div>

      {/* Decorative Traditional Corner Batik Ornaments (SVG) */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 text-maroon pointer-events-none opacity-20 z-10">
        <svg viewBox="0 0 100 100" className="w-full h-full rotate-0">
          <path
            d="M 0,0 L 100,0 C 70,10 60,30 50,50 C 30,60 10,70 0,100 Z"
            fill="currentColor"
          />
          <circle cx="15" cy="15" r="2" fill="currentColor" />
          <circle cx="30" cy="30" r="3" fill="currentColor" />
          <path
            d="M 5,5 Q 35,5 35,35 M 5,5 Q 5,35 35,35"
            stroke="currentColor"
            strokeWidth="0.75"
            fill="none"
          />
          <path d="M 0,0 L 40,40" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 text-maroon pointer-events-none opacity-20 z-10">
        <svg viewBox="0 0 100 100" className="w-full h-full rotate-180">
          <path
            d="M 0,0 L 100,0 C 70,10 60,30 50,50 C 30,60 10,70 0,100 Z"
            fill="currentColor"
          />
          <circle cx="15" cy="15" r="2" fill="currentColor" />
          <circle cx="30" cy="30" r="3" fill="currentColor" />
          <path
            d="M 5,5 Q 35,5 35,35 M 5,5 Q 5,35 35,35"
            stroke="currentColor"
            strokeWidth="0.75"
            fill="none"
          />
          <path d="M 0,0 L 40,40" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* Top Section: The Wedding Of Label */}
      <div className="text-center mt-6 z-10">
        <p className="text-xs text-muted uppercase tracking-[0.3em] font-medium font-body mb-2">
          THE WEDDING OF
        </p>
        <div className="w-12 h-[1px] bg-gold mx-auto"></div>
      </div>

      {/* Main Container Content */}
      <div
        ref={contentRef}
        className="flex flex-col items-center justify-center max-w-xl text-center z-10 my-4"
      >
        {/* Royals Monogram */}
        <h1 className="font-display italic text-5xl md:text-7.5xl text-maroon font-serif leading-none tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] filter">
          Raden & Ayu
        </h1>
        
        {/* Subtle separator bar with gold gradient */}
        <div className="w-36 h-[2.5px] accent-gradient rounded-full my-6"></div>

        {/* Guest Line */}
        <p className="text-xs md:text-sm text-muted uppercase tracking-widest font-body mb-1">
          Kepada Bapak/Ibu/Saudara/i
        </p>
        
        {/* Guest Name Display */}
        <div className="my-2 min-h-12 flex items-center justify-center">
          <h2 className="font-display italic text-2xl md:text-3xl text-text-primary px-6 py-2 border-b border-gold/30">
            {guestName || "Tamu Undangan"}
          </h2>
        </div>

        {/* Envelope Stylized Interactive Wrapper */}
        <div className="relative w-56 h-36 md:w-64 md:h-40 bg-surface/80 rounded-lg shadow-xl border border-stroke mt-8 flex flex-col justify-end overflow-visible">
          {/* 3D Folding Flap */}
          <div
            ref={flapRef}
            className="absolute top-0 left-0 right-0 h-1/2 bg-surface border-b border-stroke origin-top z-30 flex justify-center items-start shadow-md rounded-t-lg"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              perspective: "1000px",
            }}
          ></div>

          {/* Under flap letter insert preview */}
          <div className="absolute inset-x-4 top-2 bottom-0 bg-white/90 rounded-sm shadow-inner z-10 flex flex-col items-center pt-2">
            <span className="font-script italic text-2xl text-maroon">R & A</span>
            <div className="w-20 h-0.5 bg-gold/50 my-1"></div>
            <div className="w-24 h-[1px] bg-stroke mb-1"></div>
            <div className="w-16 h-[1px] bg-stroke"></div>
          </div>

          {/* Envelope Bottom Plate Pocket overlay */}
          <svg
            className="absolute inset-0 w-full h-full z-20 pointer-events-none filter drop-shadow-[0_-1px_2px_rgba(0,0,0,0.05)]"
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
          >
            <path
              d="M 0,20 L 50,45 L 100,20 L 100,60 L 0,60 Z"
              fill="hsl(var(--surface))"
              stroke="hsl(var(--stroke))"
              strokeWidth="0.5"
            />
            <path
              d="M 0,60 L 50,42 L 100,60"
              fill="none"
              stroke="hsl(var(--stroke))"
              strokeWidth="0.5"
            />
          </svg>

          {/* Gold Wax Seal Circle */}
          <button
            ref={sealRef}
            onClick={handleOpenClick}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-12 h-12 rounded-full text-gold accent-gradient shadow-lg flex items-center justify-center font-display font-medium text-xs border border-gold/50 cursor-pointer z-40 hover:scale-110 active:scale-95 transition-transform duration-300 select-none animate-monogram-fade-in"
            aria-label="Wax Seal Button"
          >
            <span className="text-white font-script italic font-bold tracking-normal leading-none text-base">R&A</span>
          </button>
        </div>
      </div>

      {/* Button to Buka Undangan */}
      <div className="z-10 w-full max-w-xs px-4">
        <button
          onClick={handleOpenClick}
          disabled={isOpening}
          className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-maroon text-bg rounded-full text-sm font-semibold tracking-wider hover:bg-maroon/90 active:scale-[0.98] border border-gold/40 shadow-lg cursor-pointer transition-all duration-300 accent-gradient-ring"
        >
          <MailOpen className="w-4 h-4 text-gold animate-bounce" />
          <span>{isOpening ? "Membuka..." : "BUKA UNDANGAN"}</span>
        </button>
        <p className="text-[10px] text-muted text-center mt-3 uppercase tracking-widest font-body">
          *Sentuh untuk memutar musik latar
        </p>
      </div>
    </div>
  );
}
