import React from 'react';
import { BRANDS } from '../data/products';
import { BrandName } from '../types';

interface BrandBarProps {
  selectedBrand: BrandName | 'Todas';
  onSelectBrand: (brand: BrandName | 'Todas') => void;
}

export const BrandBar: React.FC<BrandBarProps> = ({ selectedBrand, onSelectBrand }) => {
  return (
    <section className="py-8 bg-[#0a0a0a] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[10px] font-bold text-red-500 uppercase tracking-widest">
              Identidades
            </h2>
            <p className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
              Filtrar por Firma Destacada
            </p>
          </div>

          <button
            onClick={() => onSelectBrand('Todas')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              selectedBrand === 'Todas'
                ? 'bg-white text-black font-extrabold shadow-md'
                : 'bg-white/5 text-white/50 hover:text-white border border-white/10'
            }`}
          >
            Todas las Marcas
          </button>
        </div>

        {/* Brand Cards Carousel Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.values(BRANDS).map((b) => {
            const isSelected = selectedBrand === b.id;
            return (
              <button
                key={b.id}
                onClick={() => onSelectBrand(b.id as BrandName)}
                style={{
                  borderColor: isSelected ? b.accentColor : undefined,
                  boxShadow: isSelected ? `0 0 20px ${b.accentColor}33` : undefined
                }}
                className={`relative group p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between h-32 overflow-hidden ${
                  isSelected
                    ? 'bg-white/10 text-white border-2'
                    : 'bg-white/5 border-white/10 text-white/70 hover:border-white/20 hover:bg-white/[0.08]'
                }`}
              >
                {/* Dynamic Brand Accent Line */}
                <div 
                  className="absolute top-0 left-0 w-full h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: b.accentColor }}
                />

                {/* Brand Logo & Name */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="font-black text-base tracking-tighter text-white uppercase font-sans group-hover:scale-105 transition-transform"
                    >
                      {b.name}
                    </span>
                    <span 
                      className="w-2 h-2 rounded-full ring-2 ring-black"
                      style={{ backgroundColor: b.accentColor }}
                    />
                  </div>
                  <p className="text-[10px] font-medium text-white/40 line-clamp-1">
                    {b.tagline}
                  </p>
                </div>

                {/* Footer status / Action */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider">
                    EST. {b.founded}
                  </span>
                  <span 
                    className="text-[10px] font-extrabold transition-transform group-hover:translate-x-1"
                    style={{ color: b.accentColor }}
                  >
                    View →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
