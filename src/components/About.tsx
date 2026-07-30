import React from 'react';
import { Clock, Award, Heart } from 'lucide-react';
import { Logo } from './Logo';

export const About: React.FC = () => {
  const cards = [
    {
      title: 'Fresh Daily',
      description: 'Baked to order with meticulous timing for delicate moisture and peak flavor profiles.',
      icon: Clock,
    },
    {
      title: 'Premium Ingredients',
      description: 'Sourced from Madagascar vanilla bean, Valrhona dark chocolate, to local organic botanicals.',
      icon: Award,
    },
    {
      title: 'Made With Love',
      description: 'Every tier is sculpted by master pastry artisans with uncompromising devotion to detail.',
      icon: Heart,
    },
  ];

  return (
    <section id="about" className="py-24 lg:py-36 bg-gradient-to-b from-[#FCFAF7] via-[#F8F4EE] to-[#FCFAF7] relative overflow-hidden">
      
      {/* Delicate Ambient Background Accent */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Minimal Headline & Body */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-20 flex flex-col items-center">
          <Logo size="lg" showText={false} className="mb-2" />

          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#C89B5E]">
            Our Philosophy
          </span>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#4A2E24] tracking-tight">
            The Art of Sweetness
          </h2>

          <div className="w-16 h-px bg-[#C89B5E] mx-auto my-6" />

          <p className="text-base sm:text-lg text-[#2C2C2C]/85 font-light leading-relaxed">
            Every cake is handcrafted using premium ingredients with exceptional attention to detail, creating memorable centerpieces for life's most meaningful celebrations.
          </p>
        </div>

        {/* Three Elegant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.title}
                className="group glass-panel p-8 sm:p-10 rounded-2xl border border-[#C89B5E]/20 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-[#C89B5E]/50 flex flex-col items-center text-center relative overflow-hidden"
              >
                {/* Accent Gold Corner Ornament */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#C89B5E]/10 to-transparent rounded-bl-full pointer-events-none" />

                {/* Icon Badge */}
                <div className="w-14 h-14 rounded-full border border-[#C89B5E]/40 bg-[#FCFAF7] flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#4A2E24] group-hover:border-[#4A2E24] transition-colors duration-500">
                  <IconComponent className="w-6 h-6 text-[#C89B5E] group-hover:text-white transition-colors duration-500" />
                </div>

                <h3 className="font-serif-luxury text-2xl text-[#4A2E24] font-medium mb-3">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#2C2C2C]/70 font-light leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
