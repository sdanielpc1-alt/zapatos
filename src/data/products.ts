import { Product, BrandInfo } from '../types';

// Importing generated hero images
import heroJordanImg from '../assets/images/hero_jordan_chicago_1784677238241.jpg';
import heroNikeImg from '../assets/images/hero_nike_airmax_1784677251555.jpg';

export const BRANDS: Record<string, BrandInfo> = {
  Nike: {
    id: 'Nike',
    name: 'Nike',
    logoText: 'NIKE',
    tagline: 'Just Do It.',
    accentColor: '#FF3344',
    bgGradient: 'from-red-950/40 via-neutral-900 to-black',
    badgeColor: 'bg-red-600 text-white',
    description: 'Innovación de alto rendimiento e íconos del streetwear global.',
    founded: '1964'
  },
  Adidas: {
    id: 'Adidas',
    name: 'Adidas',
    logoText: 'ADIDAS',
    tagline: 'Impossible Is Nothing.',
    accentColor: '#00E5FF',
    bgGradient: 'from-cyan-950/40 via-neutral-900 to-black',
    badgeColor: 'bg-cyan-500 text-black',
    description: 'Minimalismo alemán, cultura de las tres tiras y tecnología Boost.',
    founded: '1949'
  },
  Jordan: {
    id: 'Jordan',
    name: 'Jordan Brand',
    logoText: 'JORDAN',
    tagline: 'His Airness Legacy.',
    accentColor: '#E50914',
    bgGradient: 'from-red-900/50 via-black to-neutral-950',
    badgeColor: 'bg-[#E50914] text-white',
    description: 'El mito del baloncesto adaptado a la alta moda urbana.',
    founded: '1984'
  },
  Puma: {
    id: 'Puma',
    name: 'Puma',
    logoText: 'PUMA',
    tagline: 'Forever Faster.',
    accentColor: '#10B981',
    bgGradient: 'from-emerald-950/40 via-neutral-900 to-black',
    badgeColor: 'bg-emerald-500 text-black',
    description: 'Velocidad, herencia motorsport y colaboraciones exclusivas de moda.',
    founded: '1948'
  },
  Yeezy: {
    id: 'Yeezy',
    name: 'Yeezy',
    logoText: 'YEEZY',
    tagline: 'Future Silhouette.',
    accentColor: '#D97706',
    bgGradient: 'from-amber-950/40 via-neutral-900 to-black',
    badgeColor: 'bg-amber-600 text-white',
    description: 'Siluetas orgánicas, estética avant-garde y confort superior.',
    founded: '2015'
  },
  'New Balance': {
    id: 'New Balance',
    name: 'New Balance',
    logoText: 'NB',
    tagline: 'Worn by supermodels and dads in Ohio.',
    accentColor: '#8B5CF6',
    bgGradient: 'from-purple-950/40 via-neutral-900 to-black',
    badgeColor: 'bg-purple-600 text-white',
    description: 'Confort premium, manufactura artesanal y estilo dad-shoe vintage.',
    founded: '1906'
  }
};

