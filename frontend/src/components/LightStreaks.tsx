import { motion } from "framer-motion";

const streaks = [
  { left: "10%", delay: 0, color: "rgba(196,181,253,0.06)" },
  { left: "30%", delay: 2, color: "rgba(249,168,212,0.05)" },
  { left: "55%", delay: 4, color: "rgba(147,197,253,0.04)" },
  { left: "75%", delay: 1, color: "rgba(196,181,253,0.05)" },
  { left: "90%", delay: 3, color: "rgba(249,168,212,0.04)" },
];

const LightStreaks = () => (
  <div className="fixed inset-0 pointer-events-none z-[0] overflow-hidden">
    {streaks.map((s, i) => (
      <motion.div
        key={i}
        className="absolute top-0 h-full"
        style={{
          left: s.left,
          width: "2px",
          background: `linear-gradient(to bottom, transparent, ${s.color}, transparent)`,
        }}
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{
          duration: 6,
          delay: s.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default LightStreaks;
