import { Product } from '../types/product';

// Customers ultimately bought section data
export const customersBoughtProducts: Product[] = [
  {
    id: '1',
    title: 'Beats Pill Portable Wireless Bluetooth Speaker - Matte Black',
    price: 73.99,
    originalPrice: 99.99,
    shipping: 7.50,
    condition: 'New (Other)',
    image: '/images/beats-pill.svg',
    rating: { value: 4.8, count: 99 },
    badge: 'LAST ONE',
    sold: null
  },
  {
    id: '2',
    title: 'Portable Bluetooth Speaker Waterproof BLACK - SHIPS IN 24 HRS',
    price: 47.99,
    originalPrice: null,
    shipping: 22.51,
    condition: 'New (Other)',
    image: '/images/portable-speaker.svg',
    rating: null,
    badge: null,
    sold: 37
  },
  {
    id: '3',
    title: 'Ultimate Ears HYPERBOOM IPx4 Portable & Home Wireless Bluetooth Speaker - Black',
    price: 199.95,
    originalPrice: null,
    shipping: 54.41,
    condition: 'Excellent - Refurbished',
    image: '/images/ultimate-ears.svg',
    rating: null,
    badge: 'ALMOST GONE',
    sold: 113
  },
  {
    id: '4',
    title: 'ION Audio Tailgater Tough - Rugged All-Weather Bluetooth Speaker',
    price: 59.99,
    originalPrice: 99.99,
    shipping: 30.81,
    condition: 'Pre-owned',
    image: '/images/ion-audio.svg',
    rating: null,
    badge: 'ALMOST GONE',
    sold: 318
  },
  {
    id: '5',
    title: 'Soundcore Motion Boom Outdoor Bluetooth Speaker Titanium Driver IPX7 Refurbish',
    price: 75.99,
    originalPrice: 109.99,
    shipping: 6.75,
    condition: 'Certified - Refurbished',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: 1120
  }
];

export const similarProducts: Product[] = [
  {
    id: '6',
    title: 'Pyle Bluetooth BoomBox Speaker System - Portable W/Built-in RGB Lights',
    price: 56.99,
    originalPrice: 89.99,
    shipping: 10.95,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.5, count: 42 },
    badge: null,
    sold: 377
  },
  {
    id: '7',
    title: 'Beats By Dr. Dre Beats Pill A3211 Bluetooth Wireless Speaker In Black',
    price: 69.99,
    originalPrice: null,
    shipping: 27.94,
    condition: 'Pre-owned',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null,
    watchers: 12
  },
  {
    id: '8',
    title: 'Pyle Wireless & Portable Bluetooth BoomBox Speaker System W/FM Radio',
    price: 39.99,
    originalPrice: 58.04,
    shipping: 54.83,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.2, count: 63 },
    badge: null,
    sold: 25
  },
  {
    id: '9',
    title: 'JBL Wireless Bluetooth Speaker Portable Waterproof Rechargeable',
    price: 53.99,
    originalPrice: 79.99,
    shipping: 8.95,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.7, count: 89 },
    badge: 'TOP RATED',
    sold: 56
  },
  {
    id: '10',
    title: 'Bluetooth Speaker Waterproof Portable Wireless Bass Stereo Red',
    price: 29.99,
    originalPrice: 49.99,
    shipping: 0,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.8, count: 120 },
    badge: 'BEST SELLER',
    sold: 835
  }
];

export const phonesProducts: Product[] = [
  {
    id: '11',
    title: 'NEW Sealed Nuovo Apple iPhone 1st 2G 8GB 8 GB NEW SEALED Very Rare',
    price: 599.00,
    originalPrice: null,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '12',
    title: 'Samsung Galaxy S24 Ultra Android Smartphone Titanium Black 256GB Unlocked',
    price: 949.00,
    originalPrice: 1299.99,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.9, count: 245 },
    badge: null,
    sold: 89
  },
  {
    id: '13',
    title: 'iPhone 14 Pro (Gen) 256GB 5G Unlocked',
    price: 624.00,
    originalPrice: 999.00,
    shipping: null,
    condition: 'Refurbished',
    image: '/placeholder.svg',
    rating: { value: 4.7, count: 156 },
    badge: null,
    sold: 42
  },
  {
    id: '14',
    title: 'NEW Google Pixel 7a 5GB RAM 128GB Unlocked Phone Blue',
    price: 329.00,
    originalPrice: 499.00,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '15',
    title: 'Samsung Galaxy S23+ PLUS 5G 8GB RAM 256GB Unlocked Smartphone',
    price: 629.00,
    originalPrice: 999.99,
    shipping: null,
    condition: 'Open Box',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '16',
    title: 'Samsung Galaxy S22 Ultra 5G 128GB Unlocked Smartphone',
    price: 774.99,
    originalPrice: null,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: { value: 4.6, count: 178 },
    badge: null,
    sold: 65
  }
];

export const recentlyViewedProducts: Product[] = [
  {
    id: '17',
    title: 'Apple iPhone 14 Plus 128GB Unlocked Very Good Condition',
    price: 649.99,
    originalPrice: 899.99,
    shipping: null,
    condition: 'Very Good Condition',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  }
];

export const todaysDealsProducts: Product[] = [
  {
    id: '18',
    title: 'Ego Cordless Hedge Trimmer Brushless 56V Certified Refurbished',
    price: 129.99,
    originalPrice: 199.99,
    shipping: null,
    condition: 'Certified Refurbished',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '19',
    title: 'Samsung Galaxy Buds Pro SM-R190 Excellent',
    price: 49.99,
    originalPrice: 199.99,
    shipping: null,
    condition: 'Excellent',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '20',
    title: 'Apple Watch Series SE (2nd Gen) GPS Cellular 40mm Smart Watch',
    price: 159.99,
    originalPrice: 249.99,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '21',
    title: 'Beats Fit Pro Earbuds Wireless Bluetooth Speaker USB-C',
    price: 129.99,
    originalPrice: 199.99,
    shipping: null,
    condition: 'New',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  },
  {
    id: '22',
    title: 'Apple iPhone Very Good Condition',
    price: 599.99,
    originalPrice: 799.99,
    shipping: null,
    condition: 'Very Good Condition',
    image: '/placeholder.svg',
    rating: null,
    badge: null,
    sold: null
  }
];