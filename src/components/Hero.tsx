import React, { useState, useEffect, useRef } from 'react';
import { Phone, Send, Sparkles } from 'lucide-react';
import { HERO_CAKE_IMAGE } from '../data/cakes';
import { GoldParticles } from './GoldParticles';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Compute 3D tilt angles based on mouse offset
  const rotateX = mousePos.y * -14; // Max 7 deg tilt
  const rotateY = mousePos.x * 14;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 lg:py-32 overflow-hidden bg-gradient-to-b from-[#FCFAF7] via-[#FCFAF7] to-[#F5EFE6]"
    >
      {/* Gold Ambient Dust Particles */}
      <GoldParticles />

      {/* Subtle Background Glow Spheres */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full bg-gradient-to-tr from-[#E7D8C8]/20 via-[#C89B5E]/15 to-transparent blur-3xl pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 30}px), calc(-50% + ${mousePos.y * 30}px))`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-160px)]">
        {/* Left Column: Headline & Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
          
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C89B5E]/30 bg-[#FCFAF7]/80 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B5E]" />
            <span className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.25em] text-[#4A2E24]">
              HIGH-END PASTRY STUDIO
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light text-[#2C2C2C] leading-[1.08] tracking-tight">
            Luxury Cakes Crafted <br />
            <span className="italic font-normal text-[#4A2E24] relative inline-block">
              For Every Celebration
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C89B5E] to-transparent opacity-60" />
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-[#2C2C2C]/80 font-light leading-relaxed max-w-xl">
            Handcrafted premium cakes for birthdays, weddings, graduations, anniversaries, and every unforgettable moment.
          </p>

          {/* Buttons: Call Now & Telegram */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
            <a
              href="tel:0913034492"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#4A2E24] text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-[#321e17] gold-glow hover:gold-glow-lg w-full sm:w-auto text-center"
            >
              <Phone className="w-4 h-4 text-[#C89B5E] transition-transform duration-300 group-hover:rotate-12" />
              <span>CALL NOW</span>
            </a>

            <a
              href="https://t.me/ellapastry16"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-[#C89B5E]/50 bg-[#FCFAF7]/70 backdrop-blur-md text-[#4A2E24] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-[#C89B5E] hover:text-white hover:border-[#C89B5E] w-full sm:w-auto text-center"
            >
              <Send className="w-4 h-4 text-[#C89B5E] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
              <span>TELEGRAM</span>
            </a>
          </div>

          {/* Subtle Feature Badges */}
          <div className="pt-6 border-t border-[#C89B5E]/20 grid grid-cols-3 gap-6 w-full max-w-md">
            <div>
              <p className="font-serif-luxury text-xl sm:text-2xl text-[#4A2E24]">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-[#2C2C2C]/60 font-medium">Bespoke Design</p>
            </div>
            <div>
              <p className="font-serif-luxury text-xl sm:text-2xl text-[#4A2E24]">Artisanal</p>
              <p className="text-[10px] uppercase tracking-wider text-[#2C2C2C]/60 font-medium">Fine Pastry</p>
            </div>
            <div>
              <p className="font-serif-luxury text-xl sm:text-2xl text-[#4A2E24]">Organic</p>
              <p className="text-[10px] uppercase tracking-wider text-[#2C2C2C]/60 font-medium">Gold Leaf & Flavors</p>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Floating Cake Showcase */}
        <div className="lg:col-span-5 flex justify-center items-center relative tilt-perspective py-8">
          
          {/* Ambient Lighting Glow Behind Floating Cake */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#C89B5E]/20 blur-3xl -z-10 animate-pulse pointer-events-none" />

          {/* Interactive Floating Cake Container */}
          <div
            className="relative w-full max-w-md aspect-[4/5] sm:aspect-[3/4] transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Subtle Floating Animation Wrapper */}
            <div className="w-full h-full animate-[float_6s_ease-in-out_infinite] relative">
              
              {/* Pedestal Shadow Effect */}
              <div
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/15 rounded-full blur-xl transition-transform duration-500"
                style={{
                  transform: `translateX(-50%) scale(${1 - mousePos.y * 0.2})`,
                }}
              />

              {/* Glass Frame Card holding the Cake Image */}
              <div className="w-full h-full rounded-2xl overflow-hidden border border-[#C89B5E]/30 bg-gradient-to-b from-[#FCFAF7]/90 to-[#E7D8C8]/40 backdrop-blur-sm p-3 sm:p-4 shadow-2xl relative group">
                <div className="w-full h-full rounded-xl overflow-hidden relative">
                  <img
                    src={HERO_CAKE_IMAGE}
                    alt="Bespoke Luxury Centerpiece Cake by ELA Pastry"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle Light Reflection Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#4A2E24]/20 via-transparent to-white/20 pointer-events-none" />
                </div>

                {/* Floating Emblem Tag */}
                <div
                  className="absolute bottom-6 right-6 glass-panel px-4 py-2 rounded-full border border-[#C89B5E]/40 shadow-lg flex items-center gap-2"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#C89B5E] animate-ping" />
                  <span className="font-serif-luxury text-xs text-[#4A2E24] font-semibold tracking-widest uppercase">
                    SIGNATURE STUDIO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Floating animation Keyframe definition */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-16px) rotate(0.8deg);
          }
        }
      `}</style>
    </section>
  );
};
