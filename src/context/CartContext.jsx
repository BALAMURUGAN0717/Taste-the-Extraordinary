import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRestaurant } from './RestaurantContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { coupons } = useRestaurant();

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_applied_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [couponFeedback, setCouponFeedback] = useState({ error: '', success: '' });

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('rf_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('rf_applied_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  // Calculations
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Delivery charge rule: Free delivery above ₹500, else ₹40 (if cart has items)
  const deliveryFee = cartItems.length === 0 ? 0 : (subtotal >= 500 ? 0 : 40);

  // Coupon discount calculation
  let discountAmount = 0;
  if (appliedCoupon && subtotal > 0) {
    if (appliedCoupon.discountPercent > 0) {
      const percentVal = (subtotal * appliedCoupon.discountPercent) / 100;
      discountAmount = appliedCoupon.maxDiscount ? Math.min(percentVal, appliedCoupon.maxDiscount) : percentVal;
    } else if (appliedCoupon.discountFlat > 0) {
      discountAmount = Math.min(appliedCoupon.discountFlat, subtotal);
    }
  }

  // Tax calculation: 5% GST on (subtotal - discountAmount)
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = cartItems.length === 0 ? 0 : Number((taxableAmount * 0.05).toFixed(2));

  // Final Total
  const totalAmount = cartItems.length === 0 ? 0 : Number((taxableAmount + deliveryFee + taxAmount).toFixed(2));

  // Cart operations
  const addToCart = (food, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === food.id);
      if (existing) {
        return prev.map(item =>
          item.id === food.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prev, {
          id: food.id,
          name: food.name,
          price: food.price,
          originalPrice: food.originalPrice,
          image: food.image,
          isVeg: food.isVeg,
          category: food.category,
          quantity: quantity
        }];
      }
    });
  };

  const removeFromCart = (foodId) => {
    setCartItems(prev => prev.filter(item => item.id !== foodId));
  };

  const updateQuantity = (foodId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setCartItems(prev => prev.map(item =>
      item.id === foodId ? { ...item, quantity: Math.min(20, Math.max(1, newQuantity)) } : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponFeedback({ error: '', success: '' });
  };

  // Coupon application logic
  const applyCoupon = (couponCode) => {
    setCouponFeedback({ error: '', success: '' });
    if (!couponCode || !couponCode.trim()) {
      setCouponFeedback({ error: 'Please enter a coupon code.', success: '' });
      return false;
    }

    const code = couponCode.trim().toUpperCase();

    if (appliedCoupon && appliedCoupon.code === code) {
      setCouponFeedback({ error: `Coupon ${code} is already applied!`, success: '' });
      return false;
    }

    const foundCoupon = coupons.find(c => c.code.toUpperCase() === code && c.isActive);

    if (!foundCoupon) {
      setCouponFeedback({ error: `Invalid coupon code "${code}". Please check available offers.`, success: '' });
      return false;
    }

    if (foundCoupon.minOrderAmount && subtotal < foundCoupon.minOrderAmount) {
      setCouponFeedback({
        error: `Coupon "${code}" requires a minimum order of ₹${foundCoupon.minOrderAmount}. Add ₹${foundCoupon.minOrderAmount - subtotal} more!`,
        success: ''
      });
      return false;
    }

    setAppliedCoupon(foundCoupon);
    setCouponFeedback({
      error: '',
      success: `Congratulations! Coupon ${code} applied successfully.`
    });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponFeedback({ error: '', success: 'Coupon removed.' });
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      subtotal,
      deliveryFee,
      discountAmount,
      taxAmount,
      totalAmount,
      appliedCoupon,
      couponFeedback,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
