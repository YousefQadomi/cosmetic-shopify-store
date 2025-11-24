import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { ProductPage } from './components/ProductPage';
import { CartDrawer } from './components/CartDrawer';
import { BeautyAdvisor } from './components/BeautyAdvisor';
import { ProductCard } from './components/ProductCard';
import { PageView, Product, CartItem } from './types';
import { MOCK_PRODUCTS } from './constants';
import { ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Navigation Handlers
  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    // Reset category if navigating to catalog generically (e.g. Shop All)
    // Specific category clicks will override this via handleCategoryClick
    if (page === 'CATALOG') {
      setSelectedCategory(undefined);
    }
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('PRODUCT_DETAIL');
    window.scrollTo(0, 0);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('CATALOG');
    window.scrollTo(0, 0);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Render Content
  const renderContent = () => {
    switch (currentPage) {
      case 'HOME':
        return (
          <>
            <Hero onShopNow={() => handleNavigate('CATALOG')} />
            
            {/* Featured Collection */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-brand-500 font-medium uppercase tracking-widest text-sm block mb-2">Editor's Pick</span>
                <h2 className="text-4xl font-serif text-gray-900">Best Sellers</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {MOCK_PRODUCTS.slice(0, 4).map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onClick={handleProductClick}
                    onAddToCart={(p) => handleAddToCart(p)}
                  />
                ))}
              </div>
              <div className="text-center mt-12">
                <button 
                  onClick={() => handleNavigate('CATALOG')}
                  className="inline-flex items-center gap-2 border-b border-gray-900 pb-1 text-gray-900 uppercase tracking-widest text-sm hover:text-brand-900 hover:border-brand-900 transition-colors"
                >
                  View All Products <ArrowRight size={16} />
                </button>
              </div>
            </section>

            {/* Brand Spotlight */}
            <section className="bg-brand-50 py-20 px-4">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                 <div className="order-2 md:order-1">
                   <img 
                     src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop" 
                     alt="Brand Story - Clean Beauty" 
                     className="w-full h-auto object-cover rounded-sm shadow-xl"
                   />
                 </div>
                 <div className="order-1 md:order-2 md:pl-12">
                   <h2 className="text-4xl font-serif text-gray-900 mb-6">Clean Beauty, <br/>Uncompromised.</h2>
                   <p className="text-gray-600 mb-8 leading-relaxed">
                     At Lumière, we believe that beauty should never come at the cost of your health or the environment. 
                     Our curated selection features brands that prioritize ethically sourced ingredients, sustainable packaging, and cruelty-free practices.
                   </p>
                   <button className="bg-brand-900 text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-brand-800 transition">
                     Read Our Story
                   </button>
                 </div>
              </div>
            </section>
          </>
        );
      case 'CATALOG':
        return (
          <Catalog 
            initialCategory={selectedCategory} 
            onProductClick={handleProductClick}
            onAddToCart={(p) => handleAddToCart(p)}
          />
        );
      case 'PRODUCT_DETAIL':
        return selectedProduct ? (
          <ProductPage 
            product={selectedProduct} 
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentPage('CATALOG')}
          />
        ) : null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        onCategoryClick={handleCategoryClick}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl mb-6">LUMIÈRE</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Curating the finest in luxury skincare and beauty. 
                Dedicated to radiance, inside and out.
              </p>
            </div>
            <div>
              <h4 className="uppercase tracking-widest text-sm font-medium mb-6">Shop</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><button onClick={() => {handleNavigate('CATALOG'); handleCategoryClick('Skincare')}} className="hover:text-white transition">Skincare</button></li>
                <li><button onClick={() => {handleNavigate('CATALOG'); handleCategoryClick('Makeup')}} className="hover:text-white transition">Makeup</button></li>
                <li><button onClick={() => {handleNavigate('CATALOG'); handleCategoryClick('Fragrance')}} className="hover:text-white transition">Fragrance</button></li>
                <li><button onClick={() => handleNavigate('CATALOG')} className="hover:text-white transition">New Arrivals</button></li>
              </ul>
            </div>
            <div>
              <h4 className="uppercase tracking-widest text-sm font-medium mb-6">Help</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Store Locator</a></li>
              </ul>
            </div>
            <div>
              <h4 className="uppercase tracking-widest text-sm font-medium mb-6">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and beauty tips.</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="bg-gray-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-brand-500" />
                <button className="bg-brand-900 px-4 py-2 hover:bg-brand-800 transition">OK</button>
              </div>
              <div className="flex gap-4 mt-6">
                <Instagram className="text-gray-400 hover:text-white cursor-pointer" />
                <Facebook className="text-gray-400 hover:text-white cursor-pointer" />
                <Twitter className="text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
            &copy; 2023 Lumière Beauty. All rights reserved. Designed for Shopify.
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
      />

      <BeautyAdvisor />
    </div>
  );
};

export default App;