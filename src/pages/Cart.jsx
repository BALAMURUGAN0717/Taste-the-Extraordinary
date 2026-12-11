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
import { useToast } from '../context/ToastContext';
import VegBadge from '../components/VegBadge';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';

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
    removeCoupon,
    addToCart
  } = useCart();

  const { coupons, foods } = useRestaurant();
  const { showToast } = useToast();

  const [couponInput, setCouponInput] = useState('');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const ok = applyCoupon(couponInput);
      if (ok) {
        showToast({ title: 'Promo Applied', message: `${couponInput.toUpperCase()} active`, type: 'success' });
      }
    }
  };

  const handleApplyQuickCoupon = (code) => {
    setCouponInput(code);
    const ok = applyCoupon(code);
    if (ok) {
      showToast({ title: 'Promo Applied', message: `${code} active`, type: 'success' });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-5">
        <div className="container py-5">
          <div className="mx-auto text-center es-card p-5" style={{ maxWidth: '520px' }}>
            <div
              className="d-inline-flex p-4 rounded-circle bg-linen text-stone mb-4"
              style={{ fontSize: '2.5rem' }}
            >
              <FaShoppingBag />
            </div>
            <h2 className="editorial-serif fw-bold mb-2">Your Dining Bag is Empty</h2>
            <p className="text-stone small mb-4">
              Explore our copper-handi dum biriyanis, oak-fired sourdough pies, and house coolers to start your order.
            </p>
            <Link to="/menu" className="btn btn-ember px-4 py-2">
              Browse Full Menu <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Recommend beverages/desserts not in cart
  const cartIds = new Set(cartItems.map((i) => i.id));
  const pairings = foods
    .filter((f) => (f.category === 'beverages' || f.category === 'desserts' || f.category === 'starters') && !cartIds.has(f.id))
    .slice(0, 3);

  return (
    <div className="py-5">
      <div className="container">
        {/* Progress Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom border-es">
          <div>
            <span className="es-eyebrow mb-1">Step 1 of 3 · Review Bag</span>
            <h1 className="editorial-serif display-6 fw-bold m-0">Your Dining Bag</h1>
          </div>
          <div className="d-flex align-items-center gap-2 mt-3 mt-md-0">
            <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mono-code">
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
            </span>
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="btn btn-sm btn-outline-danger"
            >
              Clear Bag
            </button>
          </div>
        </div>

        {/* Free Delivery Progress */}
        <div className="es-card p-3 mb-4">
          <div className="d-flex align-items-center gap-2 mb-2">
            <FaMotorcycle className="text-terracotta fs-5" />
            <span className="small fw-semibold text-dark">
              {subtotal >= 500 ? (
                <span className="text-sage fw-bold">
                  Complimentary express thermal delivery unlocked!
                </span>
              ) : (
                <span>
                  Add <strong className="mono-code">₹{(500 - subtotal).toFixed(0)}</strong> more to unlock FREE delivery
                </span>
              )}
            </span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className="progress-bar"
              style={{
                width: `${Math.min(100, (subtotal / 500) * 100)}%`,
                backgroundColor: subtotal >= 500 ? 'var(--es-sage)' : 'var(--es-terracotta)'
              }}
            />
          </div>
        </div>

        <div className="row g-4">
          {/* Items Column */}
          <div className="col-lg-8">
            <div className="es-card overflow-hidden mb-4">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="bg-linen text-uppercase small text-stone">
                    <tr>
                      <th className="ps-4 py-3" style={{ minWidth: '250px' }}>Dish &amp; Options</th>
                      <th className="text-center py-3">Unit Price</th>
                      <th className="text-center py-3" style={{ minWidth: '130px' }}>Quantity</th>
                      <th className="text-end py-3">Line Total</th>
                      <th className="text-center pe-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => {
                      const key = item.cartKey || item.id;
                      return (
                        <tr key={key} className="border-bottom border-es">
                          <td className="ps-4 py-3">
                            <div className="d-flex align-items-center gap-3">
                              <SafeImage
                                src={item.image}
                                alt={item.name}
                                className="rounded-3 object-fit-cover flex-shrink-0"
                                style={{ width: '64px', height: '64px' }}
                              />
                              <div>
                                <div className="d-flex align-items-center gap-2 mb-1">
                                  <VegBadge isVeg={item.isVeg} />
                                  <Link
                                    to={`/food/${item.id}`}
                                    className="text-decoration-none text-dark fw-bold editorial-serif fs-5"
                                  >
                                    {item.name}
                                  </Link>
                                </div>
                                <small className="text-stone d-block">
                                  {item.portionSize || 'Regular'} · {item.spiceLevel || 'Medium'} Spice
                                </small>
                              </div>
                            </div>
                          </td>

                          <td className="text-center py-3 fw-semibold text-dark mono-code">
                            ₹{item.price}
                          </td>

                          <td className="text-center py-3">
                            <div className="input-group input-group-sm mx-auto" style={{ width: '104px' }}>
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => updateQuantity(key, item.quantity - 1)}
                                aria-label="Decrease quantity"
                              >
                                <FaMinus size={10} />
                              </button>
                              <input
                                type="text"
                                readOnly
                                className="form-control text-center fw-bold bg-white p-0 mono-code"
                                value={item.quantity}
                              />
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => updateQuantity(key, item.quantity + 1)}
                                aria-label="Increase quantity"
                              >
                                <FaPlus size={10} />
                              </button>
                            </div>
                          </td>

                          <td className="text-end py-3 fw-bold text-dark mono-code">
                            ₹{(item.price * item.quantity).toFixed(0)}
                          </td>

                          <td className="text-center pe-4 py-3">
                            <button
                              type="button"
                              onClick={() => removeFromCart(key)}
                              className="btn btn-sm btn-link text-danger p-0"
                              aria-label="Remove item"
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-alabaster d-flex justify-content-between align-items-center border-top border-es">
                <Link to="/menu" className="text-decoration-none text-stone small d-inline-flex align-items-center gap-1">
                  <FaArrowLeft size={11} /> Add More Dishes
                </Link>
                <span className="small text-stone">
                  Subtotal: <strong className="text-dark mono-code">₹{subtotal.toFixed(2)}</strong>
                </span>
              </div>
            </div>

            {/* Smart Pairings Strip */}
            {pairings.length > 0 && (
              <div className="es-card p-4">
                <h5 className="editorial-serif fw-bold mb-3">Complete Your Table With</h5>
                <div className="row g-3">
                  {pairings.map((dish) => (
                    <div key={dish.id} className="col-md-4">
                      <div className="p-2 border border-es rounded-3 bg-alabaster d-flex align-items-center justify-content-between gap-2 h-100">
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          <SafeImage
                            src={dish.image}
                            alt={dish.name}
                            style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }}
                          />
                          <div className="min-w-0">
                            <strong className="small d-block text-truncate">{dish.name}</strong>
                            <small className="text-stone mono-code">₹{dish.price}</small>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(dish, 1);
                            showToast({ title: 'Added Pairing', message: dish.name, type: 'success' });
                          }}
                          className="btn btn-sm btn-ember-outline py-1 px-2 flex-shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Summary & Coupons Column */}
          <div className="col-lg-4">
            <div className="es-card p-4 mb-4">
              <h5 className="editorial-serif fw-bold mb-3 d-flex align-items-center gap-2">
                <FaTag className="text-terracotta" size={14} /> Promo &amp; Vouchers
              </h5>

              {appliedCoupon ? (
                <div className="p-3 bg-sage-soft rounded-3 border border-success d-flex justify-content-between align-items-center">
                  <div>
                    <div className="d-flex align-items-center gap-1 fw-bold mono-code">
                      <FaCheckCircle /> {appliedCoupon.code}
                    </div>
                    <small className="text-dark d-block">{appliedCoupon.description}</small>
                    <small className="fw-bold">Saving ₹{discountAmount.toFixed(2)}</small>
                  </div>
                  <button type="button" onClick={removeCoupon} className="btn btn-sm btn-outline-danger">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon}>
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control text-uppercase mono-code"
                      placeholder="ENTER CODE"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    />
                    <button type="submit" className="btn btn-obsidian">
                      Apply
                    </button>
                  </div>
                </form>
              )}

              {couponFeedback.error && (
                <div className="alert alert-danger py-2 px-3 small mt-2 d-flex align-items-center gap-2 mb-0">
                  <FaExclamationCircle /> {couponFeedback.error}
                </div>
              )}

              <div className="mt-3 pt-3 border-top border-es">
                <small className="text-stone fw-semibold d-block mb-2">
                  Available Vouchers (Tap to apply):
                </small>
                <div className="d-flex flex-column gap-2">
                  {coupons
                    .filter((c) => c.isActive)
                    .map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => handleApplyQuickCoupon(c.code)}
                        className="p-2 border border-es rounded-3 bg-alabaster d-flex justify-content-between align-items-center text-start w-100"
                      >
                        <div>
                          <strong className="text-terracotta small mono-code">{c.code}</strong>
                          <small className="text-stone d-block" style={{ fontSize: '0.72rem' }}>
                            {c.description}
                          </small>
                        </div>
                        <span className="badge bg-obsidian small">Apply</span>
                      </button>
                    ))}
                </div>
              </div>
            </div>

            <div className="es-card p-4">
              <h5 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">Bill Summary</h5>

              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-stone">Item Subtotal</span>
                <span className="fw-semibold text-dark mono-code">₹{subtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="d-flex justify-content-between mb-2 small text-sage">
                  <span>Promo Discount ({appliedCoupon?.code})</span>
                  <span className="fw-bold mono-code">-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-stone">Delivery Charge</span>
                <span className="fw-semibold text-dark mono-code">
                  {deliveryFee === 0 ? <span className="text-sage fw-bold">FREE</span> : `₹${deliveryFee.toFixed(2)}`}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3 small">
                <span className="text-stone">Taxes (GST 5%)</span>
                <span className="fw-semibold text-dark mono-code">₹{taxAmount.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between pt-3 border-top border-es mb-4">
                <span className="fw-bold fs-5 text-dark">Payable Total</span>
                <span className="fw-bold fs-4 text-dark mono-code">₹{totalAmount.toFixed(2)}</span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="btn btn-ember w-100 py-3"
              >
                Proceed to Checkout <FaArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmClearOpen}
        title="Clear Dining Bag?"
        message="This will remove all dishes and active promo codes from your bag."
        confirmLabel="Clear Bag"
        onConfirm={() => {
          clearCart();
          setConfirmClearOpen(false);
          showToast({ title: 'Bag Cleared', message: 'All items removed.', type: 'info' });
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
