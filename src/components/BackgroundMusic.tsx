import { useEffect, useRef, useState } from "react";
import { Music, VolumeX, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Create audio element
    const audio = new Audio("/music/romantic-saxophone-244539.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Try auto-play on first interaction
    const handleInteraction = () => {
      if (!isPlaying && audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            document.removeEventListener("click", handleInteraction);
            document.removeEventListener("keydown", handleInteraction);
          })
          .catch((error) => {
            console.log(
              "Auto-play failed (expected if no interaction):",
              error,
            );
          });
      }
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("keydown", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch((e) => console.error("Play failed:", e));
        setIsPlaying(true);
      }
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50 group"
      onClick={togglePlay}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="glass-card rounded-full p-4 flex items-center gap-3 relative overflow-hidden active:scale-95 transition-transform">
        {/* Glow effect */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${isPlaying ? "bg-primary/20 animate-pulse" : "bg-transparent"}`}
        />

        <div className="relative z-10 flex items-center gap-2">
          {isPlaying ? (
            <Volume2 className="w-6 h-6 text-primary animate-pulse" />
          ) : (
            <VolumeX className="w-6 h-6 text-white-lavender" />
          )}
          <span
            className={`font-display text-sm tracking-widest uppercase transition-colors ${isPlaying ? "text-white-ice" : "text-white-lavender"}`}
          >
            {isPlaying ? "Music On" : "Play Music"}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
