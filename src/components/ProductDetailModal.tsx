import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Check, 
  Sparkles,
  Share2,
  Tag
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: number, color: string, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[2] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || '#000000');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#141414] border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: PRODUCT IMAGE DISPLAY */}
        <div className="w-full md:w-1/2 p-6 bg-neutral-900/60 flex flex-col justify-between border-b md:border-b-0 md:border-r border-neutral-800">
          
          {/* Top Brand Tag */}
          <div className="flex items-center justify-between">
            <span 
              className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900"
              style={{ color: product.accentColor }}
            >
              {product.brand}
            </span>
            {product.badge && (
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#E50914] text-white">
                {product.badge}
              </span>
            )}
          </div>

          {/* Main Shoe Image */}
          <div className="relative aspect-square my-4 flex items-center justify-center p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.9)] transform hover:scale-110 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Color Swatches */}
          <div className="bg-neutral-950/80 p-3 rounded-2xl border border-neutral-800/80 flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-400">Colorway Disponible:</span>
            <div className="flex items-center gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    selectedColor === c ? 'border-white scale-125 ring-2 ring-red-500' : 'border-neutral-700'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DETAILS, SIZES, QUANTITY, CTA */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between space-y-6">
          
          <div>
            {/* Rating */}
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-yellow-400">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                ))}
              </div>
              <span>{product.rating}</span>
              <span className="text-neutral-500">({product.reviewsCount} opiniones verificadas)</span>
            </div>

            {/* Product Title */}
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-black text-white">${product.price} USD</span>
              {product.originalPrice && (
                <span className="text-sm font-bold text-neutral-500 line-through">
                  ${product.originalPrice} USD
                </span>
              )}
              {product.discountPercent && (
                <span className="px-2 py-0.5 bg-red-600/20 border border-red-600/40 text-red-400 text-xs font-bold rounded-md">
                  -{product.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* TAB SELECTOR: DESC / SPECS / REVIEWS */}
            <div className="flex border-b border-neutral-800 mb-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab('desc')}
                className={`pb-2 pr-4 transition-colors ${activeTab === 'desc' ? 'text-white border-b-2 border-[#E50914]' : 'text-neutral-500 hover:text-white'}`}
              >
                Descripción
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 px-4 transition-colors ${activeTab === 'specs' ? 'text-white border-b-2 border-[#E50914]' : 'text-neutral-500 hover:text-white'}`}
              >
                Especificaciones
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 px-4 transition-colors ${activeTab === 'reviews' ? 'text-white border-b-2 border-[#E50914]' : 'text-neutral-500 hover:text-white'}`}
              >
                Reseñas ({product.reviewsCount})
              </button>
            </div>

            {/* TAB CONTENT */}
            {activeTab === 'desc' && (
              <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                {product.description}
              </p>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px]">Material:</span>
                  <span className="font-bold text-white">{product.specs.material}</span>
                </div>
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px]">Suela:</span>
                  <span className="font-bold text-white">{product.specs.suela}</span>
                </div>
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px]">Estilo:</span>
                  <span className="font-bold text-white">{product.specs.estilo}</span>
                </div>
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px]">Colorway:</span>
                  <span className="font-bold text-white">{product.specs.colorway}</span>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1 text-xs">
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white">Carlos M. - Madrid</span>
                    <span className="text-[10px] text-yellow-400">★★★★★</span>
                  </div>
                  <p className="text-neutral-400 text-[11px]">"La calidad del cuero y el empaque original superaron mis expectativas. 100% recomendados."</p>
                </div>
                <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white">Sofia R. - CDMX</span>
                    <span className="text-[10px] text-yellow-400">★★★★★</span>
                  </div>
                  <p className="text-neutral-400 text-[11px]">"Llegaron en 48 horas. El ajuste de talla EU es exacto a la guía."</p>
                </div>
              </div>
            )}

            {/* SIZE SELECTOR */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2 text-xs">
                <span className="font-bold text-white">Seleccionar Talla (EU):</span>
                <span className="text-neutral-400 hover:underline cursor-pointer text-[11px]">Guía de tallas</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedSize === size
                        ? 'bg-[#E50914] text-white border-red-500 shadow-md'
                        : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY CONTROL */}
            <div className="mt-4 flex items-center justify-between bg-neutral-900/80 p-3 rounded-2xl border border-neutral-800">
              <span className="text-xs font-bold text-white">Cantidad:</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-xl bg-neutral-800 text-white font-bold hover:bg-neutral-700 flex items-center justify-center"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-xl bg-neutral-800 text-white font-bold hover:bg-neutral-700 flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

          </div>

          {/* ACTION BUTTONS & AUTHENTICITY BADGES */}
          <div className="space-y-3 pt-4 border-t border-neutral-800">
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-xl ${
                  added
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#E50914] hover:bg-red-700 text-white shadow-red-900/40'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>¡Añadido al Carrito!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Añadir al Carrito (${product.price * quantity})</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-4 rounded-2xl border transition-all ${
                  isWishlisted
                    ? 'bg-red-600 border-red-500 text-white'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white'
                }`}
                title="Añadir a lista de deseos"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400 pt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Calzado 100% Auténtico</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-red-500" />
                <span>Envío express asegurado</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
