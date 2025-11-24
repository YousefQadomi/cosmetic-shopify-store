import React from 'react';
import { PageView } from '../types';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative bg-gray-900 h-[80vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop"
          alt="Luxury Skincare Collection"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-xl animate-fade-in-up">
          <h2 className="text-brand-200 font-medium tracking-widest uppercase text-sm mb-4">New Collection</h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
            Redefine Your <br/>
            <span className="italic">Radiance</span>
          </h1>
          <p className="text-lg text-gray-200 mb-8 font-light">
            Discover the new era of clean beauty. Scientifically formulated, ethically sourced, and designed to make you glow from within.
          </p>
          <button 
            onClick={onShopNow}
            className="bg-white text-gray-900 px-8 py-4 font-medium tracking-widest uppercase hover:bg-brand-100 transition-colors duration-300 shadow-lg hover:shadow-white/20"
          >
            Shop The Collection
          </button>
        </div>
      </div>
    </div>
  );
};