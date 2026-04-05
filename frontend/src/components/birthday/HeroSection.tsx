import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Hls from "hls.js";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const src = "https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8";
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden" style={{ backgroundColor: "#0B0F1A" }}>
      <video
        ref={videoRef}
        autoPlay loop muted playsInline
        className="absolute inset-0 h-full object-cover z-0 opacity-30"
        style={{ marginLeft: "200px", transform: "scale(1.2)", transformOrigin: "left", width: "calc(100% - 200px)" }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(135deg, rgba(11,15,26,0.95) 0%, rgba(11,15,26,0.7) 50%, rgba(11,15,26,0.4) 100%)"
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-40 z-[2]" style={{
        background: "linear-gradient(to top, #0B0F1A, transparent)"
      }} />

      {/* Soft pastel glow orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full z-[1] animate-breathe" style={{
        background: "radial-gradient(circle, rgba(196,181,253,0.08) 0%, transparent 70%)"
      }} />
      <div className="absolute bottom-40 left-10 w-72 h-72 rounded-full z-[1] animate-breathe" style={{
        background: "radial-gradient(circle, rgba(249,168,212,0.06) 0%, transparent 70%)",
        animationDelay: "2s"
      }} />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-3xl px-6 space-y-6"
        >
          {/* Belated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm md:text-base font-medium text-white/60 mb-6 backdrop-blur-md"
            style={{ boxShadow: "0 0 20px rgba(249,168,212,0.15)" }}
          >
            ⚠️ Late but genuine 💖
          </motion.div>

          <h1 className="text-4xl md:text-7xl lg:text-8xl font-medium leading-tight tracking-tighter">
            <span className="gradient-text">Still Celebrating</span>{" "}
            <span className="font-serif italic gradient-text-accent">You ✨</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto font-medium"
          >
            "We didn't forget… we just wanted to make it special" 💖✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="pt-10"
          >

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-white/30 text-2xl"
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
