import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/formatters';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { addToCart } = useCart();

  const [wishlistItems, setWishlistItems] = useState(() =>
    loadFromStorage(STORAGE_KEYS.WISHLIST, [])
  );

  useEffect(() => saveToStorage(STORAGE_KEYS.WISHLIST, wishlistItems), [wishlistItems]);

  const isInWishlist = (foodId) => wishlistItems.some((item) => item.id === foodId);

  const addToWishlist = (food) => {
    if (!isInWishlist(food.id)) {
      setWishlistItems((prev) => [food, ...prev]);
    }
  };

  const removeFromWishlist = (foodId) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  const toggleWishlist = (food) => {
    if (isInWishlist(food.id)) {
      removeFromWishlist(food.id);
      return false;
    } else {
      addToWishlist(food);
      return true;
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
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        moveToCart,
        clearWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
