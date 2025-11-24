import React from 'react';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  return (
    <div className="group cursor-pointer flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4" onClick={() => onClick(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.tags.map(tag => (
              <span key={tag} className="bg-white/90 backdrop-blur text-xs font-medium px-2 py-1 uppercase tracking-wide text-gray-900">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="w-full bg-white text-gray-900 py-3 text-sm font-medium uppercase tracking-wider hover:bg-brand-900 hover:text-white transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow" onClick={() => onClick(product)}>
        <div className="flex justify-between items-start mb-1">
           <h3 className="text-sm text-gray-500 uppercase tracking-wide">{product.brand}</h3>
           <div className="flex items-center text-yellow-500 text-xs gap-0.5">
             <Star className="w-3 h-3 fill-current" />
             <span>{product.rating}</span>
           </div>
        </div>
        <h2 className="font-serif text-lg text-gray-900 leading-snug mb-2 group-hover:text-brand-900 transition-colors">
          {product.name}
        </h2>
        <p className="text-gray-900 font-medium mt-auto">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};
