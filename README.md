# Virundhu House – Royal Feast: Premium Restaurant E-Commerce Platform

A commercial-grade, modern, and fully interactive Restaurant E-Commerce and Online Food Ordering frontend web application built strictly with **React JS**, **Bootstrap 5**, **HTML5**, **CSS3**, and **JavaScript (ES6+)**.

---

## 👑 Tech Stack & Architecture

- **Core Framework**: React JS 18 (Vite)
- **Styling**: Bootstrap 5 + Bespoke Dark Charcoal & Warm Cream Gold Luxury Design System (`src/styles/custom.css`)
- **Routing**: React Router DOM (v6) with active navigation highlights & multi-nested layouts
- **Icons**: React Icons (FontAwesome)
- **Analytics & Visualizations**: Recharts (Interactive Area, Bar, and Pie Charts)
- **Data & Persistence**: Reactive React Context API + LocalStorage persistence (Cross-synced between customer storefront and administrative console)
- **Strict Compliance**: Absolutely NO 3D / WebGL / Three.js. Pure 2D lightweight, accessible, high-performance UI.

---

## 🌟 Key Features

### 1. Sticky Navigation Bar & Header
- **Royal Feast Heritage Branding** with gold insignia.
- Navigation links: **Home**, **Menu**, **Categories**, **Offers**, **About**, **Contact**.
- **Interactive Quick Search**: Instant modal search indexing dish titles, cuisines, and ingredients.
- **Live Wishlist Counter** & **Live Shopping Cart Badge**.
- **Patron Profile / Account Dropdown**: Links to Orders, Profile Settings, Live Tracker, Admin Console, and Sign Out.
- Responsive mobile hamburger menu with off-canvas transition.

### 2. Immersive Home Page
- **Hero Banner**: *"Taste the Extraordinary"* with gold call-to-actions, average delivery time, and customer ratings.
- **Special Offers Ticker**: Click-to-copy promo vouchers (`WELCOME10`, `FEAST20`, `FIRST50`, `ROYAL100`).
- **Popular Categories Carousel**: Biriyani, South Indian, North Indian, Starters, Chinese, Pizzas, Desserts, Beverages.
- **Best Selling Dishes**: Cards with live cart counters, wishlist toggles, and Quick-View modal.
- **Today's Royal Specials**: Daily chef-curated seafood and meat specials.
- **Combo Banquets**: Multi-course family banquet bundles.
- **Restaurant Heritage Highlights**: 5 generations of heritage, 100% cultured A2 ghee, insulated delivery, 5-star standard.
- **Verified Customer Testimonials**.
- **Interactive Newsletter Subscription**.

### 3. Food Categories & All 13 Cuisines
- Dedicated categories:
  - **Biriyani** (Mutton Dum Biriyani, Awadhi Chicken Biriyani, Shahi Paneer Dum Biriyani, etc.)
  - **South Indian** (Chettinad Chukka, Madurai Kari Dosa, Ghee Podi Dosa, etc.)
  - **North Indian** (Old Delhi Butter Chicken, Paneer Lababdar, Dal Bukhara, etc.)
  - **Starters** (Tandoori Chicken Platter, Paneer Tikka Angara, Chicken 65, etc.)
  - **Chinese** (Schezwan Chicken Hakka Noodles, Chili Chicken, Manchurian, etc.)
  - **Fried Rice** (Wok-Tossed Chicken & Egg Fried Rice, Schezwan Rice, etc.)
  - **Pizza** (Wood-fired BBQ Smoked Chicken, Truffle Mushroom & Burrata, etc.)
  - **Burgers** (Double Smash Patty Burgers, Peri Peri Crunch Burger, etc.)
  - **Sandwiches** (Smoked Chicken Club, Bombay Gourmet Grilled, etc.)
  - **Veg Food** (100% Pure Vegetarian curated dishes)
  - **Non-Veg Food** (Heritage poultry, mutton, and coastal seafood)
  - **Desserts** (Royal Shahi Tukda with Saffron Rabdi, Lava Cake with Gelato, etc.)
  - **Beverages** (Madurai Royal Jigarthanda, Alphonso Mango Lassi, etc.)
