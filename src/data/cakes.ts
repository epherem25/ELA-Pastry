// All images dynamically loaded from src/assets/images
const imageModules = import.meta.glob<string>('../assets/images/*', {
  eager: true,
  import: 'default',
});

function findUserAsset(candidates: string[], fallbackPattern?: RegExp, defaultUrl?: string): string {
  const keys = Object.keys(imageModules);

  // 1. High priority: Check for exact or clean name match (ignoring case, hyphens, underscores)
  for (const candidate of candidates) {
    const targetLower = candidate.toLowerCase();
    const cleanTarget = targetLower.replace(/[-_]/g, '');

    const match = keys.find((k) => {
      const filename = k.split('/').pop() || '';
      const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.')) || filename;
      const cleanName = nameWithoutExt.toLowerCase().replace(/[-_]/g, '');

      return cleanName === cleanTarget || filename.toLowerCase() === targetLower;
    });

    if (match && imageModules[match]) {
      return imageModules[match];
    }
  }

  // 2. Medium priority: Check if filename contains the candidate substring
  for (const candidate of candidates) {
    const targetLower = candidate.toLowerCase();
    const match = keys.find((k) => {
      const filename = (k.split('/').pop() || '').toLowerCase();
      return filename.includes(targetLower);
    });

    if (match && imageModules[match]) {
      return imageModules[match];
    }
  }

  // 3. Low priority: Pattern match for generated legacy fallbacks
  if (fallbackPattern) {
    const match = keys.find((k) => fallbackPattern.test(k));
    if (match && imageModules[match]) {
      return imageModules[match];
    }
  }

  // 4. Default fallback URL
  return defaultUrl || '';
}

// Fallback high-resolution images
const DEFAULT_HERO = 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?q=80&w=1200&auto=format&fit=crop';
const DEFAULT_FEATURED = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop';

// Hero image: matches 'Hero', 'hero', 'hero_cake'
export const HERO_CAKE_IMAGE = findUserAsset(['Hero', 'hero'], /hero_luxury_cake/, DEFAULT_HERO);

// Featured image: matches 'feature', 'featured', 'feature_cake', 'featured_cake'
export const FEATURED_CAKE_IMAGE = findUserAsset(['feature', 'featured', 'feature_cake', 'featured_cake'], /featured_creation_cake/, DEFAULT_FEATURED);

export interface CakeImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: 'aspect-[3/4]' | 'aspect-[4/5]' | 'aspect-[1/1]' | 'aspect-[2/3]' | 'aspect-[16/9]' | 'aspect-[4/3]';
  heightClass: string;
}

export const GALLERY_CAKES: CakeImage[] = [
  {
    id: 'cake-1',
    // GAL_1 image binding
    src: findUserAsset(['GAL_1', 'GAL1', 'gal_1', 'gal1'], /gallery_cake_wedding/, 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Bespoke 4-Tier Ivory Wedding Cake with Gold Filigree and Sugar Orchids',
    aspectRatio: 'aspect-[3/4]',
    heightClass: 'h-[420px] md:h-[500px]',
  },
  {
    id: 'cake-2',
    // GAL_2 image binding
    src: findUserAsset(['GAL_2', 'GAL2', 'gal_2', 'gal2'], undefined, 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Artisanal White Velvet Cake with Edible Gold Leaf and Botanical Accents',
    aspectRatio: 'aspect-[4/5]',
    heightClass: 'h-[360px] md:h-[420px]',
  },
  {
    id: 'cake-3',
    // GAL_3 image binding
    src: findUserAsset(['GAL_3', 'GAL3', 'gal_3', 'gal3'], /gallery_cake_modern/, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Modern Geometric Celebration Cake with Brushed Gold and Caramel Glaze',
    aspectRatio: 'aspect-[3/4]',
    heightClass: 'h-[400px] md:h-[480px]',
  },
  {
    id: 'cake-4',
    // GAL_4 image binding
    src: findUserAsset(['GAL_4', 'GAL4', 'gal_4', 'gal4'], undefined, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Dark Chocolate Ganache Cake with Hand-Painted Metallic Gold Leaf',
    aspectRatio: 'aspect-[1/1]',
    heightClass: 'h-[320px] md:h-[380px]',
  },
  {
    id: 'cake-5',
    // GAL_5 image binding
    src: findUserAsset(['GAL_5', 'GAL5', 'gal_5', 'gal5'], undefined, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Minimalist Strawberry Chantilly Cake with Edible Rose Petals',
    aspectRatio: 'aspect-[2/3]',
    heightClass: 'h-[450px] md:h-[520px]',
  },
  {
    id: 'cake-6',
    // GAL_6 image binding
    src: findUserAsset(['GAL_6', 'GAL6', 'gal_6', 'gal6'], undefined, 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Bespoke Pearl-Finished Wedding Cake with Delicate Sugar Blooms',
    aspectRatio: 'aspect-[3/4]',
    heightClass: 'h-[400px] md:h-[460px]',
  },
  {
    id: 'cake-7',
    // GAL_7 image binding
    src: findUserAsset(['GAL_7', 'GAL7', 'gal_7', 'gal7'], undefined, FEATURED_CAKE_IMAGE),
    alt: 'Signature Dark Chocolate Velvet Creation with Gold Shimmer Glaze',
    aspectRatio: 'aspect-[16/9]',
    heightClass: 'h-[300px] md:h-[360px]',
  },
  {
    id: 'cake-8',
    // GAL_8 image binding
    src: findUserAsset(['GAL_8', 'GAL8', 'gal_8', 'gal8'], undefined, 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Ethereal Pastel Pistachio & Raspberry Multi-Layered Celebration Cake',
    aspectRatio: 'aspect-[4/5]',
    heightClass: 'h-[380px] md:h-[440px]',
  },
  {
    id: 'cake-9',
    // GAL_9 image binding
    src: findUserAsset(['GAL_9', 'GAL9', 'gal_9', 'gal9'], undefined, 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Artisanal Macaron Tower Cake with Gold Leaf Highlights',
    aspectRatio: 'aspect-[2/3]',
    heightClass: 'h-[460px] md:h-[540px]',
  },
  {
    id: 'cake-10',
    // GAL_10 image binding
    src: findUserAsset(['GAL_10', 'GAL10', 'gal_10', 'gal10'], undefined, 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Luxury Berry Mille-Feuille Tiered Masterpiece',
    aspectRatio: 'aspect-[4/3]',
    heightClass: 'h-[340px] md:h-[400px]',
  },
  {
    id: 'cake-11',
    // GAL_11 image binding
    src: findUserAsset(['GAL_11', 'GAL11', 'gal_11', 'gal11'], undefined, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Handcrafted Espresso Hazelnut Buttercream Gateau with Gold Dust',
    aspectRatio: 'aspect-[1/1]',
    heightClass: 'h-[350px] md:h-[410px]',
  },
  {
    id: 'cake-12',
    // GAL_12 image binding
    src: findUserAsset(['GAL_12', 'GAL12', 'gal_12', 'gal12'], undefined, 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1200&auto=format&fit=crop'),
    alt: 'Sculpted Golden Caramel & Salted Vanilla Luxury Cake',
    aspectRatio: 'aspect-[3/4]',
    heightClass: 'h-[410px] md:h-[490px]',
  }
];

