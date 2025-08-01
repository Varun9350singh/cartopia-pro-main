import React from 'react';
import { Product } from '../types/product';
import SectionHeader from './SectionHeader';
import { Heart } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';

interface TodaysDealsSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
}

const TodaysDealsSection: React.FC<TodaysDealsSectionProps> = ({
  title,
  subtitle,
  products
}) => {
  const { isInWishlist, toggleWishlist } = useWishlist();

  return (
    <section className="mb-8">
      <SectionHeader title={title} subtitle={subtitle} />
      
      <div className="flex items-center space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {/* Featured card */}
        <div className="min-w-[200px] bg-black rounded-lg p-6 flex flex-col items-center justify-center text-white">
          <h3 className="font-bold text-xl mb-4">{title}</h3>
          {subtitle && <p className="text-sm mb-4">{subtitle}</p>}
          <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
            Shop now
          </button>
        </div>
        
        {/* Product cards */}
        {products.map(product => {
          const inWishlist = isInWishlist(product.id);
          
          return (
            <div key={product.id} className="min-w-[200px] bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 relative">
              {/* Wishlist button */}
              <button 
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors duration-200 z-10 shadow-sm"
                onClick={() => toggleWishlist(product.id)}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart 
                  className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-500'} hover:text-red-500 transition-colors duration-200`} 
                />
              </button>
              
              {/* Product badge */}
              {product.badge && (
                <div className="absolute top-2 left-2 z-10">
                  <span className="inline-block bg-red-100 text-red-800 text-xs font-medium px-2 py-0.5 rounded">
                    {product.badge}
                  </span>
                </div>
              )}
              
              {/* Product image */}
              <div className="h-40 bg-white flex items-center justify-center p-2 border-b">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="max-h-full object-contain" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/placeholder.svg';
                  }}
                />
              </div>
              
              {/* Product info */}
              <div className="p-3">
                <h3 className="text-sm font-medium truncate" title={product.title}>{product.title}</h3>
                <div className="flex items-baseline mt-1">
                  <span className="text-red-600 font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 text-xs line-through ml-2">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TodaysDealsSection;