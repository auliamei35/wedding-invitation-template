/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import CoverEnvelope from "./components/CoverEnvelope";
import MainInvitation from "./components/MainInvitation";
import MusicToggle from "./components/MusicToggle";
import { ASSETS_CONFIG } from "./assetsConfig";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState("Tamu Undangan");
  const soundRef = useRef<Howl | null>(null);

  // Parse URL search parameters on load to grab guest name
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to") || params.get("nama") || params.get("recipient") || params.get("yth");
    if (to) {
      setGuestName(to.trim());
    }

    // Preload audio with a highly elegant romantic track configured in our assetsConfig
    soundRef.current = new Howl({
      src: [ASSETS_CONFIG.music.localUrl, ASSETS_CONFIG.music.fallbackUrl],
      html5: true, // enables streaming for immediate playbacks
      loop: true,
      volume: ASSETS_CONFIG.music.volume,
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  // Gated handler to start the audio player and reveal the rest of the invitation
  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsPlaying(true);
    if (soundRef.current) {
      soundRef.current.play();
    }
  };

  // Toggle audio play/pause states globally
  const handleToggleMusic = () => {
    if (!soundRef.current) return;
    if (isPlaying) {
      soundRef.current.pause();
      setIsPlaying(false);
    } else {
      soundRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <main className="min-h-screen relative bg-bg text-text-primary selection:bg-gold/20 selection:text-maroon">
      {/* 1. Closed Envelope Gate Screen */}
      {!isOpened && (
        <CoverEnvelope guestName={guestName} onOpen={handleOpenInvitation} />
      )}

      {/* 2. Main Invitation Screen details container */}
      {isOpened && (
        <>
          <MainInvitation />
          {/* Floating Music Toggle Button */}
          <MusicToggle isPlaying={isPlaying} onToggle={handleToggleMusic} />
        </>
      )}
    </main>
  );
}
