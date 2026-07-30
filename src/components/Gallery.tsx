import React, { useState } from 'react';
import { GALLERY_CAKES, CakeImage } from '../data/cakes';
import { Lightbox } from './Lightbox';
import { Sparkles, RefreshCw } from 'lucide-react';

interface GalleryCardProps {
  cake: CakeImage;
  originalIndex: number;
  onSelect: (index: number) => void;
  isInitialFetching?: boolean;
}

const GalleryCard: React.FC<GalleryCardProps> = ({
  cake,
  originalIndex,
  onSelect,
  isInitialFetching = false,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showSkeleton = isInitialFetching || !isLoaded;

  return (
    <div
      onClick={() => onSelect(originalIndex)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#F5EFE8] border border-[#C89B5E]/20 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:border-[#C89B5E]/60 focus:outline-none focus:ring-2 focus:ring-[#C89B5E]"
      tabIndex={0}
      role="button"
      aria-label={`View full photography for ${cake.alt}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(originalIndex);
        }
      }}
    >
      {/* Cake Photography Container */}
      <div className={`w-full ${cake.heightClass} relative overflow-hidden bg-[#F5EFE8]`}>
        
        {/* Sophisticated Gold Skeleton Loader */}
        {showSkeleton && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F7F2EB] skeleton-shimmer border border-[#C89B5E]/10 transition-opacity duration-500">
            {/* Elegant Monogram & Shimmer Motif */}
            <div className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="w-12 h-12 rounded-full border border-[#C89B5E]/30 bg-[#FCFAF7]/80 backdrop-blur-md flex items-center justify-center shadow-sm animate-pulse">
                <Sparkles className="w-5 h-5 text-[#C89B5E] animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div className="space-y-1.5 w-24">
                <div className="h-2 rounded-full bg-[#C89B5E]/25 w-full animate-pulse" />
                <div className="h-1.5 rounded-full bg-[#C89B5E]/15 w-2/3 mx-auto animate-pulse" />
              </div>
            </div>

            {/* Corner Decorative Accents */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#C89B5E]/30" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#C89B5E]/30" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#C89B5E]/30" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#C89B5E]/30" />
          </div>
        )}

        {/* Real Image with Smooth Fade & Scale Transition */}
        <img
          src={cake.src}
          alt={cake.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            setIsLoaded(true);
          }}
          className={`w-full h-full object-cover object-center transition-all duration-1000 ease-out group-hover:scale-110 ${
            isLoaded && !isInitialFetching
              ? 'opacity-100 scale-100 filter-none'
              : 'opacity-0 scale-105 blur-sm'
          }`}
        />

        {/* Fallback Display if Image Fails */}
        {hasError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-[#F7F2EB] border border-[#C89B5E]/20">
            <Sparkles className="w-8 h-8 text-[#C89B5E] mb-2" />
            <p className="font-serif-luxury text-sm text-[#4A2E24] font-medium">Bespoke Creation</p>
            <p className="text-[11px] text-[#4A2E24]/60 mt-1 max-w-[180px] line-clamp-2">{cake.alt}</p>
          </div>
        )}

        {/* Subtle Ambient Vignette Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A2E24]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
        
        {/* Luxury Shimmer Border on Hover */}
        <div className="absolute inset-0 border border-[#C89B5E]/0 group-hover:border-[#C89B5E]/60 rounded-2xl transition-colors duration-500 pointer-events-none z-20" />
      </div>
    </div>
  );
};

export const Gallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isSimulatingRefresh, setIsSimulatingRefresh] = useState(false);

  // Function to simulate dynamic content fetching/refreshing to showcase smooth transition
  const triggerRefresh = () => {
    setIsSimulatingRefresh(true);
    setTimeout(() => {
      setIsSimulatingRefresh(false);
    }, 900);
  };

  // Group images into masonry columns for perfect layout balancing
  const columns = [[], [], []] as CakeImage[][];
  GALLERY_CAKES.forEach((cake, index) => {
    columns[index % 3].push(cake);
  });

  return (
    <section id="gallery" className="py-24 lg:py-36 bg-[#FCFAF7] relative overflow-hidden">
      
      {/* Background Section Accent */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#E7D8C8]/30 border border-[#C89B5E]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B5E]" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#8C6239]">
              EXCLUSIVE PASTRY PORTFOLIO
            </span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#4A2E24] tracking-tight">
            The Gallery
          </h2>
          <div className="w-16 h-px bg-[#C89B5E] mx-auto mt-4" />

          {/* Refresh/Simulate Fetch Button */}
          <div className="mt-6 flex items-center justify-center">
            <button
              onClick={triggerRefresh}
              disabled={isSimulatingRefresh}
              className="inline-flex items-center gap-2 text-xs font-sans-luxury tracking-widest uppercase text-[#8C6239] hover:text-[#4A2E24] transition-colors duration-300 py-1.5 px-4 rounded-full border border-[#C89B5E]/30 hover:border-[#C89B5E]/70 bg-[#FCFAF7] shadow-sm hover:shadow active:scale-95 disabled:opacity-50"
              title="Simulate refreshing gallery portfolio data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingRefresh ? 'animate-spin text-[#C89B5E]' : ''}`} />
              <span>{isSimulatingRefresh ? 'Fetching Portfolio...' : 'REFRESH PORTFOLIO'}</span>
            </button>
          </div>
        </div>

        {/* Pinterest-Inspired Luxury Masonry Grid with Skeleton Loading Transitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {columns.map((col, colIdx) => (
            <div key={`col-${colIdx}`} className="flex flex-col gap-6 sm:gap-8">
              {col.map((cake) => {
                const originalIndex = GALLERY_CAKES.findIndex((c) => c.id === cake.id);
                return (
                  <GalleryCard
                    key={cake.id}
                    cake={cake}
                    originalIndex={originalIndex}
                    onSelect={(index) => setSelectedImageIndex(index)}
                    isInitialFetching={isSimulatingRefresh}
                  />
                );
              })}
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        images={GALLERY_CAKES}
        selectedIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onNavigate={(newIndex) => setSelectedImageIndex(newIndex)}
      />
    </section>
  );
};

