import React, { useEffect, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CakeImage } from '../data/cakes';

interface LightboxProps {
  images: CakeImage[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  selectedIndex,
  onClose,
  onNavigate,
}) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isOpen = selectedIndex !== null;
  const currentImage = selectedIndex !== null ? images[selectedIndex] : null;

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        if (selectedIndex !== null) {
          const nextIndex = (selectedIndex - 1 + images.length) % images.length;
          onNavigate(nextIndex);
        }
      } else if (e.key === 'ArrowRight') {
        if (selectedIndex !== null) {
          const nextIndex = (selectedIndex + 1) % images.length;
          onNavigate(nextIndex);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, selectedIndex, images, onClose, onNavigate]);

  // Touch swipe support
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (selectedIndex !== null) {
      if (isLeftSwipe) {
        onNavigate((selectedIndex + 1) % images.length);
      } else if (isRightSwipe) {
        onNavigate((selectedIndex - 1 + images.length) % images.length);
      }
    }
  };

  if (!isOpen || !currentImage) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2C2C]/95 backdrop-blur-2xl transition-opacity duration-300 p-4 sm:p-8 select-none"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      aria-modal="true"
      role="dialog"
      aria-label="Cake Photography Lightbox"
    >
      {/* Top Bar: Counter & Close Button */}
      <div
        className="absolute top-6 inset-x-6 sm:inset-x-12 flex items-center justify-between text-white z-20 pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-panel-dark px-4 py-1.5 rounded-full text-xs tracking-[0.25em] font-serif-luxury text-[#E7D8C8]">
          {String((selectedIndex ?? 0) + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#C89B5E]"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Buttons (Desktop) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (selectedIndex !== null) {
            onNavigate((selectedIndex - 1 + images.length) % images.length);
          }
        }}
        className="hidden sm:flex absolute left-6 sm:left-10 p-4 rounded-full bg-black/40 hover:bg-[#C89B5E] text-white transition-all duration-300 z-20 focus:outline-none focus:ring-2 focus:ring-[#C89B5E] pointer-events-auto"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (selectedIndex !== null) {
            onNavigate((selectedIndex + 1) % images.length);
          }
        }}
        className="hidden sm:flex absolute right-6 sm:right-10 p-4 rounded-full bg-black/40 hover:bg-[#C89B5E] text-white transition-all duration-300 z-20 focus:outline-none focus:ring-2 focus:ring-[#C89B5E] pointer-events-auto"
        aria-label="Next Image"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Center Image Container */}
      <div
        className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center p-2 pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          referrerPolicy="no-referrer"
          className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl border border-white/10 transition-transform duration-300"
        />
      </div>

      {/* Swipe Hint for Mobile */}
      <div className="sm:hidden absolute bottom-6 inset-x-0 text-center text-[#E7D8C8]/60 text-[10px] uppercase tracking-[0.2em] pointer-events-none">
        Swipe left or right to navigate
      </div>
    </div>
  );
};
