import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const MUSIC_URL = "/music/river.mp3";

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2; 

    const playAttempt = setInterval(() => {
      audio.play()
        .then(() => {
          setPlaying(true);
          setShowHint(false);
          clearInterval(playAttempt);
        })
        .catch(() => {});
    }, 1000);

    return () => clearInterval(playAttempt);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => { setPlaying(true); setShowHint(false); }).catch(() => {});
    }
  };


  return (
    <>
      <audio ref={audioRef} loop src={MUSIC_URL} preload="auto" />
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <div className="flex flex-col items-end">
          <AnimatePresence>
            {showHint && !playing && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="text-[10px] uppercase tracking-widest font-bold mb-1 px-2 py-0.5 rounded bg-white/5 text-white/40 border border-white/10"
              >
                Click to play
              </motion.span>
            )}
          </AnimatePresence>
          <span className={`text-[10px] uppercase tracking-tighter font-black transition-colors ${playing ? 'text-accent opacity-100' : 'text-white/20'}`}>
            Music {playing ? 'ON' : 'OFF'}
          </span>
        </div>
        
        <motion.button
          onClick={toggle}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full flex items-center justify-center cursor-none transition-all duration-500"
          style={{
            background: playing ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.04)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: playing ? "0 0 30px rgba(249,168,212,0.3)" : "none",
          }}
          aria-label={playing ? "Pause music" : "Play music"}
        >
          {playing ? (
            <Volume2 className="w-6 h-6 text-white animate-pulse" />
          ) : (
            <VolumeX className="w-6 h-6 text-white/40" />
          )}
        </motion.button>
      </div>
    </>
  );
};


export default MusicPlayer;
