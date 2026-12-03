import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowRight, 
  FaArrowLeft, 
  FaTag, 
  FaCheckCircle, 
  FaExclamationCircle, 
  FaShoppingBag, 
  FaMotorcycle 
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function Cart() {
  const navigate = useNavigate();
  const { 
    cartItems, 
    cartCount, 
    subtotal, 
    deliveryFee, 
    discountAmount, 
    taxAmount, 
    totalAmount, 
    appliedCoupon, 
    couponFeedback, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    applyCoupon, 
    removeCoupon 
  } = useCart();

  const { coupons } = useRestaurant();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  const handleApplyQuickCoupon = (code) => {
    setCouponInput(code);
    applyCoupon(code);
  };

  // Empty cart view
  if (cartItems.length === 0) {
    return (
      <div className="py-5">
        <div className="container py-5">
          <div className="max-w-md mx-auto text-center bg-white p-5 rounded-4 shadow-sm border" style={{ maxWidth: '520px' }}>
            <div 
              className="d-inline-flex p-4 rounded-circle bg-light text-muted mb-4 border"
              style={{ fontSize: '3rem' }}
            >
              <FaShoppingBag className="text-secondary opacity-50" />
            </div>
            <h3 className="serif-font fw-bold mb-2">Your Royal Cart is Empty</h3>
            <p className="text-muted small mb-4">
              Indulge your palate with authentic dum biriyanis, fragrant Chettinad dishes, wood-fired pizzas, and traditional desserts.
            </p>
            <Link to="/menu" className="btn btn-royal px-4 py-2">
              Explore Our Grand Menu <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h1 className="serif-font display-6 fw-bold m-0">Your Royal Feast Cart</h1>
            <p className="text-muted small m-0 mt-1">Review your selected dishes before proceeding to the royal feast table.</p>
          </div>
          <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
            <span className="badge bg-gold text-dark fs-6 px-3 py-2 fw-semibold">
              {cartCount} Items
            </span>
            <button
              onClick={clearCart}
              className="btn btn-sm btn-outline-danger"
              title="Clear entire cart"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Free Delivery Progress */}
        <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
          <div className="d-flex align-items-center gap-2 mb-2">
            <FaMotorcycle className="text-gold fs-5" />
            <span className="small fw-semibold text-dark">
              {subtotal >= 500 ? (
                <span className="text-success fw-bold">🎉 You qualify for FREE Royal Express Delivery!</span>
              ) : (
                <span>Add <strong>₹{500 - subtotal}</strong> more for FREE Royal Express Delivery (orders ₹500+)</span>
              )}
            </span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className={`progress-bar ${subtotal >= 500 ? 'bg-success' : 'bg-warning'}`}
              style={{ width: `${Math.min(100, (subtotal / 500) * 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="row g-4">
          {/* Left Table / List of Cart Items */}
          <div className="col-lg-8">
            <div className="bg-white rounded-4 shadow-sm border overflow-hidden">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="table-light text-uppercase small text-muted">
                    <tr>
                      <th className="ps-4 py-3" style={{ minWidth: '240px' }}>Dish</th>
                      <th className="text-center py-3">Price</th>
                      <th className="text-center py-3" style={{ minWidth: '130px' }}>Quantity</th>
                      <th className="text-end py-3">Subtotal</th>
                      <th className="text-center pe-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id} className="border-bottom">
                        {/* Food info */}
                        <td className="ps-4 py-3">
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="rounded-3 object-fit-cover shadow-sm"
                              style={{ width: '64px', height: '64px' }}
                            />
                            <div>
                              <div className="d-flex align-items-center gap-2 mb-1">
                                <VegBadge isVeg={item.isVeg} />
                                <Link
                                  to={`/food/${item.id}`}
                                  className="text-decoration-none text-dark fw-bold serif-font small"
                                >
                                  {item.name}
                                </Link>
                              </div>
                              <small className="text-muted text-capitalize">
                                {item.category ? item.category.replace('-', ' ') : 'Specialty'}
                              </small>
                            </div>
                          </div>
                        </td>

                        {/* Unit price */}
                        <td className="text-center py-3 fw-semibold text-dark">
                          ₹{item.price}
                        </td>

                        {/* Quantity */}
                        <td className="text-center py-3">
                          <div className="input-group input-group-sm mx-auto" style={{ width: '100px' }}>
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              title="Decrease"
                            >
                              <FaMinus size={10} />
                            </button>
                            <input
                              type="text"
                              readOnly
                              className="form-control text-center fw-bold bg-white p-0"
                              value={item.quantity}
                            />
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              title="Increase"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                        </td>

                        {/* Item Total */}
                        <td className="text-end py-3 fw-bold text-dark">
                          ₹{item.price * item.quantity}
                        </td>

                        {/* Remove */}
                        <td className="text-center pe-4 py-3">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="btn btn-sm btn-link text-danger p-0"
                            title="Remove dish"
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Cart Footer Actions */}
              <div className="p-3 bg-light d-flex justify-content-between align-items-center">
                <Link to="/menu" className="text-decoration-none text-muted small d-inline-flex align-items-center gap-1 hover-gold">
                  <FaArrowLeft size={11} /> Continue Adding Delicacies
                </Link>
                <span className="small text-muted">
                  Subtotal: <strong>₹{subtotal}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right Summary & Checkout Box */}
          <div className="col-lg-4">
            {/* Coupon Application Box */}
            <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
              <h5 className="serif-font fw-bold mb-3 d-flex align-items-center gap-2">
                <FaTag className="text-gold" /> Coupons & Offers
              </h5>

              {appliedCoupon ? (
                <div className="p-3 bg-success-subtle rounded-3 border border-success d-flex justify-content-between align-items-center">
                  <div>
                    <div className="d-flex align-items-center gap-1 text-success fw-bold">
                      <FaCheckCircle /> {appliedCoupon.code} Applied!
                    </div>
                    <small className="text-muted d-block">{appliedCoupon.description}</small>
                    <small className="text-success fw-semibold">You saved ₹{discountAmount.toFixed(2)}</small>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon}>
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control text-uppercase"
                      placeholder="Enter promo code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    />
                    <button type="submit" className="btn btn-dark">
                      Apply
                    </button>
                  </div>
                </form>
              )}

              {/* Feedback messages */}
              {couponFeedback.error && (
                <div className="alert alert-danger py-2 px-3 small mt-2 d-flex align-items-center gap-2 mb-0">
                  <FaExclamationCircle /> {couponFeedback.error}
                </div>
              )}
              {couponFeedback.success && !appliedCoupon && (
                <div className="alert alert-success py-2 px-3 small mt-2 mb-0">
                  {couponFeedback.success}
                </div>
              )}

              {/* Available Coupons Quick Chips */}
              <div className="mt-3 pt-3 border-top">
                <small className="text-muted fw-semibold d-block mb-2">Available Coupons (Click to Apply):</small>
                <div className="d-flex flex-column gap-2">
                  {coupons.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => handleApplyQuickCoupon(c.code)}
                      className="p-2 border rounded-2 bg-light d-flex justify-content-between align-items-center cursor-pointer"
                      style={{ cursor: 'pointer' }}
                    >
                      <div>
                        <strong className="text-gold small brand-font">{c.code}</strong>
                        <small className="text-muted d-block" style={{ fontSize: '0.72rem' }}>
                          {c.description}
                        </small>
                      </div>
                      <span className="badge bg-dark small">Tap to Apply</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="bg-white p-4 rounded-4 shadow-sm border">
              <h5 className="serif-font fw-bold mb-3 pb-2 border-bottom">Bill Details</h5>

              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Item Subtotal</span>
                <span className="fw-semibold text-dark">₹{subtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="d-flex justify-content-between mb-2 small text-success">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span className="fw-bold">-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Delivery Charge</span>
                <span className="fw-semibold text-dark">
                  {deliveryFee === 0 ? (
                    <span className="text-success fw-bold">FREE</span>
                  ) : (
                    `₹${deliveryFee.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3 small">
                <span className="text-muted">Taxes & Charges (GST 5%)</span>
                <span className="fw-semibold text-dark">₹{taxAmount.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between pt-3 border-top mb-4">
                <span className="fw-bold fs-5 text-dark">To Pay</span>
                <span className="fw-bold fs-4 text-dark">₹{totalAmount.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn btn-royal w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <FaArrowRight />
              </button>

              <small className="text-muted text-center d-block mt-3" style={{ fontSize: '0.75rem' }}>
                🛡️ Safe & Hygienic Packaging Guaranteed • Free Cancellation within 60s
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
