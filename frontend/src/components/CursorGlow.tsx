import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
}

const CursorGlow = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const posRef = useRef({ x: -100, y: -100 });
  const particlesRef = useRef<Particle[]>([]);
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseRef.current = { x: clientX, y: clientY };
      if (!visible) setVisible(true);

      // Even more premium: fewer hearts, more purposeful drift
      if (Math.random() > 0.94) {
        particlesRef.current.push({
          x: clientX,
          y: clientY,
          size: Math.random() * 8 + 4, // Smaller size for elegance
          speedY: Math.random() * 0.8 + 0.4, // Slower fall
          speedX: (Math.random() - 0.5) * 0.6,
          opacity: 0.3, // Lower initial opacity for premium feel
          life: 1,
        });
      }
    };

    const handleMouseLeave = () => setVisible(false);

    const animate = () => {
      const mouse = mouseRef.current;
      const pos = posRef.current;

      // The requested ultra-smooth trailing math
      pos.x += (mouse.x - pos.x) * 0.15;
      pos.y += (mouse.y - pos.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`;
      }

      // Draw particle system
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.speedY; // Falling effect
        p.x += p.speedX; // Slight drift
        p.opacity -= 0.005; // Fade out even slower
        p.life -= 0.005;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "#F9A8D4";
        ctx.font = `${p.size}px serif`;
        ctx.fillText("💖", p.x, p.y);
      }

      rafRef.current = requestAnimationFrame(animate);
    };


    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  // Disable on mobile/touch for performance
  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-2 h-2 rounded-full transition-opacity duration-300"
        style={{
          opacity: visible ? 1 : 0,
          background: "rgba(255, 255, 255, 0.8)",
          boxShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
          willChange: "transform",
        }}
      />
    </>
  );
};

export default CursorGlow;


