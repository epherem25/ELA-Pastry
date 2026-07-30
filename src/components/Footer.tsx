import React from 'react';
import { Phone, Send, Instagram, Music2, ArrowUp } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4A2E24] text-[#FCFAF7] pt-20 pb-12 relative overflow-hidden border-t border-[#C89B5E]/30">
      
      {/* Background Subtle Shimmer Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C89B5E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Footer Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
          
          {/* Large Logo & Tagline Left */}
          <div className="flex flex-col items-center lg:items-start gap-3">
            <Logo variant="dark" size="lg" />
            <p className="text-xs sm:text-sm text-[#E7D8C8]/80 font-light max-w-sm mt-2">
              Artisanal luxury cakes crafted for life's most unforgettable celebrations.
            </p>
          </div>

          {/* Center Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-xs uppercase tracking-[0.2em] font-medium text-[#E7D8C8]">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Social Icons & Phone Right */}
          <div className="flex flex-col items-center lg:items-end gap-4">
            <a
              href="tel:0913034492"
              className="flex items-center gap-2 text-sm font-serif-luxury text-[#E7D8C8] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C89B5E]" />
              <span>0913 034 492</span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/ella_pastry16"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E7D8C8]/20 flex items-center justify-center hover:bg-[#C89B5E] hover:border-[#C89B5E] text-[#E7D8C8] hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com/@ellapastry16"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E7D8C8]/20 flex items-center justify-center hover:bg-[#C89B5E] hover:border-[#C89B5E] text-[#E7D8C8] hover:text-white transition-all duration-300"
                aria-label="TikTok"
              >
                <Music2 className="w-4 h-4" />
              </a>
              <a
                href="https://t.me/ellapastry16"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E7D8C8]/20 flex items-center justify-center hover:bg-[#C89B5E] hover:border-[#C89B5E] text-[#E7D8C8] hover:text-white transition-all duration-300"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Metallic Gold Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C89B5E]/40 to-transparent my-10" />

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E7D8C8]/60 uppercase tracking-widest font-light">
          <p>© {new Date().getFullYear()} ELA Pastry. All rights reserved.</p>
          
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#C89B5E] transition-colors focus:outline-none"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
