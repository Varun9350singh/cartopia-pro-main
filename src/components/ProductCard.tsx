import React from 'react';
import { Product } from '../types/product';
import { Heart } from 'lucide-react';
import { formatPrice, calculateDiscount } from '../lib/utils';
import { useWishlist } from '../hooks/useWishlist';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="bg-white rounded-md overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 relative">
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
      <div className="h-48 bg-gray-50 flex items-center justify-center p-4 relative border-b">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full max-w-full object-contain" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder.svg';
          }}
        />
      </div>
      
      {/* Product info */}
      <div className="p-3 space-y-2">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 h-10" title={product.title}>
          {product.title}
        </h3>
        
        <div className="flex flex-col space-y-1">
          {/* Condition */}
          <div className="text-xs text-gray-500">
            {product.condition}
          </div>
          
          {/* Price */}
          <div className="flex items-baseline">
            <span className="text-base font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {product.originalPrice && product.price && (
              <span className="ml-2 text-xs text-green-600">
                {calculateDiscount(product.originalPrice, product.price)}
              </span>
            )}
          </div>
          
          {/* Shipping */}
          {product.shipping !== null && (
            <div className="text-xs text-gray-500">
              + {formatPrice(product.shipping)} shipping
            </div>
          )}
          
          {/* Rating */}
          {product.rating && (
            <div className="flex items-center">
              <div className="flex items-center">
                <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <span className="text-xs font-semibold ml-1">{product.rating.value}</span>
              </div>
              <span className="text-xs text-gray-500 ml-1">({product.rating.count})</span>
            </div>
          )}
          
          {/* Top Rated Plus */}
          {product.rating && product.rating.value >= 4.5 && (
            <div className="flex items-center">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                Top Rated Plus
              </span>
            </div>
          )}
          
          {/* Seller rating */}
          {product.id === '1' && (
            <div className="text-xs text-gray-500">
              Seller with 99.8% positive feedback
            </div>
          )}
          
          {/* Sold count */}
          {product.sold && (
            <div className="text-xs text-gray-500">
              {product.sold} sold
            </div>
          )}
          
          {/* Watchers */}
          {product.watchers && (
            <div className="text-xs text-gray-500">
              {product.watchers} watchers
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;