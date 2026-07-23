import React, { useState } from 'react';
import { Product, CartItem, FilterOptions, BrandName, Category, AppViewMode } from './types';
import { PRODUCTS, HERO_SLIDES } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandBar } from './components/BrandBar';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { FigmaWireframeView } from './components/FigmaWireframeView';
import { OffersBanner } from './components/OffersBanner';
import { ContactModal } from './components/ContactModal';
import { UserModal } from './components/UserModal';
import { Footer } from './components/Footer';

export default function App() {
  const [viewMode, setViewMode] = useState<AppViewMode>('store');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    brand: 'Todas',
    category: 'Todos',
    searchQuery: '',
    sortBy: 'popular',
    discountOnly: false,
    minPrice: 0,
    maxPrice: 500
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-3']);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);

  // CART ACTIONS
  const handleAddToCart = (product: Product, size: number, color?: string, qty: number = 1) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedSize: size,
            selectedColor: color || product.colors[0],
            quantity: qty
          }
        ];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, size: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, size);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId && item.selectedSize === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, size: number) => {
    setCartItems(prev =>
      prev.filter(item => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  // WISHLIST ACTIONS
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds(prev =>
      prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
    );
  };

  // BRAND SELECTION & FILTER ACTION
  const handleSelectBrand = (brandName: BrandName | 'Todas') => {
    setFilterOptions(prev => ({ ...prev, brand: brandName }));
    if (viewMode === 'figma') setViewMode('store');
  };

  const handleSelectCategory = (category: Category | 'Todos') => {
    setFilterOptions(prev => ({ ...prev, category }));
    if (viewMode === 'figma') setViewMode('store');
  };

  const handleBuyNowFromHero = (brand?: BrandName) => {
    if (brand) {
      handleSelectBrand(brand);
    }
    const element = document.getElementById('catalog-grid');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const wishlistProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-600 selection:text-white flex flex-col justify-between relative overflow-x-hidden">
      
      {/* IMMERSIVE UI BACKGROUND ATMOSPHERE */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-red-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      {/* HEADER NAVBAR */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'contact') setIsContactOpen(true);
        }}
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          setFilterOptions(prev => ({ ...prev, searchQuery: q }));
        }}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenUserModal={() => setIsUserModalOpen(true)}
        onSelectBrand={handleSelectBrand}
        onSelectCategory={handleSelectCategory}
        products={PRODUCTS}
        onSelectProduct={setSelectedProductDetail}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* MAIN VIEW CONTENT */}
      {viewMode === 'figma' ? (
        <FigmaWireframeView />
      ) : (
        <main className="flex-1">
          {/* HERO SECTION */}
          <Hero
            onBuyNowClick={handleBuyNowFromHero}
            onSelectProduct={setSelectedProductDetail}
            featuredProduct={PRODUCTS[0]}
          />

          {/* BRAND IDENTITIES CAROUSEL BAR */}
          <BrandBar
            selectedBrand={filterOptions.brand}
            onSelectBrand={handleSelectBrand}
          />

          {/* OFFERS BANNER TICKER */}
          <OffersBanner
            onSelectBrand={handleSelectBrand}
          />

          {/* PRODUCT CATALOG GRID */}
          <div id="catalog-grid">
            <ProductGrid
              products={PRODUCTS}
              filterOptions={filterOptions}
              setFilterOptions={setFilterOptions}
              onSelectProduct={setSelectedProductDetail}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
            />
          </div>
        </main>
      )}

      {/* FOOTER */}
      <Footer
        onSelectBrand={handleSelectBrand}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* MODALS & DRAWERS */}
      <ProductDetailModal
        product={selectedProductDetail}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProductDetail ? wishlistIds.includes(selectedProductDetail.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
      />

    </div>
  );
}
