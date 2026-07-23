import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: number) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#141414] border-l border-neutral-800 text-white shadow-2xl flex flex-col justify-between">
          
          {/* HEADER */}
          <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-600/20 border border-red-600/40 rounded-xl text-[#E50914]">
                <Heart className="w-5 h-5 fill-red-600" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tight text-white">Lista de Deseos</h2>
                <p className="text-xs text-neutral-400">{wishlistProducts.length} tenis guardados</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* LIST */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-neutral-800/60">
            {wishlistProducts.length > 0 ? (
              wishlistProducts.map((p) => (
                <div key={p.id} className="py-4 flex gap-4 items-center">
                  <div className="w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-2xl p-2 flex items-center justify-center flex-shrink-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain filter drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-black uppercase text-[#E50914] tracking-widest">{p.brand}</span>
                    <h4 className="text-xs font-bold text-white truncate">{p.name}</h4>
                    <div className="text-sm font-black text-white mt-1">${p.price} USD</div>
                    
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => {
                          onAddToCart(p, p.sizes[0]);
                          onRemoveFromWishlist(p);
                        }}
                        className="px-3 py-1.5 bg-[#E50914] text-white font-bold text-[11px] rounded-lg flex items-center gap-1 hover:bg-red-700 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Mover al Carrito</span>
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(p)}
                        className="p-1.5 text-neutral-500 hover:text-red-500 transition-colors"
                        title="Eliminar de favoritos"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center mx-auto text-neutral-500">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-white">No tienes favoritos aún</h3>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                  Haz clic en el icono de corazón en cualquier tarjeta de calzado para guardarlo en tu lista personal.
                </p>
              </div>
            )}
          </div>

          <div className="p-6 bg-neutral-950 border-t border-neutral-800">
            <button
              onClick={onClose}
              className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs rounded-xl"
            >
              Continuar Comprando
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
