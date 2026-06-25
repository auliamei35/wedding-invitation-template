import { useEffect, useState } from "react";

interface PetalConfig {
  id: number;
  left: number;
  scale: number;
  duration: number;
  delay: number;
  color: string;
  rotation: number;
}

export default function FallingPetals() {
  const [petals, setPetals] = useState<PetalConfig[]>([]);

  useEffect(() => {
    const arr: PetalConfig[] = [];
    const colors = [
      "text-maroon/20", // low opacity maroon
      "text-gold/25",   // low opacity gold
      "text-maroon/30",
      "text-gold/15",
    ];
    
    // Generate 22 petals with randomized parameters
    for (let i = 0; i < 22; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100, // random left percentage
        scale: 0.5 + Math.random() * 0.8, // size variation
        duration: 8 + Math.random() * 8, // 8s to 16s fall speed
        delay: Math.random() * -15, // negative delay so they starts immediately on load
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
      });
    }
    setPetals(arr);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={`falling-petal ${p.color}`}
          style={{
            left: `${p.left}%`,
            width: `${12 * p.scale}px`,
            height: `${16 * p.scale}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 12 16"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            style={{ transform: `rotate(${p.rotation}deg)` }}
          >
            <path d="M6 0C10 6 12 10 12 13C12 14.6 10.6 16 9 16C7.5 16 6 14.5 6 13C6 14.5 4.5 16 3 16C1.4 16 0 14.6 0 13C0 10 2 6 6 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
