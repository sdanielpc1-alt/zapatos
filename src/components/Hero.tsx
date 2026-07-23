import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  Flame, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { HERO_SLIDES, BRANDS } from '../data/products';
import { BrandName, Product } from '../types';

interface HeroProps {
  onBuyNowClick: (brand?: BrandName) => void;
  onSelectProduct: (product: Product) => void;
  featuredProduct?: Product;
}

export const Hero: React.FC<HeroProps> = ({ onBuyNowClick, onSelectProduct, featuredProduct }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  // Auto slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] text-white border-b border-white/10 min-h-[580px] lg:min-h-[640px] flex items-center">
      {/* Background Atmosphere Blur Highlights */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: currentSlide.accentColor }}
      />
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none" />

      {/* Atmospheric Brand Watermark Text */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[180px] sm:text-[240px] font-black text-white/[0.03] italic -z-0 select-none pointer-events-none uppercase">
        {currentSlide.brand}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: IMPACTFUL TYPOGRAPHY & CALL TO ACTION */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* BADGE */}
            <div className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
              NEW ARRIVAL: {currentSlide.title}
            </div>

            {/* MAIN TITLE */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.9] uppercase tracking-tighter mb-4">
              Unleash the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
                Legendary
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-white/50 max-w-sm text-sm leading-relaxed mb-6 font-normal">
              {currentSlide.description}
            </p>

            {/* PRICE DISPLAY */}
            <div className="flex items-center gap-4 pt-1">
              <div className="text-3xl sm:text-4xl font-black text-white">
                ${currentSlide.price} <span className="text-xs text-white/40 font-medium uppercase">USD</span>
              </div>
              {currentSlide.originalPrice && (
                <div className="text-lg text-white/30 line-through font-bold">
                  ${currentSlide.originalPrice} USD
                </div>
              )}
              <div className="px-2.5 py-1 bg-red-600/20 text-red-400 border border-red-600/30 rounded-none text-xs font-bold uppercase">
                SAVE ${currentSlide.originalPrice - currentSlide.price}
              </div>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex items-center gap-6 pt-2">
              <button
                onClick={() => onBuyNowClick(currentSlide.brand as BrandName)}
                className="px-8 py-4 bg-red-600 text-white font-black uppercase text-sm rounded-none hover:bg-red-700 shadow-xl shadow-red-600/20 transition-all active:scale-95 flex items-center gap-3 group"
              >
                <ShoppingBag className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>Buy Now — ${currentSlide.price}</span>
              </button>

              <button
                onClick={() => featuredProduct && onSelectProduct(featuredProduct)}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 group hover:text-white"
              >
                <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                View Details
              </button>
            </div>

            {/* QUICK BRAND SHORTCUTS */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3">
                Explorar Colecciones Destacadas
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.values(BRANDS).slice(0, 5).map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => onBuyNowClick(brand.id)}
                    className="px-3 py-1 bg-white/5 border border-white/10 hover:border-white/20 rounded-none text-[10px] font-bold uppercase text-white/70 hover:text-white transition-all flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.accentColor }} />
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: HIGH RESOLUTION PRODUCT HERO DISPLAY */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* GLOWING CANVAS BACKDROP */}
            <div className="relative w-full max-w-md aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between overflow-hidden shadow-2xl group backdrop-blur-md">
              
              {/* Main Sneaker Image */}
              <div className="relative z-10 flex-1 flex items-center justify-center p-2">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="w-full h-auto max-h-72 object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.9)] transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 cursor-pointer"
                  referrerPolicy="no-referrer"
                  onClick={() => featuredProduct && onSelectProduct(featuredProduct)}
                />
              </div>

              {/* Floating Spec Tags */}
              <div className="relative z-10 flex items-center justify-between bg-black/60 border border-white/10 p-3 rounded-xl backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-600/40 flex items-center justify-center text-red-500">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white uppercase tracking-wider">100% Auténtico</div>
                    <div className="text-[10px] text-white/40">Garantía Verificada</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                  <Star className="w-3.5 h-3.5 fill-yellow-400" />
                  <span>4.9 / 5.0</span>
                </div>
              </div>

              {/* Slide Nav Buttons */}
              <div className="absolute top-1/2 -translate-y-1/2 left-2 z-20">
                <button
                  onClick={() => setCurrentSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
                  className="p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/20 transition-all backdrop-blur-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 right-2 z-20">
                <button
                  onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/20 transition-all backdrop-blur-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* FEATURED ADVANTAGES BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
            <Truck className="w-5 h-5 text-red-500" />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">Envíos Worldwide</div>
              <div className="text-[10px] text-white/50">Gratis en orden &gt; $99</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
            <RotateCcw className="w-5 h-5 text-red-500" />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">Devolución 30 Días</div>
              <div className="text-[10px] text-white/50">Proceso sencillo</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">100% Original</div>
              <div className="text-[10px] text-white/50">Verificación estricta</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">Drops Exclusivos</div>
              <div className="text-[10px] text-white/50">Acceso VIP HyperVault</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
