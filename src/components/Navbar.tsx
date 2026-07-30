import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Send } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 bg-[#FCFAF7]/85 backdrop-blur-md border-b border-[#C89B5E]/20 shadow-sm'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo Left */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center focus:outline-none focus:ring-2 focus:ring-[#C89B5E] focus:ring-offset-2 rounded-xl p-1"
          aria-label="Ella Pastry Home"
        >
          <Logo size="md" showText={true} />
        </a>

        {/* Desktop Navigation Right */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 py-1 ${
                      isActive
                        ? 'text-[#4A2E24] font-semibold'
                        : 'text-[#2C2C2C]/70 hover:text-[#4A2E24]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C89B5E] rounded-full transition-all duration-300" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="h-4 w-px bg-[#C89B5E]/30" />

          {/* Quick Telegram Button */}
          <a
            href="https://t.me/ellapastry16"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#C89B5E]/40 bg-[#FCFAF7]/50 hover:bg-[#C89B5E] hover:text-white text-[#4A2E24] text-xs uppercase tracking-widest font-medium transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Contact on Telegram"
          >
            <Send className="w-3.5 h-3.5 text-[#C89B5E] group-hover:text-white" />
            <span>Telegram</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-full border border-[#C89B5E]/30 text-[#4A2E24] hover:bg-[#E7D8C8]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C89B5E]"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[70px] bg-[#FCFAF7]/95 backdrop-blur-xl border-b border-[#C89B5E]/20 shadow-2xl py-8 px-8 transition-all duration-300">
          <ul className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-serif-luxury text-2xl tracking-[0.15em] text-[#4A2E24] hover:text-[#C89B5E] transition-colors block py-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[#C89B5E]/20 flex flex-col gap-3">
            <a
              href="tel:0913034492"
              className="flex items-center justify-center gap-3 w-full py-3 rounded-full bg-[#4A2E24] text-white text-xs uppercase tracking-[0.2em] font-medium shadow-md"
            >
              <Phone className="w-4 h-4 text-[#C89B5E]" />
              <span>Call Now</span>
            </a>
            <a
              href="https://t.me/ellapastry16"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-3 rounded-full border border-[#C89B5E] text-[#4A2E24] text-xs uppercase tracking-[0.2em] font-medium"
            >
              <Send className="w-4 h-4 text-[#C89B5E]" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
