import React, { useState } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Eye, 
  Star, 
  Check, 
  Flame, 
  Sparkles,
  Percent
} from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, size: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) => {
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[2] || product.sizes[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(product)}
      className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/[0.08] transition-colors group cursor-pointer flex flex-col justify-between relative overflow-hidden"
    >
      {/* BRAND DYNAMIC ACCENT LINE ON TOP */}
      <div 
        className="absolute top-0 left-0 w-full h-1 transition-all duration-300 group-hover:h-1.5"
        style={{ backgroundColor: product.accentColor }}
      />

      <div>
        {/* TOP BADGES & WISHLIST BUTTON */}
        <div className="flex items-center justify-between z-10 gap-2 mb-2">
          {/* BADGE */}
          {product.badge ? (
            <span className="px-2 py-0.5 bg-red-600 text-[8px] font-bold rounded text-white uppercase tracking-wider">
              {product.badge}
            </span>
          ) : (
            <span className="px-2 py-0.5 bg-white/10 text-[8px] font-bold rounded text-white/70 uppercase tracking-wider">
              {product.brand}
            </span>
          )}

          {/* WISHLIST HEART ICON */}
          <button
            onClick={handleWishlistClick}
            className={`p-1.5 rounded-full border transition-all ${
              isWishlisted
                ? 'bg-red-600 border-red-500 text-white shadow-lg'
                : 'bg-black/40 border-white/10 text-white/50 hover:text-white hover:border-white/30'
            }`}
            title={isWishlisted ? 'Quitar de lista de deseos' : 'Añadir a lista de deseos'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* PRODUCT PHOTO CONTAINER WITH GRADIENT BACKGROUND */}
        <div className="h-36 sm:h-40 bg-gradient-to-br from-red-900/20 via-black/40 to-black rounded-lg mb-3 flex items-center justify-center relative overflow-hidden p-2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.8)] transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />

          {/* QUICK VIEW OVERLAY EYE ICON */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
            <span className="px-3 py-1.5 bg-white text-black font-black text-[10px] uppercase rounded flex items-center gap-1.5 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <Eye className="w-3.5 h-3.5" /> Quick View
            </span>
          </div>
        </div>

        {/* BRAND & RATING */}
        <div className="flex items-center justify-between text-[10px] mb-1">
          <span 
            className="font-black uppercase tracking-widest"
            style={{ color: product.accentColor }}
          >
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-yellow-400 font-bold">
            <Star className="w-3 h-3 fill-yellow-400" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* MODEL NAME */}
        <h3 className="text-sm font-bold truncate text-white group-hover:text-red-500 transition-colors mb-2">
          {product.name}
        </h3>

        {/* SIZES SELECTION */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none my-1" onClick={(e) => e.stopPropagation()}>
          {product.sizes.slice(0, 5).map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-1.5 py-0.5 rounded text-[9px] font-bold border transition-all ${
                selectedSize === size
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* CARD FOOTER: PRICE & ADD BUTTON */}
      <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/10">
        <div>
          <span className="text-red-500 font-bold text-sm">${product.price}</span>
          {product.originalPrice && (
            <span className="text-[10px] text-white/40 line-through ml-1">${product.originalPrice}</span>
          )}
        </div>

        <button
          onClick={handleQuickAdd}
          className={`p-2 rounded-full transition-all ${
            addedAnimation
              ? 'bg-emerald-500 text-black'
              : 'bg-white text-black hover:bg-red-600 hover:text-white'
          }`}
          title="Añadir al Carrito"
        >
          {addedAnimation ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
        </button>
      </div>

    </div>
  );
};
