export type BrandName = 'Nike' | 'Adidas' | 'Jordan' | 'Puma' | 'Yeezy' | 'New Balance';

export type Category = 'Hombres' | 'Mujeres' | 'Unisex';

export type BadgeType = 'Nuevo' | 'Oferta' | 'Exclusivo' | 'Limitado';

export interface Product {
  id: string;
  name: string;
  brand: BrandName;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  badge?: BadgeType;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  colors: string[];
  sizes: number[];
  description: string;
  specs: {
    material: string;
    suela: string;
    estilo: string;
    colorway: string;
  };
  accentColor: string; // e.g., hex or tailwind class for brand dynamic identity
  accentBorder: string;
  accentBg: string;
  releaseYear: number;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface BrandInfo {
  id: BrandName;
  name: string;
  logoText: string;
  tagline: string;
  accentColor: string; // Dynamic branding accent
  bgGradient: string;
  badgeColor: string;
  description: string;
  founded: string;
}

export interface FilterOptions {
  brand: BrandName | 'Todas';
  category: Category | 'Todos';
  searchQuery: string;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  discountOnly: boolean;
  minPrice: number;
  maxPrice: number;
  selectedSize?: number;
}

export type ActiveTab = 'home' | 'brands' | 'men' | 'women' | 'offers' | 'contact';

export type AppViewMode = 'store' | 'figma';
