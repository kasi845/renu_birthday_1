import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const IntroSection = () => {
  const fullText = "Hey Renu… we may be a little late 😅 But this is not just a wish… It's something special for you 💖";
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    const el = document.getElementById("intro-section");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [started]);

  return (
    <section id="intro-section" className="section-full relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="max-w-2xl mx-auto space-y-8"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-6xl"
        >
          💖
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-medium leading-relaxed min-h-[4rem]">
          <span className="gradient-text-accent">{displayed}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="text-white/60"
          >
            |
          </motion.span>
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3.5, duration: 1 }}
          className="text-lg text-white/40"
        >
          Scroll down to begin your journey ✨
        </motion.p>
      </motion.div>
    </section>
  );
};

export default IntroSection;
