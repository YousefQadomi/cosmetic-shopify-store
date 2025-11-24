import React, { useState, useMemo, useEffect } from 'react';
import { Product, FilterState } from '../types';
import { MOCK_PRODUCTS, CATEGORIES, BRANDS } from '../constants';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

interface CatalogProps {
  initialCategory?: string;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ initialCategory, onProductClick, onAddToCart }) => {
  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory || null,
    brand: null,
    minPrice: 0,
    maxPrice: 200
  });

  const [showFilters, setShowFilters] = useState(false);

  // Update internal state if the prop changes (e.g. from Navbar navigation)
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: initialCategory || null
    }));
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.brand && p.brand !== filters.brand) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      return true;
    });
  }, [filters]);

  const toggleFilter = (type: 'category' | 'brand', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type] === value ? null : value
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-baseline mb-8">
        <h1 className="text-4xl font-serif text-gray-900">
          {filters.category || "All Products"}
        </h1>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-gray-600 hover:text-gray-900 lg:hidden"
        >
          <SlidersHorizontal size={18} /> Filters
        </button>
      </div>

      <div className="flex gap-12">
        {/* Sidebar Filters */}
        <div className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          
          <div className="mb-8">
            <h3 className="font-serif text-lg mb-4">Categories</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <div key={cat} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`cat-${cat}`}
                    checked={filters.category === cat}
                    onChange={() => toggleFilter('category', cat)}
                    className="h-4 w-4 text-brand-900 border-gray-300 rounded focus:ring-brand-500"
                  />
                  <label htmlFor={`cat-${cat}`} className="ml-3 text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
                    {cat}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-serif text-lg mb-4">Brands</h3>
            <div className="space-y-2">
              {BRANDS.map(brand => (
                <div key={brand} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`brand-${brand}`}
                    checked={filters.brand === brand}
                    onChange={() => toggleFilter('brand', brand)}
                    className="h-4 w-4 text-brand-900 border-gray-300 rounded focus:ring-brand-500"
                  />
                  <label htmlFor={`brand-${brand}`} className="ml-3 text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
                    {brand}
                  </label>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50">
              <p className="text-gray-500">No products match your criteria.</p>
              <button 
                onClick={() => setFilters({category: null, brand: null, minPrice: 0, maxPrice: 200})}
                className="mt-4 text-brand-900 font-medium underline"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={onProductClick}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};