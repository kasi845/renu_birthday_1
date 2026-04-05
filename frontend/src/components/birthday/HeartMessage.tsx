import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const HeartMessage = () => (
  <section className="section-full relative">
    {/* Pink glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none" style={{
      background: "radial-gradient(ellipse, rgba(249,168,212,0.08) 0%, transparent 70%)"
    }} />

    <AnimatedSection className="max-w-2xl mx-auto space-y-8">
      <div className="glass-card glow-border space-y-6">
        <motion.p
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl"
        >
          💖
        </motion.p>
        <h2 className="text-4xl md:text-6xl font-medium leading-tight">
          <span className="gradient-text">From the </span>
          <span className="font-serif italic gradient-text-accent">Heart</span>
        </h2>
        <p className="text-lg text-white/50 leading-relaxed max-w-xl mx-auto">
          You are not just our friend…
        </p>
        <p className="text-2xl md:text-3xl font-medium text-white/90 leading-relaxed max-w-xl mx-auto italic pt-4">
          "We may have missed the exact day… <br className="hidden md:block" /> But <span className="gradient-text-accent font-bold">You made our college life feel like home 💖</span>"
        </p>
      </div>


    </AnimatedSection>
  </section>
);

export default HeartMessage;
