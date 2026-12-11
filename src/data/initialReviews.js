export const initialReviews = [
  {
    id: 'rev-1',
    foodId: 'food-1',
    customerName: 'Aravindhan Sundaram',
    rating: 5,
    date: '2026-12-08',
    comment:
      'The Copper-Handi Mutton Dum Biriyani is unmatched in depth of flavor. Tender cuts, fragrant basmati, and zero heaviness.',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    foodId: 'food-1',
    customerName: 'Ananya Krishnamurthy',
    rating: 5,
    date: '2026-12-06',
    comment:
      'Sealed packaging arrived steaming hot. The saffron aroma lingered through the entire dining room.',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    foodId: 'food-8',
    customerName: 'Rohan Malhotra',
    rating: 5,
    date: '2026-12-05',
    comment:
      'Charcoal-smoked Murgh Makhani hits the perfect balance of roasted tomato acidity and velvety butter richness.',
    verifiedPurchase: true
  },
  {
    id: 'rev-4',
    foodId: 'food-25',
    customerName: 'Meenakshi Ramasamy',
    rating: 5,
    date: '2026-12-04',
    comment:
      'Genuine Madurai Jigarthanda texture with real badam pisin and caramelized basundi. A must-order finisher.',
    verifiedPurchase: true
  },
  {
    id: 'rev-5',
    foodId: 'food-6',
    customerName: 'Dr. K. Narayanan',
    rating: 5,
    date: '2026-12-02',
    comment:
      'The Ghee & Podi Roast Dosa remained delightfully crisp on delivery. Freshly ground coconut chutney is top-tier.',
    verifiedPurchase: true
  },
  {
    id: 'rev-6',
    foodId: 'food-14',
    customerName: 'Vikramaditya Rao',
    rating: 5,
    date: '2026-12-09',
    comment:
      'The 48-hour sourdough crust on the Black Truffle Pizza rivals artisan wood-fired pizzerias. Sublime craftsmanship.',
    verifiedPurchase: true
  }
];

export const initialOrders = [
  {
    id: 'ES-94812',
    createdAt: '2026-12-11T19:15:00.000Z',
    customer: {
      name: 'Aarav Menon',
      email: 'aarav.menon@embersaffron.in',
      mobile: '+91 98401 23456',
      address: 'Residence 4B, Banyan Courtyard, Anna Nagar West',
      city: 'Chennai',
      pincode: '600040',
      instructions: 'Call upon arrival at main security gate.'
    },
    items: [
      {
        id: 'food-1',
        name: 'Copper-Handi Mutton Dum Biriyani',
        price: 459,
        quantity: 2,
        spiceLevel: 'Medium',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
        isVeg: false
      },
      {
        id: 'food-25',
        name: 'Madurai Heritage Almond-Gum Jigarthanda',
        price: 159,
        quantity: 2,
        spiceLevel: 'Mild',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80',
        isVeg: true
      }
    ],
    pricing: {
      subtotal: 1236,
      discount: 247.2,
      couponApplied: 'FEAST20',
      deliveryFee: 0,
      tax: 49.44,
      total: 1038.24
    },
    paymentMethod: 'UPI Demo',
    paymentStatus: 'Paid',
    status: 'Food Preparing',
    estimatedDelivery: '25-30 mins'
  },
  {
    id: 'ES-93104',
    createdAt: '2026-12-08T13:45:00.000Z',
    customer: {
      name: 'Kavitha Rajagopal',
      email: 'kavitha.r@example.com',
      mobile: '+91 97890 54321',
      address: '12/4, Boat Club Avenue, RA Puram',
      city: 'Chennai',
      pincode: '600028'
    },
    items: [
      {
        id: 'food-8',
        name: 'Charcoal-Smoked Murgh Makhani',
        price: 399,
        quantity: 2,
        spiceLevel: 'Mild',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80',
        isVeg: false
      },
      {
        id: 'food-23',
        name: 'Saffron Shahi Tukda & Pistachio Rabdi',
        price: 199,
        quantity: 1,
        spiceLevel: 'Mild',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop&q=80',
        isVeg: true
      }
    ],
    pricing: {
      subtotal: 997,
      discount: 99.7,
      couponApplied: 'WELCOME10',
      deliveryFee: 0,
      tax: 44.87,
      total: 942.17
    },
    paymentMethod: 'Card Payment Demo',
    paymentStatus: 'Paid',
    status: 'Delivered',
    estimatedDelivery: 'Delivered'
  },
  {
    id: 'ES-91755',
    createdAt: '2026-11-21T20:10:00.000Z',
    customer: {
      name: 'Aarav Menon',
      email: 'aarav.menon@embersaffron.in',
      mobile: '+91 98401 23456',
      address: 'Residence 4B, Banyan Courtyard, Anna Nagar West',
      city: 'Chennai',
      pincode: '600040'
    },
    items: [
      {
        id: 'food-22',
        name: 'Grand Ember Tasting Feast Combo',
        price: 699,
        quantity: 1,
        spiceLevel: 'Medium',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
        isVeg: false
      }
    ],
    pricing: {
      subtotal: 699,
      discount: 139.8,
      couponApplied: 'FEAST20',
      deliveryFee: 0,
      tax: 27.96,
      total: 587.16
    },
    paymentMethod: 'UPI Demo',
    paymentStatus: 'Paid',
    status: 'Delivered',
    estimatedDelivery: 'Delivered'
  },
  {
    id: 'ES-89042',
    createdAt: '2026-10-18T19:05:00.000Z',
    customer: {
      name: 'Siddharth Verma',
      email: 'siddharth.v@example.com',
      mobile: '+91 99402 88123',
      address: '88, Khader Nawaz Khan Road, Nungambakkam',
      city: 'Chennai',
      pincode: '600006'
    },
    items: [
      {
        id: 'food-14',
        name: 'Wild Porcini & Black Truffle Pizza',
        price: 479,
        quantity: 2,
        spiceLevel: 'Mild',
        portionSize: 'Regular',
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=80',
        isVeg: true
      }
    ],
    pricing: {
      subtotal: 958,
      discount: 100,
      couponApplied: 'EMBER100',
      deliveryFee: 0,
      tax: 42.9,
      total: 900.9
    },
    paymentMethod: 'Card Payment Demo',
    paymentStatus: 'Paid',
    status: 'Delivered',
    estimatedDelivery: 'Delivered'
  }
];

export const initialReservations = [
  {
    id: 'RES-4012',
    name: 'Aarav Menon',
    email: 'aarav.menon@embersaffron.in',
    phone: '+91 98401 23456',
    type: 'Table Reservation',
    guests: 4,
    date: '2026-12-14',
    timeSlot: '08:00 PM',
    zone: 'Open Hearth Counter',
    notes: 'Anniversary dinner, window or hearth-side preferred.',
    status: 'Confirmed',
    createdAt: '2026-12-10T10:30:00.000Z'
  }
];
