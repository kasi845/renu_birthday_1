import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";


const photos = [
  { src: "/WhatsApp Image 2026-03-27 at 10.54.57 AM.jpeg", caption: "Sweetest Day 💖" },
  { src: "/WhatsApp Image 2026-03-27 at 10.54.58 AM.jpeg", caption: "College Life 💻" },
  { src: "/WhatsApp Image 2026-03-27 at 10.54.58 AM (1).jpeg", caption: "Pure Joy 😂" },
  { src: "/WhatsApp Image 2026-03-27 at 10.54.58 AM (2).jpeg", caption: "Magic Moments ✨" },
  { src: "/WhatsApp Image 2026-03-27 at 10.54.59 AM.jpeg", caption: "The Squad 🔥" },
];

const CircularPhoto = ({ photo, index, total, rotation }: { photo: typeof photos[0], index: number, total: number, rotation: number }) => {
  const angle = (index / total) * Math.PI * 2;
  const radius = typeof window !== 'undefined' && window.innerWidth > 768 ? 500 : 180;
  
  const x = Math.sin(angle + rotation) * radius;
  const z = Math.cos(angle + rotation) * radius;
  const scale = (z + radius) / (radius * 2); 
  
  return (
    <div 
      className="absolute left-1/2 top-1/2 cursor-default group pointer-events-auto will-change-transform"
      onDoubleClick={(e) => e.stopPropagation()}
      style={{

        transform: `translate3d(calc(-50% + ${x}px), -50%, ${z}px) scale(${0.4 + scale * 0.6})`,
        zIndex: Math.round(z + radius),
        opacity: 0.2 + scale * 0.8,
      }}
    >
      <div className="relative w-40 h-40 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_50px_rgba(249,168,212,0.15)] group-hover:border-accent group-hover:shadow-[0_0_70px_rgba(249,168,212,0.4)] transition-shadow duration-500">

        <img 
          src={photo.src} 
          alt={photo.caption} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 md:pb-14">
          <p className="text-white text-[10px] md:text-sm font-bold px-4 text-center drop-shadow-md uppercase tracking-widest">
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
};



const GallerySection = () => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let handle = requestAnimationFrame(function animate(time) {
      setRotation(time * 0.00025); // Controlled cinematic speed
      handle = requestAnimationFrame(animate);
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  return (
    <section className="relative overflow-hidden py-32 min-h-screen flex flex-col items-center justify-center">
      {/* Dynamic background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] rounded-full pointer-events-none opacity-30 blur-[120px]" style={{
        background: "radial-gradient(circle, rgba(196,181,253,0.15) 0%, rgba(249,168,212,0.1) 40%, transparent 70%)"
      }} />

      <AnimatedSection className="relative z-10 w-full text-center space-y-6 mb-24 md:mb-32">
        <div className="inline-block px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.3em] text-white/40 uppercase">
           Memories in Motion
        </div>
        <h2 className="text-5xl md:text-9xl font-medium tracking-tighter leading-none">
          Precious <span className="font-serif italic gradient-text-accent">Circles</span>
        </h2>
        <p className="text-white/40 max-w-lg mx-auto text-sm md:text-base font-medium">
          Step into our shared history. <br className="hidden md:block" /> Click any memory to bring it to life. ✨
        </p>
      </AnimatedSection>

      {/* The 3D Carousel Container */}
      <div className="relative w-full h-[500px] md:h-[700px] perspective-3000 preserve-3d mt-10">
        {photos.map((photo, i) => (
          <CircularPhoto 
            key={i} 
            photo={photo} 
            index={i} 
            total={photos.length} 
            rotation={rotation} 
          />
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
