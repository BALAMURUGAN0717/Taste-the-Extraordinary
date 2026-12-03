import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCart } from './CartContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { addToCart } = useCart();

  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('rf_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const isInWishlist = (foodId) => {
    return wishlistItems.some(item => item.id === foodId);
  };

  const addToWishlist = (food) => {
    if (!isInWishlist(food.id)) {
      setWishlistItems(prev => [food, ...prev]);
    }
  };

  const removeFromWishlist = (foodId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== foodId));
  };

  const toggleWishlist = (food) => {
    if (isInWishlist(food.id)) {
      removeFromWishlist(food.id);
    } else {
      addToWishlist(food);
    }
  };

  const moveToCart = (food) => {
    addToCart(food, 1);
    removeFromWishlist(food.id);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      wishlistCount: wishlistItems.length,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      moveToCart,
      clearWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
