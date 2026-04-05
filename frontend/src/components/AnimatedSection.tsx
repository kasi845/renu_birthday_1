import { motion } from "framer-motion";
import { ReactNode, useRef } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const AnimatedSection = ({ children, className = "", delay = 0 }: Props) => {
  const lastPlayedRef = useRef(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
      }}
      onViewportEnter={() => {
        const now = Date.now();
        if (now - lastPlayedRef.current > 800) {
          new Audio("/whoosh.mp3").play().catch(() => {});
          lastPlayedRef.current = now;
        }
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};


export default AnimatedSection;
