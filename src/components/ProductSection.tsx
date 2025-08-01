import React from 'react';
import { Product } from '../types/product';
import ProductGrid from './ProductGrid';
import SectionHeader from './SectionHeader';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  sponsored?: boolean;
  recommended?: boolean;
  products: Product[];
  seeAllLink?: string;
  layout?: 'grid' | 'carousel';
}

const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  subtitle,
  sponsored = false,
  recommended = false,
  products,
  seeAllLink = '#',
  layout = 'grid'
}) => {
  return (
    <section className="mb-8">
      <SectionHeader 
        title={title} 
        subtitle={subtitle} 
        sponsored={sponsored} 
        recommended={recommended} 
      />
      
      {layout === 'grid' ? (
        <ProductGrid products={products} />
      ) : (
        <div className="flex items-center space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {products.map(product => (
            <div key={product.id} className="min-w-[200px] bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="h-40 bg-white flex items-center justify-center p-2 relative">
                {product.badge && (
                  <div className="absolute top-2 left-2 z-10">
                    <span className="inline-block bg-red-100 text-red-800 text-xs font-medium px-2 py-0.5 rounded">
                      {product.badge}
                    </span>
                  </div>
                )}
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
              <div className="p-3">
                <h3 className="text-sm font-medium truncate" title={product.title}>{product.title}</h3>
                <div className="flex items-baseline mt-1">
                  <span className="text-base font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 text-xs line-through ml-2">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductSection;