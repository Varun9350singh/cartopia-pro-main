import React from 'react';
import { Product } from '../types/product';
import ProductCard from './ProductCard';
import { ChevronRight } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      <div className="flex items-center justify-center">
        <button 
          className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
          aria-label="View more products"
        >
          <ChevronRight className="h-5 w-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default ProductGrid;