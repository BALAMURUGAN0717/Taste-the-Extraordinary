import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Providers
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { RestaurantProvider } from './context/RestaurantContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Helpers & Global Components
import ScrollToTop from './components/ScrollToTop';
import ToastContainer from './components/ToastContainer';
import ProtectedRoute from './components/ProtectedRoute';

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

// Admin Studio Modules
import AdminDashboard from './admin/AdminDashboard';
import AdminFoods from './admin/AdminFoods';
import AdminCategories from './admin/AdminCategories';
import AdminOrders from './admin/AdminOrders';
import AdminReservations from './admin/AdminReservations';
import AdminCustomers from './admin/AdminCustomers';
import AdminCoupons from './admin/AdminCoupons';
import AdminReviews from './admin/AdminReviews';
import AdminAnalytics from './admin/AdminAnalytics';

function NotFoundPage() {
  return (
    <div className="container py-5 text-center my-5">
      <h1 className="display-1 fw-bold editorial-serif text-terracotta">404</h1>
      <h2 className="editorial-serif fw-bold mb-3">Page Not Found</h2>
      <p className="text-stone mb-4">
        The table or culinary page you requested is not in our current service directory.
      </p>
      <Link to="/" className="btn btn-ember">
        Return to Ember &amp; Saffron
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <RestaurantProvider>
          <CartProvider>
            <WishlistProvider>
              <BrowserRouter>
                <ScrollToTop />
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

                    {/* Protected Customer Routes */}
                    <Route
                      path="profile"
                      element={
                        <ProtectedRoute>
                          <UserProfile />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="dashboard"
                      element={
                        <ProtectedRoute>
                          <UserDashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  {/* Admin Studio Routes */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="foods" element={<AdminFoods />} />
                    <Route path="categories" element={<AdminCategories />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="reservations" element={<AdminReservations />} />
                    <Route path="customers" element={<AdminCustomers />} />
                    <Route path="coupons" element={<AdminCoupons />} />
                    <Route path="reviews" element={<AdminReviews />} />
                    <Route path="analytics" element={<AdminAnalytics />} />
                  </Route>
                </Routes>
                <ToastContainer />
              </BrowserRouter>
            </WishlistProvider>
          </CartProvider>
        </RestaurantProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
