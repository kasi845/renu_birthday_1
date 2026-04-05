import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const LabSection = () => (
  <section className="section-full relative">
    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{
      background: "radial-gradient(circle, rgba(147,197,253,0.05) 0%, transparent 70%)"
    }} />

    <AnimatedSection className="max-w-2xl mx-auto space-y-8">
      <p className="text-5xl">💻</p>
      <h2 className="text-4xl md:text-6xl font-medium leading-tight">
        <span className="gradient-text">Lab </span>
        <span className="font-serif italic gradient-text-accent">Days</span>
      </h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg">
        <div className="glass-card !py-5 !px-8 text-white/60 hover:scale-105 transition-transform duration-300">
          Errors ❌
        </div>
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-2xl hidden md:block gradient-text-accent"
        >
          →
        </motion.span>
        <div className="glass-card !py-5 !px-8 text-white/90 font-medium glow-border hover:scale-105 transition-transform duration-300">
          Renu ✔️
        </div>
      </div>
      <p className="text-xl text-white/50">
        Lab without you = <span className="gradient-text-accent font-medium">loading… ⏳😂</span>
      </p>
    </AnimatedSection>
  </section>
);

export default LabSection;
