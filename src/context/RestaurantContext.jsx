import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialFoods } from '../data/initialFoods';
import { initialCategories } from '../data/initialCategories';
import { initialCoupons } from '../data/initialCoupons';
import { initialReviews, initialOrders } from '../data/initialReviews';

const RestaurantContext = createContext();

export function RestaurantProvider({ children }) {
  // Foods state
  const [foods, setFoods] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_foods');
      return saved ? JSON.parse(saved) : initialFoods;
    } catch {
      return initialFoods;
    }
  });

  // Categories state
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_categories');
      return saved ? JSON.parse(saved) : initialCategories;
    } catch {
      return initialCategories;
    }
  });

  // Coupons state
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_coupons');
      return saved ? JSON.parse(saved) : initialCoupons;
    } catch {
      return initialCoupons;
    }
  });

  // Reviews state
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_reviews');
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('rf_orders');
      return saved ? JSON.parse(saved) : initialOrders;
    } catch {
      return initialOrders;
    }
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('rf_foods', JSON.stringify(foods));
  }, [foods]);

  useEffect(() => {
    localStorage.setItem('rf_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('rf_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('rf_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('rf_orders', JSON.stringify(orders));
  }, [orders]);

  // Food CRUD operations
  const addFood = (newFood) => {
    const id = "food-" + Date.now();
    const createdFood = {
      ...newFood,
      id,
      rating: 5.0,
      reviewsCount: 1,
      price: Number(newFood.price),
      originalPrice: Number(newFood.originalPrice || newFood.price),
      discountPercent: newFood.originalPrice > newFood.price 
        ? Math.round(((newFood.originalPrice - newFood.price) / newFood.originalPrice) * 100)
        : 0
    };
    setFoods(prev => [createdFood, ...prev]);
    return createdFood;
  };

  const updateFood = (id, updatedFields) => {
    setFoods(prev => prev.map(f => {
      if (f.id === id) {
        const price = Number(updatedFields.price ?? f.price);
        const originalPrice = Number(updatedFields.originalPrice ?? f.originalPrice ?? price);
        const discountPercent = originalPrice > price 
          ? Math.round(((originalPrice - price) / originalPrice) * 100) 
          : 0;
        return {
          ...f,
          ...updatedFields,
          price,
          originalPrice,
          discountPercent
        };
      }
      return f;
    }));
  };

  const deleteFood = (id) => {
    setFoods(prev => prev.filter(f => f.id !== id));
  };

  // Category CRUD operations
  const addCategory = (categoryData) => {
    const slug = categoryData.slug || categoryData.name.toLowerCase().replace(/\s+/g, '-');
    const newCategory = {
      ...categoryData,
      id: slug,
      slug,
      itemCount: 0
    };
    setCategories(prev => [...prev, newCategory]);
    return newCategory;
  };

  const updateCategory = (id, updatedFields) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
  };

  const deleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  // Order operations
  const createOrder = (orderPayload) => {
    const uniqueNumber = Math.floor(10000 + Math.random() * 90000);
    const newOrder = {
      id: `RF-${uniqueNumber}`,
      createdAt: new Date().toISOString(),
      status: "Order Placed",
      estimatedDelivery: "30-40 mins",
      ...orderPayload
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const cancelOrder = (orderId) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: "Cancelled" } : order
    ));
  };

  // Review operations
  const addReview = (reviewData) => {
    const newReview = {
      id: "rev-" + Date.now(),
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
      ...reviewData
    };
    setReviews(prev => [newReview, ...prev]);

    // Update food rating calculation
    setFoods(prev => prev.map(f => {
      if (f.id === reviewData.foodId) {
        const itemReviews = [...reviews.filter(r => r.foodId === f.id), newReview];
        const avg = itemReviews.reduce((sum, r) => sum + Number(r.rating), 0) / itemReviews.length;
        return {
          ...f,
          rating: Number(avg.toFixed(1)),
          reviewsCount: itemReviews.length
        };
      }
      return f;
    }));

    return newReview;
  };

  const deleteReview = (reviewId) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };

  // Coupon operations
  const addCoupon = (couponData) => {
    const newCoupon = {
      id: "coupon-" + Date.now(),
      ...couponData,
      isActive: true
    };
    setCoupons(prev => [...prev, newCoupon]);
    return newCoupon;
  };

  const updateCoupon = (id, updatedFields) => {
    setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
  };

  const deleteCoupon = (id) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
  };

  return (
    <RestaurantContext.Provider value={{
      foods,
      categories,
      coupons,
      reviews,
      orders,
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
      deleteCoupon
    }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  return useContext(RestaurantContext);
}
