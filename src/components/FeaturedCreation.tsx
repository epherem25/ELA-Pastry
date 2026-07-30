import React, { useState } from 'react';
import { FEATURED_CAKE_IMAGE } from '../data/cakes';
import { Sparkles, Phone, Send } from 'lucide-react';

export const FeaturedCreation: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section id="featured" className="py-20 lg:py-32 bg-[#FCFAF7] relative overflow-hidden border-t border-[#C89B5E]/15">
      {/* Background Subtle Accent Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-[#C89B5E]/30 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#C89B5E] block mb-3">
            Bespoke Masterpiece
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#4A2E24] tracking-tight">
            The Featured Creation
          </h2>
          <div className="w-16 h-px bg-[#C89B5E] mx-auto mt-4" />
        </div>

        {/* Full-width Luxury Showcase Card */}
        <div className="relative rounded-3xl overflow-hidden bg-[#4A2E24] text-white shadow-2xl border border-[#C89B5E]/30 grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Image Container (Left / Top on mobile) */}
          <div className="lg:col-span-7 relative h-[380px] sm:h-[480px] lg:h-[600px] overflow-hidden group bg-[#3B231A]">
            {!isLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center skeleton-shimmer border-r border-[#C89B5E]/20">
                <div className="w-12 h-12 rounded-full border border-[#C89B5E]/40 bg-[#4A2E24]/80 backdrop-blur-md flex items-center justify-center shadow-lg animate-pulse">
                  <Sparkles className="w-5 h-5 text-[#C89B5E] animate-spin" style={{ animationDuration: '6s' }} />
                </div>
              </div>
            )}

            <img
              src={FEATURED_CAKE_IMAGE}
              alt="Signature Dark Chocolate Velvet Luxury Cake with Hand-Painted Gold Glaze"
              referrerPolicy="no-referrer"
              onLoad={() => setIsLoaded(true)}
              onError={() => setIsLoaded(true)}
              className={`w-full h-full object-cover object-center transform transition-all duration-1000 group-hover:scale-105 ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/60 via-transparent to-transparent pointer-events-none" />
            
            {/* Corner Badge - Top Right on Mobile to avoid hiding cake top, Top Left on Desktop */}
            <div className="absolute top-3 right-3 sm:top-6 sm:left-6 sm:right-auto glass-panel-dark px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#E7D8C8]/30 text-[10px] sm:text-xs font-medium uppercase tracking-widest text-[#E7D8C8] flex items-center gap-1.5 sm:gap-2 shadow-lg z-10">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C89B5E]" />
              <span>CUSTOM DESIGNED CAKE</span>
            </div>
          </div>

          {/* Details & Copy Container (Right / Bottom on mobile) */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#E7D8C8]/80">
              HANDCRAFTED PRECISION
            </span>

            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#FCFAF7] font-light leading-tight">
              Dr. Hana’s Medical Graduation Gateau
            </h3>

            <p className="text-sm sm:text-base text-[#FCFAF7]/90 font-light leading-relaxed">
              Custom-designed to honor a medical milestone, this elegant graduation cake features a sleek white lab coat finish, personalized "Dr Hana" badge, gold buttons, and a signature heartbeat line. Topped with a traditional graduation cap and accented with edible prescription pills, medicine bottle, and syringe.
            </p>

            <div className="pt-4 border-t border-[#E7D8C8]/15 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#E7D8C8]/60 font-medium">Texture & Finish</span>
                <span className="font-serif-luxury text-base sm:text-lg text-[#E7D8C8]">Sleek White Lab Coat</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#E7D8C8]/60 font-medium">Theme & Accents</span>
                <span className="font-serif-luxury text-base sm:text-lg text-[#E7D8C8]">Medical Cap & Gold Buttons</span>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
              <a
                href="tel:0913034492"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-[#C89B5E] text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-[#b08449] shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>INQUIRE BY PHONE</span>
              </a>

              <a
                href="https://t.me/ellapastry16"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-[#E7D8C8]/40 text-[#E7D8C8] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-[#E7D8C8]/10"
              >
                <Send className="w-4 h-4" />
                <span>TELEGRAM STUDIO</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

