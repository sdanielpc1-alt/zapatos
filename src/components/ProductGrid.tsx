import React from 'react';
import { FilterOptions, Product, BrandName, Category } from '../types';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, ArrowUpDown, X, Sparkles, AlertCircle } from 'lucide-react';
import { BRANDS } from '../data/products';

interface ProductGridProps {
  products: Product[];
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: number) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  filterOptions,
  setFilterOptions,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {

  // Filter products based on filterOptions
  const filteredProducts = products.filter((p) => {
    // Brand filter
    if (filterOptions.brand !== 'Todas' && p.brand !== filterOptions.brand) {
      return false;
    }
    // Category filter
    if (filterOptions.category !== 'Todos' && p.category !== filterOptions.category && p.category !== 'Unisex') {
      return false;
    }
    // Search query
    if (filterOptions.searchQuery.trim()) {
      const q = filterOptions.searchQuery.toLowerCase();
      const match = p.name.toLowerCase().includes(q) || 
                    p.brand.toLowerCase().includes(q) || 
                    p.category.toLowerCase().includes(q);
      if (!match) return false;
    }
    // Discount only
    if (filterOptions.discountOnly && !p.badge) {
      return false;
    }
    // Price range
    if (p.price < filterOptions.minPrice || p.price > filterOptions.maxPrice) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (filterOptions.sortBy === 'price-asc') return a.price - b.price;
    if (filterOptions.sortBy === 'price-desc') return b.price - a.price;
    if (filterOptions.sortBy === 'rating') return b.rating - a.rating;
    if (filterOptions.sortBy === 'newest') return b.releaseYear - a.releaseYear;
    return b.reviewsCount - a.reviewsCount; // popular default
  });

  const activeFiltersCount = 
    (filterOptions.brand !== 'Todas' ? 1 : 0) + 
    (filterOptions.category !== 'Todos' ? 1 : 0) + 
    (filterOptions.discountOnly ? 1 : 0) + 
    (filterOptions.searchQuery ? 1 : 0);

  const resetFilters = () => {
    setFilterOptions({
      brand: 'Todas',
      category: 'Todos',
      searchQuery: '',
      sortBy: 'popular',
      discountOnly: false,
      minPrice: 0,
      maxPrice: 500
    });
  };

  return (
    <section className="py-12 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER & FILTER BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Catálogo Exclusivo
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              {filterOptions.brand !== 'Todas' ? `Calzado ${filterOptions.brand}` : 'Todos los Modelos'}
            </h2>
            <p className="text-xs text-white/40 mt-0.5">
              Mostrando <span className="font-bold text-white">{filteredProducts.length}</span> modelos disponibles
            </p>
          </div>

          {/* FILTER CONTROLS */}
          <div className="flex flex-wrap items-center gap-3">

            {/* BRAND QUICK FILTER TABS */}
            <div className="hidden xl:flex items-center bg-white/5 border border-white/10 rounded-lg p-1 text-xs">
              <button
                onClick={() => setFilterOptions(prev => ({ ...prev, brand: 'Todas' }))}
                className={`px-3 py-1.5 rounded font-bold transition-all ${filterOptions.brand === 'Todas' ? 'bg-white text-black' : 'text-white/50 hover:text-white'}`}
              >
                Todas
              </button>
              {Object.keys(BRANDS).map((brandName) => (
                <button
                  key={brandName}
                  onClick={() => setFilterOptions(prev => ({ ...prev, brand: brandName as BrandName }))}
                  className={`px-3 py-1.5 rounded font-bold transition-all ${filterOptions.brand === brandName ? 'bg-red-600 text-white' : 'text-white/50 hover:text-white'}`}
                >
                  {brandName}
                </button>
              ))}
            </div>

            {/* CATEGORY SELECTOR */}
            <select
              value={filterOptions.category}
              onChange={(e) => setFilterOptions(prev => ({ ...prev, category: e.target.value as Category | 'Todos' }))}
              className="bg-white/5 border border-white/10 text-white text-xs font-bold rounded-lg px-3 py-2.5 outline-none hover:border-white/20 cursor-pointer"
            >
              <option value="Todos" className="bg-[#111]">Todas las Categorías</option>
              <option value="Hombres" className="bg-[#111]">Hombres</option>
              <option value="Mujeres" className="bg-[#111]">Mujeres</option>
              <option value="Unisex" className="bg-[#111]">Unisex</option>
            </select>

            {/* SORT BY SELECTOR */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-bold text-white/70">
              <ArrowUpDown className="w-3.5 h-3.5 text-white/40" />
              <select
                value={filterOptions.sortBy}
                onChange={(e) => setFilterOptions(prev => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent border-none outline-none text-white cursor-pointer font-bold"
              >
                <option value="popular" className="bg-[#111]">Más Populares</option>
                <option value="price-asc" className="bg-[#111]">Precio: Menor a Mayor</option>
                <option value="price-desc" className="bg-[#111]">Precio: Mayor a Menor</option>
                <option value="rating" className="bg-[#111]">Mejor Valorados</option>
                <option value="newest" className="bg-[#111]">Últimos Lanzamientos</option>
              </select>
            </div>

            {/* DISCOUNT ONLY TOGGLE */}
            <button
              onClick={() => setFilterOptions(prev => ({ ...prev, discountOnly: !prev.discountOnly }))}
              className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                filterOptions.discountOnly
                  ? 'bg-red-600 text-white border-red-500'
                  : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
              }`}
            >
              Ofertas
            </button>

            {/* RESET FILTERS BUTTON */}
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <X className="w-3.5 h-3.5" />
                Limpiar ({activeFiltersCount})
              </button>
            )}

          </div>
        </div>

        {/* PRODUCT GRID: 4 COLS DESKTOP, 2 COLS MOBILE */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(product.id)}
              />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="py-16 text-center bg-neutral-900/40 rounded-3xl border border-neutral-800 p-8 max-w-lg mx-auto">
            <AlertCircle className="w-12 h-12 text-[#E50914] mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-1">No se encontraron tenis</h3>
            <p className="text-xs text-neutral-400 mb-6">
              No hay productos que coincidan con los filtros seleccionados. Prueba a cambiar el término de búsqueda o la marca.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-3 bg-[#E50914] text-white font-bold text-xs rounded-xl hover:bg-red-700 transition-colors"
            >
              Restablecer Filtros
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
