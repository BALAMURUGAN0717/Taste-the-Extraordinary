import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRestaurant } from './RestaurantContext';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/formatters';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { coupons } = useRestaurant();

  const [cartItems, setCartItems] = useState(() => loadFromStorage(STORAGE_KEYS.CART, []));
  const [appliedCoupon, setAppliedCoupon] = useState(() => loadFromStorage(STORAGE_KEYS.COUPON, null));
  const [couponFeedback, setCouponFeedback] = useState({ error: '', success: '' });
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => saveToStorage(STORAGE_KEYS.CART, cartItems), [cartItems]);
  useEffect(() => saveToStorage(STORAGE_KEYS.COUPON, appliedCoupon), [appliedCoupon]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = Number(
    cartItems.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0).toFixed(2)
  );

  // Dynamically revalidate applied coupon whenever subtotal or coupons catalog changes
  useEffect(() => {
    if (!appliedCoupon) return;

    const latestCoupon = coupons.find(
      (c) => c.code.toUpperCase() === appliedCoupon.code.toUpperCase() && c.isActive
    );

    if (!latestCoupon) {
      setAppliedCoupon(null);
      setCouponFeedback({
        error: `Promo code ${appliedCoupon.code} is no longer active.`,
        success: ''
      });
      return;
    }

    if (cartItems.length === 0) {
      setAppliedCoupon(null);
      setCouponFeedback({ error: '', success: '' });
      return;
    }

    if (latestCoupon.minOrderAmount && subtotal < latestCoupon.minOrderAmount) {
      setAppliedCoupon(null);
      setCouponFeedback({
        error: `Coupon ${latestCoupon.code} removed: minimum order is ₹${latestCoupon.minOrderAmount}.`,
        success: ''
      });
    } else if (
      latestCoupon.discountPercent !== appliedCoupon.discountPercent ||
      latestCoupon.discountFlat !== appliedCoupon.discountFlat ||
      latestCoupon.maxDiscount !== appliedCoupon.maxDiscount
    ) {
      setAppliedCoupon(latestCoupon);
    }
  }, [subtotal, cartItems.length, coupons, appliedCoupon]);

  // Delivery Fee: Free above ₹500, otherwise ₹40
  const deliveryFee = cartItems.length === 0 ? 0 : subtotal >= 500 ? 0 : 40;

  let rawDiscount = 0;
  if (appliedCoupon && subtotal > 0) {
    if (appliedCoupon.discountPercent > 0) {
      const percentVal = (subtotal * appliedCoupon.discountPercent) / 100;
      rawDiscount = appliedCoupon.maxDiscount
        ? Math.min(percentVal, appliedCoupon.maxDiscount)
        : percentVal;
    } else if (appliedCoupon.discountFlat > 0) {
      rawDiscount = Math.min(appliedCoupon.discountFlat, subtotal);
    }
  }
  const discountAmount = Number(rawDiscount.toFixed(2));

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = cartItems.length === 0 ? 0 : Number((taxableAmount * 0.05).toFixed(2));
  const totalAmount =
    cartItems.length === 0 ? 0 : Number((taxableAmount + deliveryFee + taxAmount).toFixed(2));

  const addToCart = (food, quantity = 1, options = {}) => {
    const portionSize = options.portionSize || 'Regular';
    const spiceLevel = options.spiceLevel || food.spiceLevel || 'Medium';
    const unitPrice =
      options.unitPrice !== undefined
        ? Number(options.unitPrice)
        : portionSize === 'Sharing Handi'
          ? Math.round(Number(food.price) * 1.65)
          : Number(food.price);

    const cartKey = `${food.id}__${portionSize}__${spiceLevel}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => (item.cartKey || item.id) === cartKey);
      if (existing) {
        return prev.map((item) =>
          (item.cartKey || item.id) === cartKey
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: food.id,
          name: food.name,
          price: unitPrice,
          originalPrice: food.originalPrice,
          image: food.image,
          isVeg: food.isVeg,
          category: food.category,
          portionSize,
          spiceLevel,
          quantity: Math.min(20, Math.max(1, quantity))
        }
      ];
    });
  };

  const removeFromCart = (keyOrId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cartKey !== keyOrId && item.id !== keyOrId)
    );
  };

  const updateQuantity = (keyOrId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(keyOrId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === keyOrId || item.id === keyOrId
          ? { ...item, quantity: Math.min(20, Math.max(1, newQuantity)) }
          : item
      )
    );
  };

  const getFoodQuantityInCart = (foodId) => {
    return cartItems
      .filter((item) => item.id === foodId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponFeedback({ error: '', success: '' });
  };

  const applyCoupon = (couponCode) => {
    setCouponFeedback({ error: '', success: '' });
    if (!couponCode || !couponCode.trim()) {
      setCouponFeedback({ error: 'Please enter a promo code.', success: '' });
      return false;
    }

    const code = couponCode.trim().toUpperCase();
    if (appliedCoupon && appliedCoupon.code === code) {
      setCouponFeedback({ error: `Promo code ${code} is already active.`, success: '' });
      return false;
    }

    const foundCoupon = coupons.find((c) => c.code.toUpperCase() === code && c.isActive);
    if (!foundCoupon) {
      setCouponFeedback({
        error: `Invalid promo code "${code}". Browse active offers for valid codes.`,
        success: ''
      });
      return false;
    }

    if (foundCoupon.minOrderAmount && subtotal < foundCoupon.minOrderAmount) {
      setCouponFeedback({
        error: `"${code}" requires a minimum order of ₹${foundCoupon.minOrderAmount}. Add ₹${(
          foundCoupon.minOrderAmount - subtotal
        ).toFixed(0)} more.`,
        success: ''
      });
      return false;
    }

    setAppliedCoupon(foundCoupon);
    setCouponFeedback({
      error: '',
      success: `Applied ${code}! Savings unlocked.`
    });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponFeedback({ error: '', success: 'Coupon removed.' });
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        deliveryFee,
        discountAmount,
        taxAmount,
        totalAmount,
        appliedCoupon,
        couponFeedback,
        isCartDrawerOpen,
        openCartDrawer: () => setIsCartDrawerOpen(true),
        closeCartDrawer: () => setIsCartDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        getFoodQuantityInCart,
        clearCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
