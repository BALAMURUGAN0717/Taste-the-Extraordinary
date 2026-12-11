export const initialCoupons = [
  {
    id: 'coupon-1',
    code: 'WELCOME10',
    discountPercent: 10,
    discountFlat: 0,
    maxDiscount: 150,
    minOrderAmount: 299,
    description: 'Enjoy 10% OFF up to ₹150 on your Ember & Saffron table order.',
    isActive: true
  },
  {
    id: 'coupon-2',
    code: 'FEAST20',
    discountPercent: 20,
    discountFlat: 0,
    maxDiscount: 250,
    minOrderAmount: 499,
    description: 'Save 20% up to ₹250 on curated meals above ₹499.',
    isActive: true
  },
  {
    id: 'coupon-3',
    code: 'FIRST50',
    discountPercent: 0,
    discountFlat: 50,
    maxDiscount: 50,
    minOrderAmount: 199,
    description: 'Flat ₹50 instant off on orders starting from ₹199.',
    isActive: true
  },
  {
    id: 'coupon-4',
    code: 'EMBER100',
    discountPercent: 0,
    discountFlat: 100,
    maxDiscount: 100,
    minOrderAmount: 799,
    description: 'Flat ₹100 savings on family & weekend feasts above ₹799.',
    isActive: true
  }
];
