import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { RestaurantProvider } from './context/RestaurantContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './admin/AdminLayout';

// Customer Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Categories from './pages/Categories';
import FoodDetails from './pages/FoodDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import OrderTracking from './pages/OrderTracking';
import Offers from './pages/Offers';
import About from './pages/About';
import Contact from './pages/Contact';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import UserProfile from './pages/UserProfile';
import UserDashboard from './pages/UserDashboard';

// Admin Submodules
import AdminDashboard from './admin/AdminDashboard';
import AdminFoods from './admin/AdminFoods';
import AdminCategories from './admin/AdminCategories';
import AdminOrders from './admin/AdminOrders';
import AdminCustomers from './admin/AdminCustomers';
import AdminCoupons from './admin/AdminCoupons';
import AdminReviews from './admin/AdminReviews';
import AdminAnalytics from './admin/AdminAnalytics';

function NotFoundPage() {
  return (
    <div className="container py-5 text-center my-5">
      <h1 className="display-1 fw-bold serif-font text-gold">404</h1>
      <h3 className="serif-font fw-bold mb-3">Royal Feast Delicacy Not Found</h3>
      <p className="text-muted mb-4">
        The chamber or delicacy you requested does not exist in our palace registry.
      </p>
      <Link to="/" className="btn btn-royal">
        Return to Grand Banquet
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RestaurantProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <Routes>
                {/* Customer Storefront Routes */}
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="categories" element={<Categories />} />
                  <Route path="food/:id" element={<FoodDetails />} />
                  <Route path="cart" element={<Cart />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="order-success/:orderId" element={<OrderSuccess />} />
                  <Route path="track" element={<OrderTracking />} />
                  <Route path="offers" element={<Offers />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="wishlist" element={<Wishlist />} />
                  <Route path="login" element={<Login />} />
                  <Route path="register" element={<Register />} />
                  <Route path="forgot-password" element={<ForgotPassword />} />
                  <Route path="profile" element={<UserProfile />} />
                  <Route path="dashboard" element={<UserDashboard />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                {/* Admin Portal Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="foods" element={<AdminFoods />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="coupons" element={<AdminCoupons />} />
                  <Route path="reviews" element={<AdminReviews />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </RestaurantProvider>
    </AuthProvider>
  );
}
