import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomePopup = () => {
  const [open, setOpen] = useState(true);

  const handleClose = () => {
    new Audio("/pop.mp3").play().catch(() => {});
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          style={{ background: "rgba(7, 6, 18, 0.9)", backdropFilter: "blur(12px)" }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="glass-card max-w-sm w-full text-center space-y-5 animate-pulse-glow"
          >
            <p className="text-4xl">⚠️</p>
            <h2 className="text-2xl font-medium text-white/90">Warning</h2>
            <p className="text-lg text-white/60">
              This website is made with too much love 💖
            </p>
            <p className="text-lg text-white/60">Handle carefully 😜</p>
            <button
              onClick={handleClose}
              className="btn-glow text-lg"
            >
              I'm Ready 🥳
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


export default WelcomePopup;
