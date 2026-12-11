import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaClipboardList,
  FaHeart,
  FaMapMarkerAlt,
  FaRedo,
  FaMotorcycle,
  FaStar,
  FaSignOutAlt,
  FaShoppingBag,
  FaCalendarAlt,
  FaAward
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useRestaurant } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ORDER_STATUS_META } from '../utils/formatters';
import VegBadge from '../components/VegBadge';
import SafeImage from '../components/SafeImage';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { orders, reviews, reservations } = useRestaurant();
  const { addToCart } = useCart();
  const { wishlistItems, moveToCart } = useWishlist();
  const { showToast } = useToast();

  // Filter orders belonging to the signed-in patron (or match demo user gracefully)
  const userOrders = orders.filter(
    (o) =>
      !currentUser?.email ||
      o.customer?.email?.toLowerCase() === currentUser.email.toLowerCase() ||
      o.customer?.name?.toLowerCase() === currentUser.name?.toLowerCase()
  );

  const displayOrders = userOrders.length > 0 ? userOrders : orders;
  const userReviews = reviews.filter(
    (r) =>
      r.userId === currentUser?.id ||
      r.customerName.toLowerCase().includes((currentUser?.name || '').toLowerCase())
  );

  const userReservations = reservations.filter(
    (r) => !currentUser?.email || r.email?.toLowerCase() === currentUser.email.toLowerCase()
  );

  const totalSpent = displayOrders.reduce((sum, o) => sum + (o.pricing?.total || 0), 0);

  const handleReorder = (order) => {
    order.items?.forEach((item) => {
      addToCart(item, item.quantity || 1, {
        portionSize: item.portionSize || 'Regular',
        spiceLevel: item.spiceLevel || 'Medium',
        unitPrice: item.price
      });
    });
    showToast({
      title: 'Order Restored',
      message: `Dishes from ${order.id} added to your dining bag.`,
      type: 'success'
    });
    navigate('/cart');
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Patron Header Card */}
        <div className="bg-obsidian text-white p-4 p-md-5 rounded-4 shadow-md mb-4">
          <div className="row align-items-center g-4">
            <div className="col-md-8 d-flex align-items-center gap-4">
              <div
                className="rounded-circle border border-warning p-1 bg-umber flex-shrink-0"
                style={{ width: '78px', height: '78px' }}
              >
                <SafeImage
                  src={currentUser?.avatar}
                  alt={currentUser?.name}
                  className="rounded-circle w-100 h-100 object-fit-cover"
                />
              </div>
              <div>
                <span className="badge bg-brass-soft text-uppercase px-2 py-1 mb-1">
                  Ember Circle Member
                </span>
                <h2 className="editorial-serif fw-bold text-white mb-1">
                  Welcome back, {currentUser?.name}
                </h2>
                <small className="text-white-50 d-block">
                  {currentUser?.email} · {currentUser?.mobile}
                </small>
              </div>
            </div>

            <div className="col-md-4 text-md-end">
              <Link to="/profile" className="btn btn-sm btn-brass me-2">
                Edit Profile
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="btn btn-sm btn-outline-light"
              >
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="row row-cols-2 row-cols-lg-4 g-3 mb-4">
          <div className="col">
            <div className="es-card p-3 text-center">
              <span className="text-stone small text-uppercase fw-semibold d-block">Total Orders</span>
              <h3 className="editorial-serif fw-bold text-dark m-0 mt-1 mono-code">
                {displayOrders.length}
              </h3>
            </div>
          </div>
          <div className="col">
            <div className="es-card p-3 text-center">
              <span className="text-stone small text-uppercase fw-semibold d-block">Total Spent</span>
              <h3 className="editorial-serif fw-bold text-terracotta m-0 mt-1 mono-code">
                ₹{totalSpent.toFixed(0)}
              </h3>
            </div>
          </div>
          <div className="col">
            <div className="es-card p-3 text-center">
              <span className="text-stone small text-uppercase fw-semibold d-block">Saved Plates</span>
              <h3 className="editorial-serif fw-bold text-dark m-0 mt-1 mono-code">
                {wishlistItems.length}
              </h3>
            </div>
          </div>
          <div className="col">
            <div className="es-card p-3 text-center">
              <span className="text-stone small text-uppercase fw-semibold d-block">Loyalty Tier</span>
              <h3 className="editorial-serif fw-bold text-brass m-0 mt-1 d-flex align-items-center justify-content-center gap-1">
                <FaAward size={18} /> Reserve
              </h3>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Left: Order History & Reviews */}
          <div className="col-lg-8">
            <div className="es-card p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-es">
                <h4 className="editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaClipboardList className="text-terracotta" size={16} /> Order History
                </h4>
                <span className="badge bg-linen text-stone">{displayOrders.length} Orders</span>
              </div>

              {displayOrders.length === 0 ? (
                <div className="text-center py-5 text-stone">
                  <p>No orders placed yet.</p>
                  <Link to="/menu" className="btn btn-ember btn-sm">
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {displayOrders.map((order) => {
                    const meta = ORDER_STATUS_META[order.status] || { badge: 'bg-linen text-dark' };
                    return (
                      <div key={order.id} className="p-3 rounded-3 border border-es bg-alabaster">
                        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center pb-2 mb-2 border-bottom border-es">
                          <div>
                            <strong className="text-dark mono-code">{order.id}</strong>
                            <span className="text-stone small ms-2">
                              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                          <div className="mt-2 mt-sm-0 d-flex align-items-center gap-2">
                            <span className={`badge ${meta.badge}`}>{order.status}</span>
                            <span className="fw-bold text-dark mono-code">
                              ₹{order.pricing?.total?.toFixed(2) || '0.00'}
                            </span>
                          </div>
                        </div>

                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {order.items?.map((item, idx) => (
                            <div
                              key={idx}
                              className="d-flex align-items-center gap-1 bg-white p-1 px-2 rounded-2 border border-es small"
                            >
                              <VegBadge isVeg={item.isVeg} />
                              <span className="text-dark fw-semibold">{item.name}</span>
                              <span className="text-stone">×{item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-1">
                          <div className="d-flex gap-2">
                            <Link
                              to={`/track?orderId=${order.id}`}
                              className="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-1"
                            >
                              <FaMotorcycle /> Live Tracker
                            </Link>
                            <Link
                              to={`/order-success/${order.id}`}
                              className="btn btn-sm btn-outline-secondary"
                            >
                              Receipt
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleReorder(order)}
                            className="btn btn-sm btn-ember d-inline-flex align-items-center gap-1"
                          >
                            <FaRedo size={11} /> Reorder
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Table Reservations */}
            <div className="es-card p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-es">
                <h4 className="editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaCalendarAlt className="text-terracotta" size={16} /> Dine-In Reservations
                </h4>
                <Link to="/contact" className="small text-terracotta fw-semibold text-decoration-none">
                  + Book Table
                </Link>
              </div>
              {userReservations.length === 0 ? (
                <p className="text-stone small m-0">No upcoming table bookings.</p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {userReservations.map((res) => (
                    <div
                      key={res.id}
                      className="p-3 bg-alabaster rounded-3 border border-es d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong className="small text-dark d-block">
                          {res.zone || res.subject} ({res.guests ? `${res.guests} Guests` : res.type})
                        </strong>
                        <small className="text-stone">
                          {res.date ? `${res.date} at ${res.timeSlot}` : 'Concierge Inquiry'}
                        </small>
                      </div>
                      <span className="badge bg-sage-soft">{res.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Review History */}
            <div className="es-card p-4">
              <h4 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es d-flex align-items-center gap-2">
                <FaStar className="text-brass" size={16} /> Your Tasting Reviews ({userReviews.length})
              </h4>
              {userReviews.length === 0 ? (
                <p className="text-stone small m-0">You have not published any dish reviews yet.</p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {userReviews.map((rev) => (
                    <div key={rev.id} className="p-3 bg-alabaster rounded-3 border border-es">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <div className="d-flex align-items-center gap-1 text-brass">
                          {[...Array(rev.rating)].map((_, i) => (
                            <FaStar key={i} size={12} />
                          ))}
                        </div>
                        <small className="text-stone mono-code">{rev.date}</small>
                      </div>
                      <p className="small text-dark m-0">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Wishlist & Default Address */}
          <div className="col-lg-4">
            <div className="es-card p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-es">
                <h5 className="editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaHeart className="text-terracotta" size={15} /> Saved ({wishlistItems.length})
                </h5>
                <Link to="/wishlist" className="small text-terracotta text-decoration-none fw-semibold">
                  View All →
                </Link>
              </div>

              {wishlistItems.length === 0 ? (
                <p className="text-stone small m-0">No dishes bookmarked yet.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {wishlistItems.slice(0, 3).map((food) => (
                    <div
                      key={food.id}
                      className="d-flex align-items-center justify-content-between gap-2 p-2 rounded-3 bg-alabaster border border-es"
                    >
                      <div className="d-flex align-items-center gap-2 min-w-0">
                        <SafeImage
                          src={food.image}
                          alt={food.name}
                          style={{ width: '46px', height: '46px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                        <div className="min-w-0">
                          <strong className="text-dark small d-block text-truncate">{food.name}</strong>
                          <span className="small text-stone mono-code">₹{food.price}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          moveToCart(food);
                          showToast({ title: 'Moved to Bag', message: food.name, type: 'success' });
                        }}
                        className="btn btn-sm btn-ember p-1 px-2"
                        aria-label="Move to bag"
                      >
                        <FaShoppingBag size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="es-card p-4">
              <h5 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-terracotta" size={15} /> Primary Address
              </h5>
              <div className="p-3 bg-alabaster rounded-3 border border-es">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <strong className="text-dark small">{currentUser?.name}</strong>
                  <span className="badge bg-obsidian small">Default</span>
                </div>
                <p className="small text-stone mb-2">
                  {currentUser?.address}, {currentUser?.city} – {currentUser?.pincode}
                </p>
                <small className="text-stone d-block">
                  Phone: <strong className="text-dark">{currentUser?.mobile}</strong>
                </small>
              </div>
              <Link to="/profile" className="btn btn-sm btn-outline-dark w-100 mt-3">
                Manage Saved Addresses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
