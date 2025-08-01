import { useState, useEffect } from 'react';

/**
 * Custom hook for managing a product wishlist
 * @returns Methods and state for wishlist management
 */
export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);

  // Load wishlist from localStorage on initial render
  useEffect(() => {
    const savedWishlist = localStorage.getItem('cartopia-wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Failed to parse wishlist from localStorage:', error);
        setWishlistItems([]);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartopia-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  /**
   * Add a product to the wishlist
   * @param productId - The ID of the product to add
   */
  const addToWishlist = (productId: string) => {
    if (!wishlistItems.includes(productId)) {
      setWishlistItems([...wishlistItems, productId]);
    }
  };

  /**
   * Remove a product from the wishlist
   * @param productId - The ID of the product to remove
   */
  const removeFromWishlist = (productId: string) => {
    setWishlistItems(wishlistItems.filter(id => id !== productId));
  };

  /**
   * Toggle a product's wishlist status
   * @param productId - The ID of the product to toggle
   */
  const toggleWishlist = (productId: string) => {
    if (wishlistItems.includes(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  /**
   * Check if a product is in the wishlist
   * @param productId - The ID of the product to check
   * @returns True if the product is in the wishlist
   */
  const isInWishlist = (productId: string): boolean => {
    return wishlistItems.includes(productId);
  };

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  };
}