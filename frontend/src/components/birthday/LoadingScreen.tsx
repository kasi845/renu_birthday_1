import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  { text: "Hey Renu… 👀", delay: 1500 },
  { text: "We created something special for you…", delay: 2000 },
  { text: "Collecting memories… 📸", delay: 1500 },
  { text: "Adding emotions… 💖", delay: 1500 },
  { text: "Almost ready… 😏", delay: 1000 },
  { text: "Opening your surprise… 🎁✨", delay: 1000 },
];

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);
  const [flash, setFlash] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Galaxy stars canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.twinkle += 0.02;
        const alpha = 0.3 + Math.sin(s.twinkle) * 0.3;
        ctx.fillStyle = `rgba(196,181,253,${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Floating hearts
  useEffect(() => {
    const hearts: HTMLDivElement[] = [];
    const container = document.getElementById("loader-hearts");
    if (!container) return;

    for (let i = 0; i < 20; i++) {
      const heart = document.createElement("div");
      heart.innerText = "❤️";
      heart.style.cssText = `
        position:absolute;font-size:${14 + Math.random() * 10}px;
        left:${Math.random() * 100}%;opacity:0;
        animation:loader-rise ${4 + Math.random() * 4}s linear ${Math.random() * 3}s infinite;
      `;
      container.appendChild(heart);
      hearts.push(heart);
    }
    return () => hearts.forEach((h) => h.remove());
  }, []);

  useEffect(() => {
    if (step < steps.length) {
      const t = setTimeout(() => setStep((s) => s + 1), steps[step].delay);
      return () => clearTimeout(t);
    } else {
      setFlash(true);
      const t1 = setTimeout(() => {
        setFlash(false);
        setVisible(false);
        setTimeout(onComplete, 600);
      }, 400);
      return () => clearTimeout(t1);
    }
  }, [step, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#0B0F1A" }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 z-0" />
          <div id="loader-hearts" className="absolute inset-0 z-[1] pointer-events-none overflow-hidden" />

          <AnimatePresence>
            {flash && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10"
                style={{ background: "radial-gradient(circle, rgba(249,168,212,0.2), rgba(196,181,253,0.1), transparent)" }}
              />
            )}
          </AnimatePresence>

          <motion.div
            animate={{ y: [0, -25, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-6xl md:text-7xl mb-8 relative z-20"
            style={{ filter: "drop-shadow(0 0 30px rgba(249,168,212,0.5))" }}
          >
            🎂
          </motion.div>

          <div className="h-16 flex items-center justify-center relative z-20">
            <AnimatePresence mode="wait">
              {step < steps.length && (
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.4 }}
                  className="text-xl md:text-3xl font-medium text-center px-6 gradient-text-accent"
                >
                  {steps[step].text}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-2 mt-10 relative z-20">
            {steps.map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all duration-500"
                style={{
                  background: i < step
                    ? "linear-gradient(135deg, #C4B5FD, #F9A8D4)"
                    : "rgba(255,255,255,0.1)",
                  boxShadow: i < step ? "0 0 10px rgba(249,168,212,0.4)" : "none",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}

      <style>{`
        @keyframes loader-rise {
          0% { transform: translateY(100vh) scale(0.5); opacity: 0; }
          30% { opacity: 0.6; }
          100% { transform: translateY(-10vh) scale(1.2); opacity: 0; }
        }
      `}</style>
    </AnimatePresence>
  );
};

export default LoadingScreen;
