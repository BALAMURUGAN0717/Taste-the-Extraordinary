export const initialCoupons = [
  {
    id: "coupon-1",
    code: "WELCOME10",
    discountPercent: 10,
    maxDiscount: 150,
    minOrderAmount: 299,
    description: "Get 10% OFF up to ₹150 on your royal dining experience.",
    isActive: true
  },
  {
    id: "coupon-2",
    code: "FEAST20",
    discountPercent: 20,
    maxDiscount: 250,
    minOrderAmount: 499,
    description: "Enjoy a lavish 20% OFF on grand feasts above ₹499.",
    isActive: true
  },
  {
    id: "coupon-3",
    code: "FIRST50",
    discountFlat: 50,
    discountPercent: 0,
    maxDiscount: 50,
    minOrderAmount: 199,
    description: "Flat ₹50 instant discount on all orders above ₹199.",
    isActive: true
  },
  {
    id: "coupon-4",
    code: "ROYAL100",
    discountFlat: 100,
    discountPercent: 0,
    maxDiscount: 100,
    minOrderAmount: 799,
    description: "Flat ₹100 OFF on your weekend celebration orders above ₹799.",
    isActive: true
  }
];
