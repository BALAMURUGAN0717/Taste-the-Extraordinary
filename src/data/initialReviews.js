export const initialReviews = [
  {
    id: "rev-1",
    foodId: "food-1",
    customerName: "Aravindhan Sundaram",
    rating: 5,
    date: "2026-11-20",
    comment: "The Virundhu Mutton Dum Biriyani is extraordinary! Meat is melt-in-the-mouth and the spices are pure royal perfection. Reminds me of traditional wedding banquets.",
    verifiedPurchase: true
  },
  {
    id: "rev-2",
    foodId: "food-1",
    customerName: "Priya Venkatesh",
    rating: 5,
    date: "2026-11-18",
    comment: "Packaging was premium and steaming hot. Fragrance filled our entire dining room. Will order every weekend!",
    verifiedPurchase: true
  },
  {
    id: "rev-3",
    foodId: "food-8",
    customerName: "Rohit Malhotra",
    rating: 5,
    date: "2026-11-22",
    comment: "The Butter Chicken tastes just like the iconic Old Delhi dhabas. Creamy, subtle sweet-tangy balance, perfect with the butter naan.",
    verifiedPurchase: true
  },
  {
    id: "rev-4",
    foodId: "food-22",
    customerName: "Meenakshi Ramasamy",
    rating: 5,
    date: "2026-11-25",
    comment: "True Madurai taste! The badam pisin and basundi ice cream texture in the Jigarthanda is 100% authentic. Splendid!",
    verifiedPurchase: true
  },
  {
    id: "rev-5",
    foodId: "food-6",
    customerName: "Dr. K. Narayanan",
    rating: 5,
    date: "2026-11-26",
    comment: "The Ghee Podi Dosa stayed crispy even after delivery! The drumstick sambar and white coconut chutney are top class.",
    verifiedPurchase: true
  }
];

export const initialOrders = [
  {
    id: "RF-89210",
    createdAt: "2026-11-29T19:30:00.000Z",
    customer: {
      name: "Siddharth Raman",
      email: "siddharth.r@example.com",
      mobile: "+91 98401 23456",
      address: "Flat 4B, Emerald Royal Towers, Anna Nagar",
      city: "Chennai",
      pincode: "600040"
    },
    items: [
      {
        id: "food-1",
        name: "Virundhu Mutton Dum Biriyani",
        price: 449,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
        isVeg: false
      },
      {
        id: "food-22",
        name: "Authentic Madurai Special Jigarthanda",
        price: 149,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80",
        isVeg: true
      }
    ],
    pricing: {
      subtotal: 1196,
      discount: 200,
      couponApplied: "FEAST20",
      deliveryFee: 40,
      tax: 59.8,
      total: 1095.8
    },
    paymentMethod: "UPI Demo",
    paymentStatus: "Paid",
    status: "Food Preparing",
    estimatedDelivery: "35 mins"
  },
  {
    id: "RF-88421",
    createdAt: "2026-11-28T14:15:00.000Z",
    customer: {
      name: "Kavitha Rajagopal",
      email: "kavitha.r@example.com",
      mobile: "+91 97890 54321",
      address: "12/4, Palace Road, Alwarpet",
      city: "Chennai",
      pincode: "600018"
    },
    items: [
      {
        id: "food-8",
        name: "Old Delhi Murgh Makhani (Butter Chicken)",
        price: 389,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80",
        isVeg: false
      },
      {
        id: "food-21",
        name: "Royal Shahi Tukda with Saffron Rabdi",
        price: 189,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
        isVeg: true
      }
    ],
    pricing: {
      subtotal: 578,
      discount: 57.8,
      couponApplied: "WELCOME10",
      deliveryFee: 40,
      tax: 28.9,
      total: 589.1
    },
    paymentMethod: "Card Payment Demo",
    paymentStatus: "Paid",
    status: "Delivered",
    estimatedDelivery: "Delivered"
  }
];
