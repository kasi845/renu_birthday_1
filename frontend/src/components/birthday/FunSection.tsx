import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const FunSection = () => (
  <section className="section-full relative">
    <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{
      background: "radial-gradient(circle, rgba(249,168,212,0.05) 0%, transparent 70%)"
    }} />

    <AnimatedSection className="max-w-2xl mx-auto space-y-8">
      <div className="glass-card glow-border space-y-6">
        <p className="text-5xl">😂</p>
        <h2 className="text-4xl md:text-6xl font-medium leading-tight">
          <span className="gradient-text">The </span>
          <span className="font-serif italic gradient-text-accent">Real</span>
          <span className="gradient-text"> You</span>
        </h2>
        <div className="space-y-3">
          <p className="text-lg text-white/50">Strict outside 😏</p>
          <p className="text-lg text-white/50">Soft inside 💖</p>
        </div>
        <div className="space-y-4 pt-4 border-t border-white/5">
          <p className="text-xl md:text-2xl font-serif italic gradient-text-accent">
            "Late aa vacham… but love full ga vacham 💖😌"
          </p>
          <div className="space-y-2">
            <p className="text-white/30 text-sm uppercase tracking-wider">And yes…</p>
            <p className="text-3xl font-medium text-white/90">
              Our <span className="gradient-text-accent font-bold">AUNTY</span> 😂❤️
            </p>
          </div>
        </div>

      </div>
    </AnimatedSection>
  </section>
);

export default FunSection;
