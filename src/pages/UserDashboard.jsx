import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUser, 
  FaClipboardList, 
  FaHeart, 
  FaMapMarkerAlt, 
  FaRedo, 
  FaMotorcycle, 
  FaStar, 
  FaSignOutAlt, 
  FaShoppingBag, 
  FaCheck, 
  FaCrown 
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useRestaurant } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import VegBadge from '../components/VegBadge';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { orders, reviews } = useRestaurant();
  const { addToCart } = useCart();
  const { wishlistItems, moveToCart } = useWishlist();

  const [reorderSuccess, setReorderSuccess] = useState('');

  // User's orders
  const userOrders = orders; // All orders in demo
  const userReviews = reviews.filter(r => r.customerName.toLowerCase().includes(currentUser?.name?.toLowerCase() || 'praveen'));

  const totalSpent = userOrders.reduce((sum, o) => sum + (o.pricing?.total || 0), 0);

  const handleReorder = (order) => {
    order.items?.forEach(item => {
      addToCart(item, item.quantity || 1);
    });
    setReorderSuccess(`All dishes from ${order.id} added to cart!`);
    setTimeout(() => {
      setReorderSuccess('');
      navigate('/cart');
    }, 1000);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Welcome Header */}
        <div className="bg-charcoal text-white p-4 p-md-5 rounded-4 shadow-lg border border-warning border-opacity-25 mb-4 position-relative overflow-hidden">
          <div className="row align-items-center g-4">
            <div className="col-md-8 d-flex align-items-center gap-4">
              <div 
                className="rounded-circle border border-warning p-1 bg-dark flex-shrink-0"
                style={{ width: '80px', height: '80px' }}
              >
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'}
                  alt={currentUser?.name}
                  className="rounded-circle w-100 h-100 object-fit-cover"
                />
              </div>
              <div>
                <span className="badge bg-gold text-dark fw-bold text-uppercase px-2 py-1 mb-1">
                  Royal Feast Patron
                </span>
                <h2 className="serif-font fw-bold text-white mb-1">
                  Vanakkam, {currentUser?.name || 'Patron'}!
                </h2>
                <small className="text-white-50 d-block">
                  {currentUser?.email} • Member since Nov 2026
                </small>
              </div>
            </div>

            <div className="col-md-4 text-md-end">
              <Link to="/profile" className="btn btn-sm btn-royal-outline me-2">
                Edit Profile
              </Link>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="btn btn-sm btn-outline-danger"
              >
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="row row-cols-2 row-cols-lg-4 g-3 mb-4">
          <div className="col">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <span className="text-muted small text-uppercase fw-semibold d-block">Total Feasts</span>
              <h3 className="serif-font fw-bold text-dark m-0 mt-1">{userOrders.length}</h3>
            </div>
          </div>
          <div className="col">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <span className="text-muted small text-uppercase fw-semibold d-block">Total Spent</span>
              <h3 className="serif-font fw-bold text-gold m-0 mt-1">₹{totalSpent.toFixed(0)}</h3>
            </div>
          </div>
          <div className="col">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <span className="text-muted small text-uppercase fw-semibold d-block">Wishlist Delicacies</span>
              <h3 className="serif-font fw-bold text-danger m-0 mt-1">{wishlistItems.length}</h3>
            </div>
          </div>
          <div className="col">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <span className="text-muted small text-uppercase fw-semibold d-block">Reward Tier</span>
              <h3 className="serif-font fw-bold text-dark m-0 mt-1 d-flex align-items-center justify-content-center gap-1">
                <FaCrown className="text-gold fs-5" /> Gold
              </h3>
            </div>
          </div>
        </div>

        {reorderSuccess && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-4">
            <FaCheck /> {reorderSuccess}
          </div>
        )}

        <div className="row g-4">
          {/* Left Column: Order History */}
          <div className="col-lg-8">
            <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                <h4 className="serif-font fw-bold m-0 d-flex align-items-center gap-2">
                  <FaClipboardList className="text-gold" /> Feast Order History
                </h4>
                <span className="badge bg-light text-muted border">{userOrders.length} Orders</span>
              </div>

              {userOrders.length === 0 ? (
                <div className="text-center py-5 text-muted">
                  <p>You haven't ordered any royal feasts yet.</p>
                  <Link to="/menu" className="btn btn-royal btn-sm">Explore Menu</Link>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {userOrders.map((order) => (
                    <div key={order.id} className="p-3 rounded-3 border bg-light">
                      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center pb-2 mb-2 border-bottom">
                        <div>
                          <strong className="text-dark brand-font">{order.id}</strong>
                          <span className="text-muted small ms-2">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="mt-2 mt-sm-0 d-flex align-items-center gap-2">
                          <span className={`badge ${
                            order.status === 'Delivered' 
                              ? 'bg-success' 
                              : order.status === 'Cancelled' 
                                ? 'bg-danger' 
                                : 'bg-warning text-dark'
                          }`}>
                            {order.status}
                          </span>
                          <span className="fw-bold text-dark">
                            ₹{order.pricing?.total?.toFixed(2) || '0.00'}
                          </span>
                        </div>
                      </div>

                      {/* Items Preview */}
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="d-flex align-items-center gap-1 bg-white p-1 px-2 rounded-2 border small">
                            <VegBadge isVeg={item.isVeg} />
                            <span className="text-dark fw-semibold">{item.name}</span>
                            <span className="text-muted">×{item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="d-flex justify-content-between align-items-center pt-2">
                        <Link
                          to={`/track?orderId=${order.id}`}
                          className="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-1"
                        >
                          <FaMotorcycle /> Live Tracker
                        </Link>
                        <button
                          onClick={() => handleReorder(order)}
                          className="btn btn-sm btn-royal d-inline-flex align-items-center gap-1"
                        >
                          <FaRedo size={11} /> Reorder Feast
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* User's Review History */}
            <div className="bg-white p-4 rounded-4 shadow-sm border">
              <h4 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2">
                <FaStar className="text-gold" /> Your Reviews & Ratings
              </h4>
              {userReviews.length === 0 ? (
                <p className="text-muted small m-0">You have not submitted reviews for any dishes yet.</p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {userReviews.map(rev => (
                    <div key={rev.id} className="p-3 bg-light rounded-3 border">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <div className="d-flex align-items-center gap-1 text-warning">
                          {[...Array(rev.rating)].map((_, i) => (
                            <FaStar key={i} size={12} />
                          ))}
                        </div>
                        <small className="text-muted">{rev.date}</small>
                      </div>
                      <p className="small text-dark m-0">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Wishlist Quick Glance & Address */}
          <div className="col-lg-4">
            {/* Wishlist Box */}
            <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                <h5 className="serif-font fw-bold m-0 d-flex align-items-center gap-2">
                  <FaHeart className="text-danger" /> Wishlist ({wishlistItems.length})
                </h5>
                <Link to="/wishlist" className="small text-gold text-decoration-none">
                  View All →
                </Link>
              </div>

              {wishlistItems.length === 0 ? (
                <p className="text-muted small m-0">No dishes saved to your wishlist yet.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {wishlistItems.slice(0, 3).map(food => (
                    <div key={food.id} className="d-flex align-items-center justify-content-between gap-2 p-2 rounded-2 bg-light">
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={food.image}
                          alt={food.name}
                          style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px' }}
                        />
                        <div>
                          <strong className="text-dark small d-block text-truncate" style={{ maxWidth: '120px' }}>
                            {food.name}
                          </strong>
                          <span className="small text-muted">₹{food.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => moveToCart(food)}
                        className="btn btn-sm btn-royal p-1 px-2"
                        title="Move to cart"
                      >
                        <FaShoppingBag size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Delivery Addresses */}
            <div className="bg-white p-4 rounded-4 shadow-sm border">
              <h5 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-gold" /> Primary Address
              </h5>
              <div className="p-3 bg-light rounded-3 border">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <strong className="text-dark small">{currentUser?.name}</strong>
                  <span className="badge bg-dark small">Home</span>
                </div>
                <p className="small text-muted mb-2">
                  {currentUser?.address || 'Plot 24, Grand Palace Enclave, Anna Nagar West'}, {currentUser?.city || 'Chennai'} - {currentUser?.pincode || '600040'}
                </p>
                <small className="text-muted d-block">
                  Phone: <strong>{currentUser?.mobile || '+91 98400 12345'}</strong>
                </small>
              </div>
              <Link to="/profile" className="btn btn-sm btn-outline-dark w-100 mt-3">
                Update Delivery Address
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
