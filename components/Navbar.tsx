import React, { useState } from 'react';
import { Menu, ShoppingBag, Search, X } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { PageView } from '../types';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (page: PageView) => void;
  onCategoryClick: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onNavigate, onCategoryClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-900 hover:text-brand-900 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <button onClick={() => onNavigate('HOME')} className="font-serif text-2xl font-bold tracking-tight text-gray-900">
              LUMIÈRE
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('HOME')} className="text-sm font-medium text-gray-700 hover:text-brand-900 tracking-wide uppercase">Home</button>
            <button onClick={() => onNavigate('CATALOG')} className="text-sm font-medium text-gray-700 hover:text-brand-900 tracking-wide uppercase">Shop All</button>
            {CATEGORIES.slice(0, 3).map(cat => (
              <button 
                key={cat} 
                onClick={() => { onNavigate('CATALOG'); onCategoryClick(cat); }}
                className="text-sm font-medium text-gray-700 hover:text-brand-900 tracking-wide uppercase"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-brand-900 transition-colors p-2">
              <Search size={20} />
            </button>
            <button 
              onClick={onCartClick}
              className="relative text-gray-900 hover:text-brand-900 transition-colors p-2"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-900 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button 
              onClick={() => { onNavigate('HOME'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-3 text-base font-medium text-gray-900 hover:bg-brand-50"
            >
              Home
            </button>
            <button 
              onClick={() => { onNavigate('CATALOG'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-3 text-base font-medium text-gray-900 hover:bg-brand-50"
            >
              Shop All
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => { onNavigate('CATALOG'); onCategoryClick(cat); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-brand-50"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
