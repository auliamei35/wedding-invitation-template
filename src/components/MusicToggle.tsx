import { Disc, Music } from "lucide-react";

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-[999] p-3 rounded-full bg-maroon text-bg shadow-xl border border-gold hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center group"
      id="music-toggle"
      aria-label={isPlaying ? "Mute Music" : "Play Music"}
    >
      <div className="absolute inset-0 rounded-full border border-gold opacity-40 group-hover:scale-110 transition-transform duration-500"></div>
      
      {/* Mini note icon popping out as decoration */}
      {isPlaying && (
        <span className="absolute -top-1 -left-1 animate-bounce text-gold">
          <Music className="w-3 height-3" />
        </span>
      )}

      {/* Disc rotates when music is playing */}
      <Disc
        className={`w-6 h-6 text-gold ${isPlaying ? "animate-spin-slow" : "opacity-80"}`}
        style={{
          animationPlayState: isPlaying ? "running" : "paused",
        }}
      />
    </button>
  );
}
