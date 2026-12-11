// Safe LocalStorage and formatting utilities for Ember & Saffron

export const STORAGE_KEYS = {
  USERS: 'es_users_db',
  SESSION: 'es_active_session',
  FOODS: 'es_foods',
  CATEGORIES: 'es_categories',
  COUPONS: 'es_coupons',
  REVIEWS: 'es_reviews',
  ORDERS: 'es_orders',
  RESERVATIONS: 'es_reservations',
  CART: 'es_cart',
  COUPON: 'es_applied_coupon',
  WISHLIST: 'es_wishlist',
  NEWSLETTER: 'es_newsletter'
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function formatCurrency(amount) {
  const num = Number(amount || 0);
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  try {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return isoString;
  }
}

export function formatShortDate(isoString) {
  if (!isoString) return '—';
  try {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return isoString;
  }
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export const ORDER_STATUS_META = {
  'Order Placed': { badge: 'bg-brass-soft', step: 0, color: '#b88642' },
  'Order Confirmed': { badge: 'bg-info-subtle text-info', step: 1, color: '#0dcaf0' },
  'Food Preparing': { badge: 'bg-terracotta-soft', step: 2, color: '#c84b31' },
  'Ready for Pickup': { badge: 'bg-primary-subtle text-primary', step: 3, color: '#0d6efd' },
  'Out for Delivery': { badge: 'bg-warning-subtle text-dark', step: 4, color: '#e3b261' },
  'Delivered': { badge: 'bg-sage-soft', step: 5, color: '#1f5e4b' },
  'Cancelled': { badge: 'bg-danger-subtle text-danger', step: -1, color: '#c22e2e' }
};

export const FALLBACK_FOOD_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23F2ECE2'/%3E%3Ccircle cx='400' cy='270' r='110' fill='%23E6DDD0' stroke='%23B88642' stroke-width='4'/%3E%3Ccircle cx='400' cy='270' r='76' fill='%23FAF7F2'/%3E%3Cpath d='M400 220 C376 248 364 270 364 290 C364 310 380 326 400 326 C420 326 436 310 436 290 C436 270 424 248 400 220 Z' fill='%23C84B31'/%3E%3Ctext x='400' y='440' text-anchor='middle' font-family='Georgia, serif' font-size='28' fill='%23362E29'%3EEmber %26amp%3B Saffron Atelier%3C/text%3E%3C/svg%3E";
