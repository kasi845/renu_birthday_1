import { useState, useEffect } from "react";
import StarsBackground from "@/components/StarsBackground";
import LightStreaks from "@/components/LightStreaks";
import FloatingParticles from "@/components/FloatingParticles";
import CursorGlow from "@/components/CursorGlow";
import MusicPlayer from "@/components/birthday/MusicPlayer";
import LoadingScreen from "@/components/birthday/LoadingScreen";
import HeroSection from "@/components/birthday/HeroSection";
import IntroSection from "@/components/birthday/IntroSection";
import CRSection from "@/components/birthday/CRSection";
import FunSection from "@/components/birthday/FunSection";
import ExamSection from "@/components/birthday/ExamSection";
import LabSection from "@/components/birthday/LabSection";
import HeartMessage from "@/components/birthday/HeartMessage";
import GallerySection from "@/components/birthday/GallerySection";
import PartyGame from "@/components/birthday/PartyGame";
import FinalSection from "@/components/birthday/FinalSection";
import BrandBadge from "@/components/BrandBadge";
import WelcomePopup from "@/components/birthday/WelcomePopup";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleDblClick = (e: MouseEvent) => {
      // Only show secret if clicking on the background/stars (not cards or buttons)
      if ((e.target as HTMLElement).tagName === "DIV" && !((e.target as HTMLElement).closest(".pointer-events-auto"))) {
        alert("You found a secret 😌💖\n\nYou are truly special!");
      }
    };
    window.addEventListener("dblclick", handleDblClick);
    return () => window.removeEventListener("dblclick", handleDblClick);
  }, []);


  return (

    <div className="relative overflow-x-hidden" style={{ background: "#0B0F1A" }}>
      <WelcomePopup />
      <StarsBackground />
      <LightStreaks />
      <CursorGlow />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <FloatingParticles />
          <MusicPlayer />
          <div className="relative z-10">
            <HeroSection />
            <IntroSection />
            <CRSection />
            <FunSection />
            <ExamSection />
            <LabSection />
            <HeartMessage />
            <GallerySection />
            <PartyGame />
            <FinalSection />
          </div>
          <BrandBadge />
        </>
      )}
    </div>
  );
};

export default Index;