export const HERO_SLIDES = [
  {
    id: 'hero-1',
    title: 'AIR JORDAN 1 RETRO HIGH OG',
    subtitle: 'EDIÇIÓN LIMITADA "CHICAGO LOST & FOUND"',
    description: 'La silueta que cambió la historia del calzado urbano regresa con cuero envejecido de primera calidad y empaque vintage retro de 1985.',
    brand: 'Jordan',
    price: 219,
    originalPrice: 260,
    image: heroJordanImg,
    badge: 'Exclusivo' as const,
    accentColor: '#E50914'
  },
  {
    id: 'hero-2',
    title: 'NIKE AIR MAX ALPHA VOLT',
    subtitle: 'FUTURISMO URBANO Y AMORTIGUACIÓN AIR',
    description: 'Cápsula de aire visible de 360 grados, mallas ultra transpirables y detalles reflectantes Volt para destacar en la noche urbana.',
    brand: 'Nike',
    price: 189,
    originalPrice: 220,
    image: heroNikeImg,
    badge: 'Nuevo' as const,
    accentColor: '#CCFF00'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Air Jordan 1 High OG Chicago',
    brand: 'Jordan',
    price: 219,
    originalPrice: 259,
    category: 'Hombres',
    image: heroJordanImg,
    badge: 'Exclusivo',
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 142,
    colors: ['#E50914', '#000000', '#FFFFFF'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    description: 'Diseño legendario en cuero de grano completo con la icónica paleta de colores Chicago. Suela de goma antiderrapante con unidad Air-Sole encapsulada.',
    specs: {
      material: 'Cuero genuino tratado',
      suela: 'Goma cupsole con tracción concéntrica',
      estilo: 'Basketball / Streetwear High-Top',
      colorway: 'Varsity Red / Black / Sail'
    },
    accentColor: '#E50914',
    accentBorder: 'hover:border-red-600/70',
    accentBg: 'bg-red-500/10 text-red-400',
    releaseYear: 2024,
    isFeatured: true
  },
  {
    id: 'prod-2',
    name: 'Nike Air Max Alpha Volt Neon',
    brand: 'Nike',
    price: 179,
    originalPrice: 210,
    category: 'Unisex',
    image: heroNikeImg,
    badge: 'Nuevo',
    discountPercent: 14,
    rating: 4.8,
    reviewsCount: 98,
    colors: ['#CCFF00', '#111111', '#333333'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description: 'Inspiradas en el ciberpunk urbano. Amortiguación Max Air de respuesta inmediata y capellada textil con soporte estructural de poliuretano.',
    specs: {
      material: 'Malla Flyknit + PU termo sellado',
      suela: 'Cámara de gas Air visible 360',
      estilo: 'Lifestyle / Running futurista',
      colorway: 'Black / Volt Green / Metallic Silver'
    },
    accentColor: '#CCFF00',
    accentBorder: 'hover:border-lime-500/70',
    accentBg: 'bg-lime-500/10 text-lime-400',
    releaseYear: 2025,
    isFeatured: true
  },
  {
    id: 'prod-3',
    name: 'Adidas Forum Low Bold Triple White',
    brand: 'Adidas',
    price: 129,
    originalPrice: 150,
    category: 'Mujeres',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
    badge: 'Oferta',
    discountPercent: 14,
    rating: 4.7,
    reviewsCount: 76,
    colors: ['#FFFFFF', '#E0E0E0'],
    sizes: [36, 37, 38, 39, 40, 41],
    description: 'Un clásico de las canchas de los 80 reinterpretado con plataforma elevada y correa de tobillo distintiva en tono blanco monocromático impoluto.',
    specs: {
      material: 'Cuero sintético premium',
      suela: 'Plataforma de goma vulcanizada',
      estilo: 'Retro Court / Casual',
      colorway: 'Cloud White / Core White'
    },
    accentColor: '#00E5FF',
    accentBorder: 'hover:border-cyan-500/70',
    accentBg: 'bg-cyan-500/10 text-cyan-400',
    releaseYear: 2024,
    isFeatured: true
  },
  {
    id: 'prod-4',
    name: 'Puma RS-X3 Puzzle Cyber Spec',
    brand: 'Puma',
    price: 139,
    originalPrice: 169,
    category: 'Unisex',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    badge: 'Nuevo',
    discountPercent: 17,
    rating: 4.6,
    reviewsCount: 62,
    colors: ['#10B981', '#000000', '#FFFFFF'],
    sizes: [38, 39, 40, 41, 42, 43],
    description: 'Silueta chunky voluminosa con capas superpuestas de gamuza, mallas respirables y tonos esmeralda sobre base negra de alto contraste.',
    specs: {
      material: 'Gamuza + Malla transpirable',
      suela: 'Running System (RS) poliuretano',
      estilo: 'Chunky Sneaker / Streetwear',
      colorway: 'Black / Emerald Green / Silver'
    },
    accentColor: '#10B981',
    accentBorder: 'hover:border-emerald-500/70',
    accentBg: 'bg-emerald-500/10 text-emerald-400',
    releaseYear: 2025,
    isFeatured: true
  },
  {
    id: 'prod-5',
    name: 'Yeezy Boost 350 V2 Onyx',
    brand: 'Yeezy',
    price: 249,
    originalPrice: 280,
    category: 'Hombres',
    image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=800&q=80',
    badge: 'Exclusivo',
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 210,
    colors: ['#111111', '#222222'],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    description: 'Tejido Primeknit de ajuste tipo calcetín en negro mate profundo. Suela translúcida con la inconfundible tecnología de amortiguación Boost.',
    specs: {
      material: 'Primeknit monofilamento',
      suela: 'Cápsula interna Adidas BOOST completa',
      estilo: 'Minimalist Avant-Garde',
      colorway: 'Onyx / Dark Charcoal'
    },
    accentColor: '#D97706',
    accentBorder: 'hover:border-amber-500/70',
    accentBg: 'bg-amber-500/10 text-amber-400',
    releaseYear: 2024,
    isFeatured: true
  },
  {
    id: 'prod-6',
    name: 'New Balance 9060 Rain Cloud',
    brand: 'New Balance',
    price: 189,
    originalPrice: 210,
    category: 'Unisex',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
    badge: 'Nuevo',
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 88,
    colors: ['#9CA3AF', '#FFFFFF', '#4B5563'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description: 'La fusión perfecta entre la herencia técnica de la serie 990 y el diseño futurista de la era Y2K. Entresuela esculpida con tecnología ABZORB.',
    specs: {
      material: 'Gamuza de cerdo + Malla premium',
      suela: 'ABZORB + SBS amortiguación doble',
      estilo: 'Heritage Futuristic Runner',
      colorway: 'Rain Cloud / Grey Matter / Sea Salt'
    },
    accentColor: '#8B5CF6',
    accentBorder: 'hover:border-purple-500/70',
    accentBg: 'bg-purple-500/10 text-purple-400',
    releaseYear: 2025,
    isFeatured: true
  },
  {
    id: 'prod-7',
    name: 'Air Jordan 4 Retro Midnight Navy',
    brand: 'Jordan',
    price: 229,
    originalPrice: 260,
    category: 'Hombres',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80',
    badge: 'Limitado',
    discountPercent: 12,
    rating: 4.9,
    reviewsCount: 165,
    colors: ['#1E3A8A', '#FFFFFF', '#000000'],
    sizes: [40, 41, 42, 43, 44, 45],
    description: 'Detalles distintivos de las alas de soporte, rejillas laterales en malla y acentos en azul medianoche sobre cuero blanco arrugado.',
    specs: {
      material: 'Cuero grano completo + Rejillas TPU',
      suela: 'Goma moldeada con cápsula Air visible',
      estilo: 'Mid-Top Basketball Legend',
      colorway: 'White / Midnight Navy / Light Smoke Grey'
    },
    accentColor: '#E50914',
    accentBorder: 'hover:border-red-600/70',
    accentBg: 'bg-red-500/10 text-red-400',
    releaseYear: 2024
  },
  {
    id: 'prod-8',
    name: 'Nike Dunk Low Retro Panda',
    brand: 'Nike',
    price: 139,
    originalPrice: 160,
    category: 'Unisex',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    badge: 'Oferta',
    discountPercent: 13,
    rating: 4.8,
    reviewsCount: 340,
    colors: ['#000000', '#FFFFFF'],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    description: 'El par indispensable de la cultura urbana. Bloques de color en blanco y negro de contraste atemporal que combina con cualquier outfit.',
    specs: {
      material: 'Cuero suave',
      suela: 'Cupsole de goma duradera',
      estilo: 'Skate / Streetwear Low',
      colorway: 'Black / White'
    },
    accentColor: '#FF3344',
    accentBorder: 'hover:border-red-500/70',
    accentBg: 'bg-red-500/10 text-red-400',
    releaseYear: 2024
  }
];

export const CATEGORIES_NAV = [
  { id: 'home', label: 'Inicio', icon: 'Home' },
  { id: 'brands', label: 'Marcas', icon: 'Tag' },
  { id: 'men', label: 'Hombres', icon: 'User' },
  { id: 'women', label: 'Mujeres', icon: 'UserCheck' },
  { id: 'offers', label: 'Ofertas', icon: 'Percent' },
  { id: 'contact', label: 'Contacto', icon: 'Mail' }
];
