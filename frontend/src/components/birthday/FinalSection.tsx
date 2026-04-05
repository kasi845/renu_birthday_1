import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";

const FinalSection = () => (
  <>
    {/* Happy Birthday Screen */}
    <section className="section-full relative">
      {/* Celebration glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{
        background: "radial-gradient(circle, rgba(249,168,212,0.1) 0%, rgba(196,181,253,0.05) 40%, transparent 70%)"
      }} />

      <AnimatedSection className="max-w-2xl mx-auto">
        <div className="glass-card glow-border space-y-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl md:text-7xl"
          >
            🎂
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-medium leading-tight">
            <span className="gradient-text-pink">Celebration</span>{" "}
            <span className="font-serif italic gradient-text-accent">continues ✨</span>{" "}
          </h2>
          <motion.div
            animate={{ boxShadow: ["0 0 30px rgba(249,168,212,0.2)", "0 0 60px rgba(196,181,253,0.3)", "0 0 30px rgba(249,168,212,0.2)"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="space-y-4 text-xl rounded-2xl p-6"
          >
            <p className="text-white/60 font-serif italic text-2xl md:text-3xl">
              "Dates can be missed… <br/> But people like you can never be forgotten 💖"
            </p>
            <p className="text-white/40 pt-4 text-base">
              Belated Happy Birthday Renu ✨
            </p>
          </motion.div>
        </div>
      </AnimatedSection>
    </section>

    {/* Final Screen */}
    <section className="section-full relative">
      <AnimatedSection className="max-w-2xl mx-auto space-y-6">
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-2xl text-white/40"
        >
          Final reminder… 😏
        </motion.p>
        <div className="space-y-2">
          <p className="text-3xl md:text-5xl font-medium gradient-text-accent">Belated party pending 😏🎉</p>
          <p className="text-lg text-white/30 italic">Celebration not over yet 😌✨</p>
        </div>
        <motion.p
          animate={{ 
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.05, 1],
            textShadow: ["0 0 0px rgba(249,168,212,0)", "0 0 20px rgba(249,168,212,0.4)", "0 0 0px rgba(249,168,212,0)"]
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-2xl md:text-3xl font-medium gradient-text-accent pt-10 drop-shadow-sm"
        >
          Stay with us… always 💖
        </motion.p>
        <p className="text-white/10 text-xs mt-12 text-center">
          Made with ❤️ by your best friends
        </p>
      </AnimatedSection>

    </section>

  </>
);

export default FinalSection;
