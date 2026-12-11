import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialFoods } from '../data/initialFoods';
import { initialCategories } from '../data/initialCategories';
import { initialCoupons } from '../data/initialCoupons';
import { initialReviews, initialOrders, initialReservations } from '../data/initialReviews';
import { STORAGE_KEYS, loadFromStorage, saveToStorage, slugify } from '../utils/formatters';

const RestaurantContext = createContext();

const BROKEN_IMAGE_FIXES = {
  'https://images.unsplash.com/photo-1642821373181-696a54913e9a?w=800&auto=format&fit=crop&q=80':
    'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80':
    '/images/tandoori-platter.jpg'
};

export function RestaurantProvider({ children }) {
  const [foods, setFoods] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.FOODS, initialFoods);
    return stored.map((f) =>
      BROKEN_IMAGE_FIXES[f.image] ? { ...f, image: BROKEN_IMAGE_FIXES[f.image] } : f
    );
  });
  const [categories, setCategories] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CATEGORIES, initialCategories)
  );
  const [coupons, setCoupons] = useState(() => loadFromStorage(STORAGE_KEYS.COUPONS, initialCoupons));
  const [reviews, setReviews] = useState(() => loadFromStorage(STORAGE_KEYS.REVIEWS, initialReviews));
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.ORDERS, initialOrders));
  const [reservations, setReservations] = useState(() =>
    loadFromStorage(STORAGE_KEYS.RESERVATIONS, initialReservations)
  );

  useEffect(() => saveToStorage(STORAGE_KEYS.FOODS, foods), [foods]);
  useEffect(() => saveToStorage(STORAGE_KEYS.CATEGORIES, categories), [categories]);
  useEffect(() => saveToStorage(STORAGE_KEYS.COUPONS, coupons), [coupons]);
  useEffect(() => saveToStorage(STORAGE_KEYS.REVIEWS, reviews), [reviews]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ORDERS, orders), [orders]);
  useEffect(() => saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations), [reservations]);

  // Dynamic category counts
  const getCategoryItemCount = (slug) => {
    if (slug === 'veg-food') return foods.filter((f) => f.isVeg).length;
    if (slug === 'non-veg-food') return foods.filter((f) => !f.isVeg).length;
    return foods.filter((f) => f.category === slug || f.subCategory === slug).length;
  };

  // Food CRUD
  const addFood = (newFood) => {
    const id = `food-${Date.now()}`;
    const price = Number(newFood.price);
    const originalPrice = Number(newFood.originalPrice || price);
    const discountPercent =
      originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    const createdFood = {
      ...newFood,
      id,
      subCategory: newFood.isVeg ? 'veg-food' : 'non-veg-food',
      rating: 5.0,
      reviewsCount: 0,
      price,
      originalPrice,
      discountPercent,
      spiceLevel: newFood.spiceLevel || 'Medium',
      serves: newFood.serves || '1-2 Guests'
    };
    setFoods((prev) => [createdFood, ...prev]);
    return createdFood;
  };

  const updateFood = (id, updatedFields) => {
    setFoods((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        const price = Number(updatedFields.price ?? f.price);
        const originalPrice = Number(updatedFields.originalPrice ?? f.originalPrice ?? price);
        const isVeg = updatedFields.isVeg !== undefined ? updatedFields.isVeg : f.isVeg;
        const discountPercent =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        return {
          ...f,
          ...updatedFields,
          isVeg,
          subCategory: isVeg ? 'veg-food' : 'non-veg-food',
          price,
          originalPrice,
          discountPercent
        };
      })
    );
  };

  const deleteFood = (id) => {
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  // Category CRUD
  const addCategory = (categoryData) => {
    const slug = slugify(categoryData.slug || categoryData.name);
    const newCategory = {
      ...categoryData,
      id: `${slug}-${Date.now()}`,
      slug
    };
    setCategories((prev) => [...prev, newCategory]);
    return newCategory;
  };

  const updateCategory = (id, updatedFields) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updatedFields,
              slug: slugify(updatedFields.slug || updatedFields.name || c.slug)
            }
          : c
      )
    );
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // Order operations
  const createOrder = (orderPayload) => {
    const uniqueNumber = Math.floor(10000 + Math.random() * 90000);
    const newOrder = {
      id: `ES-${uniqueNumber}`,
      createdAt: new Date().toISOString(),
      status: 'Order Placed',
      estimatedDelivery: '30-35 mins',
      ...orderPayload
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              estimatedDelivery: newStatus === 'Delivered' ? 'Delivered' : order.estimatedDelivery
            }
          : order
      )
    );
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status: 'Cancelled' } : order))
    );
  };

  // Helper to recalculate food rating & review count cleanly
  const syncFoodRatings = (foodId, nextReviews) => {
    const itemReviews = nextReviews.filter((r) => r.foodId === foodId);
    setFoods((prev) =>
      prev.map((f) => {
        if (f.id !== foodId) return f;
        if (itemReviews.length === 0) {
          return { ...f, rating: 4.8, reviewsCount: 0 };
        }
        const avg = itemReviews.reduce((sum, r) => sum + Number(r.rating), 0) / itemReviews.length;
        return {
          ...f,
          rating: Number(avg.toFixed(1)),
          reviewsCount: itemReviews.length
        };
      })
    );
  };

  // Reviews CRUD
  const addReview = (reviewData) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
      ...reviewData
    };
    const nextReviews = [newReview, ...reviews];
    setReviews(nextReviews);
    syncFoodRatings(reviewData.foodId, nextReviews);
    return newReview;
  };

  const deleteReview = (reviewId) => {
    const target = reviews.find((r) => r.id === reviewId);
    const nextReviews = reviews.filter((r) => r.id !== reviewId);
    setReviews(nextReviews);
    if (target) {
      syncFoodRatings(target.foodId, nextReviews);
    }
  };

  // Coupons CRUD
  const addCoupon = (couponData) => {
    const newCoupon = {
      id: `coupon-${Date.now()}`,
      ...couponData,
      code: String(couponData.code || '').trim().toUpperCase(),
      isActive: couponData.isActive !== false
    };
    setCoupons((prev) => [...prev, newCoupon]);
    return newCoupon;
  };

  const updateCoupon = (id, updatedFields) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updatedFields,
              code: String(updatedFields.code || c.code).trim().toUpperCase()
            }
          : c
      )
    );
  };

  const deleteCoupon = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  // Reservations & Inquiries CRUD
  const addReservation = (payload) => {
    const entry = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      ...payload
    };
    setReservations((prev) => [entry, ...prev]);
    return entry;
  };

  const updateReservationStatus = (id, status) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const deleteReservation = (id) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <RestaurantContext.Provider
      value={{
        foods,
        categories,
        coupons,
        reviews,
        orders,
        reservations,
        getCategoryItemCount,
        addFood,
        updateFood,
        deleteFood,
        addCategory,
        updateCategory,
        deleteCategory,
        createOrder,
        updateOrderStatus,
        cancelOrder,
        addReview,
        deleteReview,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        addReservation,
        updateReservationStatus,
        deleteReservation
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  return useContext(RestaurantContext);
}