- Dynamic category selection and live dish count badges.

### 4. Advanced Food Menu & Filtering
- **Live Search**: Instant typing filter by name, category, or ingredients.
- **Diet Filter**: Quick toggle between All, Pure Veg, and Non-Veg.
- **Cuisine Filter**: Filter by any of the 13 categories.
- **Price Range Slider**: Filter dishes up to ₹1,000.
- **Rating Filter**: 4.5+, 4.0+, 3.5+ stars.
- **Bestsellers Only Switch**.
- **Sort Options**: Most Popular, Price: Low to High, Price: High to Low, Top Rated, Newest.

### 5. Food Details Page & Reviews System
- High-resolution dish showcase with bestseller badges and discount chips.
- Nutritional tags, prep time, and full heritage ingredient list.
- Dynamic quantity selector with instant subtotal calculation.
- **Add to Cart** and **Buy Now** buttons.
- **Customer Reviews**: Display of ratings and verified diner notes.
- **Interactive Review Submission**: 5-star rating selector, name, review comments, and real-time average score recalculation.
- **Related Delicacies Carousel**.

### 6. Shopping Cart & Coupon Engine
- Full cart item table with image, price, veg/non-veg badge, and live quantity counter.
- Free delivery progress bar (Orders ₹500+ get free delivery).
- Working coupon system with validation (`WELCOME10`, `FEAST20`, `FIRST50`, `ROYAL100`):
  - Checks minimum order value and maximum discount caps.
  - Rejection alerts for invalid or unmet requirements.
  - Clickable coupon chips for 1-click application.
- Real-time GST (5%) and Delivery Fee computation.
- LocalStorage persistence across page reloads.

### 7. Checkout & Payment Simulation
- Customer delivery address capture with form validation.
- Simulated payment options: **UPI Demo** (GPay/PhonePe ID), **Card Payment Demo** (Card, MM/YY, CVV), and **Cash on Delivery**.
- Explicit frontend demo transparency notice.
- Generates unique order reference IDs (e.g. `RF-89210`).
- Redirects to celebration Order Success page.

### 8. Live Order Tracking
- Visual timeline with 6 distinct stages:
  1. *Order Placed*
  2. *Order Confirmed*
  3. *Food Preparing*
  4. *Ready for Pickup*
  5. *Out for Delivery*
  6. *Delivered*
- Order ID lookup and live address details.
- Demo simulator button to advance through stages.

### 9. Patron Authentication & Dashboard
- Register, Login, Forgot Password, and Profile Settings.
- Welcome banner, total orders count, total spent metric, and gold patronage tier.
- Working **Reorder Feast** button to instantly re-add all past dishes to cart.
- Customer wishlist management with 1-click **Move to Cart**.

### 10. Complete Administrative Operations Console (`/admin`)
- **Dashboard Overview**: Key KPI cards (Total Orders, Total Revenue, Customers, Active Food Products, In Kitchen, Delivered).
- **Food Management**: Add/Edit/Delete dishes, image preview, veg/non-veg toggle, price & discount inputs, bestseller switches.
- **Category Management**: Add/Edit/Delete cuisine categories and slugs.
- **Orders Management**: Live status dropdown (Order Placed to Delivered), order cancellation, and detailed order modal.
- **Customer Directory**: Patron dossier with customer-level order histories.
- **Coupon Management**: Create, edit, and deactivate discount promo codes.
- **Reviews Moderation**: Delete or inspect customer reviews.
- **Analytics & Visualizations** (Recharts):
  - Gross Revenue & Order Volume AreaChart.
  - Best-Selling Delicacies horizontal BarChart.
  - Cuisine Volume BarChart.
  - Order Fulfillment Status velocity PieChart.

---

## 🚀 How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Production Build**:
   ```bash
   npm run build
   ```
