import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const ExamSection = () => (
  <section className="section-full relative">
    <AnimatedSection className="max-w-3xl mx-auto space-y-8">
      <p className="text-5xl">📚</p>
      <h2 className="text-4xl md:text-6xl font-medium leading-tight">
        <span className="gradient-text">Exam </span>
        <span className="font-serif italic gradient-text-accent">Time</span>
      </h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg">
        <div className="glass-card !py-5 !px-8 text-white/60 hover:scale-105 transition-transform duration-300">
          Exam time = tension 😰
        </div>
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-2xl hidden md:block gradient-text-accent"
        >
          →
        </motion.span>
        <div className="glass-card !py-5 !px-8 text-white/90 font-medium glow-border hover:scale-105 transition-transform duration-300">
          Renu = solution 😎📚
        </div>
      </div>
    </AnimatedSection>
  </section>
);

export default ExamSection;
