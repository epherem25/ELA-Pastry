import React from 'react';
import { Phone, Send, Instagram, Music2, ArrowUpRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const contactMethods = [
    {
      name: 'Phone Direct',
      value: '0913 034 492',
      actionText: 'Call Atelier',
      href: 'tel:0913034492',
      icon: Phone,
      color: 'bg-[#4A2E24] text-white hover:bg-[#38221b]',
    },
    {
      name: 'Telegram Atelier',
      value: '@ellapastry16',
      actionText: 'Send Telegram',
      href: 'https://t.me/ellapastry16',
      icon: Send,
      color: 'bg-[#C89B5E] text-white hover:bg-[#b08449]',
    },
    {
      name: 'Instagram',
      value: '@ella_pastry16',
      actionText: 'Explore Instagram',
      href: 'https://www.instagram.com/ella_pastry16',
      icon: Instagram,
      color: 'glass-panel text-[#4A2E24] hover:bg-[#E7D8C8]/50',
    },
    {
      name: 'TikTok',
      value: '@ellapastry16',
      actionText: 'Watch Videos',
      href: 'https://tiktok.com/@ellapastry16',
      icon: Music2,
      color: 'glass-panel text-[#4A2E24] hover:bg-[#E7D8C8]/50',
    },
  ];

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#FCFAF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#C89B5E] block mb-3">
            Inquiries & Reservations
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#4A2E24] tracking-tight">
            Connect With Us
          </h2>
          <p className="text-sm sm:text-base text-[#2C2C2C]/80 font-light mt-4">
            Directly reach our master atelier via telephone or messenger for private consultations and custom commissions.
          </p>
          <div className="w-16 h-px bg-[#C89B5E] mx-auto mt-6" />
        </div>

        {/* Contact Glass Cards Grid (No Form) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {contactMethods.map((method) => {
            const IconComp = method.icon;
            return (
              <a
                key={method.name}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : '_self'}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
                className={`group p-8 rounded-2xl border border-[#C89B5E]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between space-y-8 ${method.color}`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full border border-current/30 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>

                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] opacity-75 mb-1">
                    {method.name}
                  </span>
                  <p className="font-serif-luxury text-xl font-medium tracking-wide">
                    {method.value}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold pt-4 border-t border-current/20">
                  <span>{method.actionText}</span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Studio Location Note */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C89B5E] font-medium">
            Custom Cake Consultations | By Appointment Only
          </p>
        </div>

      </div>
    </section>
  );
};
