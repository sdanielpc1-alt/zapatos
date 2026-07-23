import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Layout, 
  Percent, 
  Layers, 
  ArrowRight,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { Product, BrandName, Category, AppViewMode } from '../types';
import { BRANDS } from '../data/products';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenUserModal: () => void;
  onSelectBrand: (brand: BrandName | 'Todas') => void;
  onSelectCategory: (cat: Category | 'Todos') => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  viewMode: AppViewMode;
  setViewMode: (mode: AppViewMode) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenUserModal,
  onSelectBrand,
  onSelectCategory,
  products,
  onSelectProduct,
  viewMode,
  setViewMode
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brandsDropdownOpen, setBrandsDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered search results for autocomplete
  const searchResults = searchQuery.trim() === '' ? [] : products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleBrandClick = (brandName: BrandName) => {
    onSelectBrand(brandName);
    setActiveTab('brands');
    setBrandsDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (tabKey: string) => {
    setActiveTab(tabKey);
    if (tabKey === 'home') {
      onSelectBrand('Todas');
      onSelectCategory('Todos');
    } else if (tabKey === 'men') {
      onSelectCategory('Hombres');
    } else if (tabKey === 'women') {
      onSelectCategory('Mujeres');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/40 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      {/* Top Banner Ticker */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 text-white text-xs py-1.5 px-4 font-semibold tracking-wider text-center flex items-center justify-center gap-3 overflow-hidden">
        <span className="flex items-center gap-1.5 uppercase tracking-widest text-[11px]">
          <Flame className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
          DROP EXCLUSIVO HYPERVAULT: HASTA 30% OFF EN JORDAN & NIKE
        </span>
        <span className="hidden md:inline-block text-white/50">|</span>
        <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-white/90">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> ENVÍOS GRATIS A TODO EL MUNDO EN COMPRAS &gt; $99
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">

          {/* LOGO VECTORIAL & ICONO IMMERSIVE */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center rotate-3 shadow-lg shadow-red-600/20 group-hover:rotate-0 transition-transform">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline>
                <polyline points="7.5 19.79 7.5 14.6 3 12"></polyline>
                <polyline points="21 12 16.5 14.6 16.5 19.79"></polyline>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1 font-black text-2xl tracking-tighter text-white font-sans uppercase">
                HYPER<span className="text-red-600">VAULT</span>
              </div>
            </div>
          </div>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
            <button 
              onClick={() => handleNavClick('home')}
              className={`transition-colors relative py-1 ${activeTab === 'home' ? 'text-white border-b-2 border-red-600 pb-0.5' : 'hover:text-white'}`}
            >
              Home
            </button>

            {/* MARCAS DROPDOWN */}
            <div className="relative" onMouseEnter={() => setBrandsDropdownOpen(true)} onMouseLeave={() => setBrandsDropdownOpen(false)}>
              <button 
                onClick={() => setActiveTab('brands')}
                className={`flex items-center gap-1 transition-colors py-1 ${activeTab === 'brands' ? 'text-white border-b-2 border-red-600 pb-0.5' : 'hover:text-white'}`}
              >
                Marcas
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${brandsDropdownOpen ? 'rotate-180 text-red-500' : ''}`} />
              </button>

              {brandsDropdownOpen && (
                <div className="absolute top-full -left-4 w-72 bg-[#0d0d0d]/95 border border-white/10 rounded-2xl p-3 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-3 py-1.5 border-b border-white/10 mb-2">
                    Marcas Destacadas
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {Object.values(BRANDS).map((brand) => (
                      <button
                        key={brand.id}
                        onClick={() => handleBrandClick(brand.id)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 transition-all text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <span 
                            className="w-3 h-3 rounded-full shadow-sm" 
                            style={{ backgroundColor: brand.accentColor }} 
                          />
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-red-500 transition-colors">{brand.name}</div>
                            <div className="text-[10px] text-neutral-400">{brand.tagline}</div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNavClick('men')}
              className={`transition-colors relative py-1 ${activeTab === 'men' ? 'text-white border-b-2 border-red-600 pb-0.5' : 'hover:text-white'}`}
            >
              Hombres
            </button>

            <button 
              onClick={() => handleNavClick('women')}
              className={`transition-colors relative py-1 ${activeTab === 'women' ? 'text-white border-b-2 border-red-600 pb-0.5' : 'hover:text-white'}`}
            >
              Mujeres
            </button>

            <button 
              onClick={() => handleNavClick('offers')}
              className="flex items-center gap-1 text-red-500 hover:text-red-400 font-bold tracking-widest uppercase transition-colors relative py-1"
            >
              <Percent className="w-3.5 h-3.5" />
              Drops
            </button>

            <button 
              onClick={() => handleNavClick('contact')}
              className={`transition-colors relative py-1 ${activeTab === 'contact' ? 'text-white border-b-2 border-red-600 pb-0.5' : 'hover:text-white'}`}
            >
              Contacto
            </button>
          </nav>

          {/* SEARCH BAR WITH IMMERSIVE STYLE */}
          <div className="hidden md:block relative flex-1 max-w-xs xl:max-w-sm" ref={searchRef}>
            <div className={`relative flex items-center bg-white/5 border rounded-full px-4 py-1.5 text-xs text-white transition-all ${searchFocused ? 'border-red-600 ring-2 ring-red-600/20 bg-black/80' : 'border-white/10 hover:border-white/20'}`}>
              <Search className="w-4 h-4 text-white/40 mr-2.5 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search kicks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                className="bg-transparent border-none outline-none w-full text-white placeholder-white/40 font-medium text-xs"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-white/40 hover:text-white ml-1">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* AUTOCOMPLETE SUGGESTION POPOVER */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 mt-2 w-full bg-[#0d0d0d]/95 border border-white/10 rounded-2xl shadow-2xl p-2 z-50 max-h-80 overflow-y-auto divide-y divide-white/10 backdrop-blur-xl">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onSelectProduct(item);
                        setSearchFocused(false);
                      }}
                      className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer transition-colors"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-10 h-10 object-cover rounded-lg bg-neutral-900"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">{item.brand}</div>
                        <div className="text-xs font-bold text-white truncate">{item.name}</div>
                        <div className="text-xs font-bold text-red-500">${item.price} USD</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-neutral-400">
                    No se encontraron tenis para "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* QUICK ACTIONS & MODE SWITCHER */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* FIGMA / STORE VIEW TOGGLE BUTTON */}
            <button
              onClick={() => setViewMode(viewMode === 'store' ? 'figma' : 'store')}
              title={viewMode === 'store' ? 'Ver Wireframe y Especificaciones Figma' : 'Ver Tienda Interactiva'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                viewMode === 'figma' 
                  ? 'bg-purple-600 text-white border-purple-400 ring-2 ring-purple-500/30' 
                  : 'bg-white/5 border-white/10 text-neutral-300 hover:border-purple-500/50 hover:text-white'
              }`}
            >
              <Layout className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden xl:inline">{viewMode === 'figma' ? 'Modo Spec' : 'Figma Spec'}</span>
            </button>

            {/* USER PROFILE BUTTON */}
            <button 
              onClick={onOpenUserModal}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all"
              title="Mi Cuenta"
            >
              <User className="w-4 h-4" />
            </button>

            {/* WISHLIST BUTTON */}
            <button 
              onClick={onOpenWishlist}
              className="relative p-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all"
              title="Lista de Deseos"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* SHOPPING CART BUTTON */}
            <button 
              onClick={onOpenCart}
              className="relative p-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* MOBILE HAMBURGER MENU TOGGLE */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE SEARCH & MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          
          {/* Mobile Search Input */}
          <div className="mb-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs">
              <Search className="w-4 h-4 text-white/40 mr-2" />
              <input 
                type="text" 
                placeholder="Search kicks..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent w-full text-white outline-none placeholder-white/40 text-xs"
              />
            </div>
          </div>

          <nav className="flex flex-col gap-2 font-bold text-sm">
            <button 
              onClick={() => handleNavClick('home')}
              className={`p-3 rounded-xl text-left flex items-center justify-between ${activeTab === 'home' ? 'bg-red-600 text-white' : 'text-neutral-300 hover:bg-white/10'}`}
            >
              <span>Home</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Marcas</div>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(BRANDS).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleBrandClick(b.id)}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white text-left flex items-center gap-2 hover:bg-white/10"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.accentColor }} />
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => handleNavClick('men')}
              className={`p-3 rounded-xl text-left ${activeTab === 'men' ? 'bg-white/10 text-white' : 'text-neutral-300 hover:bg-white/10'}`}
            >
              Hombres
            </button>

            <button 
              onClick={() => handleNavClick('women')}
              className={`p-3 rounded-xl text-left ${activeTab === 'women' ? 'bg-white/10 text-white' : 'text-neutral-300 hover:bg-white/10'}`}
            >
              Mujeres
            </button>

            <button 
              onClick={() => handleNavClick('offers')}
              className="p-3 rounded-xl text-left text-red-500 font-bold bg-red-600/10 border border-red-600/30 flex items-center justify-between"
            >
              <span>Drops Exclusivos</span>
              <Percent className="w-4 h-4" />
            </button>

            <button 
              onClick={() => handleNavClick('contact')}
              className="p-3 rounded-xl text-left text-neutral-300 hover:bg-white/10"
            >
              Contacto
            </button>

            <button
              onClick={() => {
                setViewMode(viewMode === 'store' ? 'figma' : 'store');
                setMobileMenuOpen(false);
              }}
              className="mt-2 p-3 rounded-xl bg-purple-900/40 border border-purple-700/50 text-purple-300 font-bold text-center flex items-center justify-center gap-2"
            >
              <Layout className="w-4 h-4" />
              <span>Ver Wireframe Figma & Specs</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
