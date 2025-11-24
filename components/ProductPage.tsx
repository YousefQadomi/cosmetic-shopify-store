import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

interface ProductPageProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBack: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ product, onAddToCart, onBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'shipping'>('description');
  const [selectedImage, setSelectedImage] = useState(product.image);

  // Use the images array if available, otherwise fallback to the single image repeated
  const galleryImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image, product.image, product.image, product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="text-sm text-gray-500 mb-8 hover:text-brand-900 flex items-center gap-2">
         &larr; Back to Shop
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-gray-50 overflow-hidden relative group">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div 
                key={i} 
                className={`aspect-square bg-gray-100 cursor-pointer overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-brand-900 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                onClick={() => setSelectedImage(img)}
              >
                <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h3 className="text-gray-500 uppercase tracking-widest text-sm mb-2">{product.brand}</h3>
          <h1 className="font-serif text-4xl lg:text-5xl text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center text-yellow-500 gap-1">
              {[...Array(5)].map((_, i) => (
                 <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4">{product.reviews} Reviews</span>
          </div>

          <p className="text-2xl font-medium text-gray-900 mb-8">${product.price.toFixed(2)}</p>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description} This luxurious formula is designed to integrate seamlessly into your daily ritual, providing effective results while pampering your senses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="flex border border-gray-300 w-32">
              <button 
                className="w-10 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <div className="flex-1 flex items-center justify-center font-medium text-gray-900">{quantity}</div>
              <button 
                className="w-10 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <button 
              onClick={() => onAddToCart(product, quantity)}
              className="flex-1 bg-brand-900 text-white py-4 font-medium uppercase tracking-widest hover:bg-brand-800 transition-colors shadow-lg hover:shadow-xl transform active:scale-95"
            >
              Add to Cart
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100 mb-8">
             <div className="flex items-center gap-3 text-sm text-gray-600">
               <Truck className="w-5 h-5 text-brand-900" />
               <span>Free Shipping over $50</span>
             </div>
             <div className="flex items-center gap-3 text-sm text-gray-600">
               <ShieldCheck className="w-5 h-5 text-brand-900" />
               <span>Authenticity Guaranteed</span>
             </div>
          </div>

          {/* Accordion/Tabs */}
          <div className="space-y-4">
             {['Description', 'Ingredients', 'Shipping'].map((tab) => (
               <div key={tab} className="border-b border-gray-100">
                 <button 
                   onClick={() => setActiveTab(tab.toLowerCase() as any)}
                   className="flex justify-between items-center w-full py-4 text-left font-serif text-lg text-gray-900"
                 >
                   {tab}
                   <ArrowRight className={`w-4 h-4 transform transition-transform ${activeTab === tab.toLowerCase() ? 'rotate-90' : ''}`} />
                 </button>
                 {activeTab === tab.toLowerCase() && (
                   <div className="pb-4 text-gray-600 text-sm leading-relaxed animate-fade-in">
                     {tab === 'Description' && "Full detailed description regarding the product benefits, usage instructions, and expert tips for application. Dermatologist tested and safe for sensitive skin."}
                     {tab === 'Ingredients' && "Aqua, Glycerin, Niacinamide, Sodium Hyaluronate, Tocopherol, Phenoxyethanol, Ethylhexylglycerin, Plant Extracts, Essential Oils."}
                     {tab === 'Shipping' && "Standard shipping takes 3-5 business days. Express shipping available at checkout. International shipping available to select countries. Returns accepted within 30 days."}
                   </div>
                 )}
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};