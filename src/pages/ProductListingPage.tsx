import React from 'react';
import ProductSection from '../components/ProductSection';
import TodaysDealsSection from '../components/TodaysDealsSection';
import RecentlyViewedSection from '../components/RecentlyViewedSection';
import { 
  customersBoughtProducts, 
  similarProducts, 
  phonesProducts, 
  recentlyViewedProducts,
  todaysDealsProducts 
} from '../lib/mockData';

const ProductListingPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <ProductSection 
        title="Customers ultimately bought" 
        sponsored={true} 
        products={customersBoughtProducts} 
      />

      <ProductSection 
        title="Similar Items" 
        sponsored={true} 
        products={similarProducts} 
      />

      <ProductSection 
        title="Cell Phones & Smartphones" 
        recommended={true} 
        products={phonesProducts} 
      />

      <RecentlyViewedSection 
        title="Your Recently Viewed Items" 
        products={recentlyViewedProducts} 
      />

      <TodaysDealsSection 
        title="Today's Deals" 
        subtitle="All With Free Shipping" 
        products={todaysDealsProducts} 
      />
    </div>
  );
};

export default ProductListingPage;