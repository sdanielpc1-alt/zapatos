import React from 'react';
import { Flame, Percent, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { BrandName } from '../types';

interface OffersBannerProps {
  onSelectBrand: (brand: BrandName) => void;
}

export const OffersBanner: React.FC<OffersBannerProps> = ({ onSelectBrand }) => {
  return (
    <section className="py-12 bg-[#0a0a0a] border-y border-white/10 text-white relative overflow-hidden">
      
      {/* Background Accent Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Flame className="w-3.5 h-3.5 text-red-500 animate-bounce" />
              DESCUENTOS VIGENTES HOY
            </div>

            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
              FLASH SALE STREETWEAR: HASTA <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">40% OFF</span> EN SELECCIÓN JORDAN & NIKE
            </h2>

            <p className="text-xs sm:text-sm text-white/50 font-normal leading-relaxed">
              Consigue tus siluetas favoritas con descuento limitado por tiempo. Utiliza el código <span className="font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded border border-white/20">STREET20</span> en el carrito para un 20% adicional.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-yellow-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 w-fit">
              <Clock className="w-4 h-4" />
              <span>La oferta termina en: 14 Horas 28 Minutos</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={() => onSelectBrand('Jordan')}
              className="px-6 py-4 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-none shadow-xl shadow-red-600/20 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Ver Ofertas Jordan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectBrand('Nike')}
              className="px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-wider rounded-none flex items-center justify-center gap-2 transition-all"
            >
              <span>Ver Ofertas Nike</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
