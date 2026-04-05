import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import AnimatedSection from "../AnimatedSection";

const noTexts = [
  "Are you sure? 😜",
  "Think again 👀",
  "Escape avvalev aunty 😎",
  "Party evvadam tappadu 😂",
  "Click YES fast 😎",
  "Nope nope nope 😂",
];

const PartyGame = () => {
  const [answer, setAnswer] = useState<"yes" | "no-attempt" | null>(null);
  const [noStyle, setNoStyle] = useState<{ left: string; top: string }>({ left: "auto", top: "auto" });
  const [noFixed, setNoFixed] = useState(false);
  const [noText, setNoText] = useState("NO 😅");
  const [noScale, setNoScale] = useState(1);
  const [moveCount, setMoveCount] = useState(0);

  const moveNo = useCallback(() => {
    if (moveCount >= 3) {
      setNoFixed(false);
      return;
    }
    
    setMoveCount(prev => prev + 1);
    new Audio("/pop.mp3").play().catch(() => {});
    const maxX = window.innerWidth - 140;
    const maxY = 400; // Constrain within section
    const x = Math.max(20, Math.random() * maxX);
    const y = Math.max(20, Math.random() * maxY);
    setNoStyle({ left: `${x}px`, top: `${y}px` });
    setNoFixed(true);
    setNoText(noTexts[Math.floor(Math.random() * noTexts.length)]);
    setNoScale((prev) => Math.max(0.3, prev - 0.1));
    setAnswer("no-attempt");
  }, [moveCount]);


  const handleYes = () => {
    new Audio("/confetti.mp3").play().catch(() => {});
    setAnswer("yes");
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, colors: ["#C4B5FD", "#F9A8D4", "#93C5FD", "#ffffff"] });
    setTimeout(() => confetti({ particleCount: 100, spread: 60, origin: { y: 0.4 }, colors: ["#C4B5FD", "#F9A8D4", "#ffffff"] }), 300);
  };


  return (
    <>
      <section className="section-full">
        <AnimatedSection className="max-w-2xl mx-auto space-y-4">
          <p className="text-5xl">😏</p>
          <p className="text-xl text-white/40">Wait… 😏</p>
          <p className="text-2xl font-medium text-white/90">
            One <span className="gradient-text-accent font-bold">important</span> question 👇
          </p>
        </AnimatedSection>
      </section>

      <section className="section-full relative">
        <div className="max-w-2xl mx-auto space-y-6 text-center">
          <AnimatePresence mode="wait">
            {answer !== "yes" ? (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="glass-card glow-border space-y-8 max-w-lg mx-auto">
                  <p className="text-5xl">🎉</p>
                  <h2 className="text-3xl md:text-5xl font-medium leading-tight">
                    <span className="gradient-text">Will you give us a birthday </span>
                    <span className="font-serif italic gradient-text-accent">party</span>
                    <span className="gradient-text"> today? 😎🎂</span>
                  </h2>
                  <div className="flex items-center justify-center gap-6 relative min-h-[80px]">
                    <motion.button
                      onClick={handleYes}
                      whileHover={{ scale: 1.08 }}
                      animate={{ boxShadow: ["0 0 20px rgba(249,168,212,0.2)", "0 0 40px rgba(249,168,212,0.4)", "0 0 20px rgba(249,168,212,0.2)"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="btn-glow text-lg"
                    >
                      YES 🥳
                    </motion.button>
                    {!noFixed && (
                      <button
                        onMouseEnter={moveNo}
                        onTouchStart={moveNo}
                        onClick={moveNo}
                        className="btn-secondary-glow text-lg no-btn-smooth"
                      >
                        {noText}
                      </button>
                    )}
                  </div>
                </div>
                {answer === "no-attempt" && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/60 font-medium">
                    Trying to click NO? 😂 Impossibleeeee 😜
                  </motion.p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="yes"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring" }}
                className="glass-card glow-border space-y-6"
              >
                <p className="text-6xl">🥳</p>
                <h2 className="text-4xl md:text-6xl font-medium gradient-text-pink">
                  Yayyyyy!
                </h2>
                <p className="text-lg text-white/50">We knew it 😎🔥</p>
                <p className="text-2xl font-medium gradient-text-accent">
                  Party confirmed 💃🍕🎂
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {noFixed && answer !== "yes" && (
          <button
            onMouseEnter={moveNo}
            onTouchStart={moveNo}
            onClick={moveNo}
            className="no-btn-smooth btn-secondary-glow text-lg"
            style={{
              position: "absolute",
              left: noStyle.left,
              top: noStyle.top,
              zIndex: 100,
              transform: `scale(${noScale})`,
              transition: "left 0.2s ease, top 0.2s ease, transform 0.3s ease",
              whiteSpace: "nowrap"
            }}
          >
            {noText}
          </button>
        )}
      </section>
    </>
  );
};

export default PartyGame;
