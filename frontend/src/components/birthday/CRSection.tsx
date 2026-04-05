import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const CRSection = () => (
  <section className="section-full relative">
    {/* Soft glow orb */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none" style={{
      background: "radial-gradient(circle, rgba(196,181,253,0.06) 0%, transparent 70%)"
    }} />

    <AnimatedSection className="max-w-2xl mx-auto space-y-8">
      <div className="glass-card glow-border space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 backdrop-blur-sm px-4 py-2 mx-auto">
          <span className="text-2xl">👑</span>
          <span className="text-sm font-medium text-white/60 uppercase tracking-wider">Class Representative</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-medium leading-tight">
          <span className="gradient-text">Our </span>
          <span className="font-serif italic gradient-text-accent">X CR</span>
        </h2>

        <p className="text-lg text-white/40 leading-relaxed max-w-xl mx-auto">
          From managing class… to handling everything…
          You were not just CR…
        </p>

        <p className="text-2xl font-medium text-white/90 leading-tight">
          You were <span className="gradient-text-accent font-bold">not just CR… you were OUR CR 💖</span>
        </p>
        <p className="text-lg md:text-xl font-medium text-white/60 pt-6 border-t border-white/5 italic max-w-lg mx-auto">
          "Even if we are late… Respect and love for you is always on time 💖"
        </p>
      </div>



    </AnimatedSection>
  </section>
);

export default CRSection;
