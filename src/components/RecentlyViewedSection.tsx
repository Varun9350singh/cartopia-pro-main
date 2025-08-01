import React from 'react';
import { Product } from '../types/product';
import SectionHeader from './SectionHeader';
import ProductCard from './ProductCard';

interface RecentlyViewedSectionProps {
  title: string;
  products: Product[];
}

const RecentlyViewedSection: React.FC<RecentlyViewedSectionProps> = ({
  title,
  products
}) => {
  return (
    <section className="mb-8">
      <SectionHeader title={title} />
      
      <div className="grid grid-cols-1 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewedSection;