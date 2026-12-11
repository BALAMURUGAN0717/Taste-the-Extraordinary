import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaQrcode,
  FaCheckCircle,
  FaLock,
  FaArrowLeft,
  FaInfoCircle,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import { validateCheckoutAddress } from '../utils/validators';
import VegBadge from '../components/VegBadge';

export default function Checkout() {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    deliveryFee,
    discountAmount,
    taxAmount,
    totalAmount,
    appliedCoupon,
    clearCart
  } = useCart();
  const { currentUser } = useAuth();
  const { createOrder } = useRestaurant();
  const { showToast } = useToast();

  const savedAddresses = currentUser?.addresses || [];

  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Aarav Menon',
    email: currentUser?.email || 'aarav.menon@embersaffron.in',
    mobile: currentUser?.mobile || '+91 98401 23456',
    address: currentUser?.address || 'Residence 4B, Banyan Courtyard, Anna Nagar West',
    city: currentUser?.city || 'Chennai',
    pincode: currentUser?.pincode || '600040',
    deliveryInstructions: 'Ring the doorbell once and leave on doorstep bench.'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('aarav@okicici');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8921');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('412');

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3 className="editorial-serif fw-bold">Your Dining Bag is Empty</h3>
        <p className="text-stone">Add dishes from our kitchen menu before checking out.</p>
        <Link to="/menu" className="btn btn-ember">
          Explore Menu
        </Link>
      </div>
    );
  }

  const handleSelectSavedAddress = (addr) => {
    setFormData((prev) => ({
      ...prev,
      address: addr.street,
      city: addr.city,
      pincode: addr.pincode
    }));
    setFormErrors((prev) => ({ ...prev, address: '', city: '', pincode: '' }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const errors = validateCheckoutAddress(formData);
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      errors.upiId = 'Enter a valid demo UPI handle (e.g. name@bank).';
    }
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderPayload = {
        customer: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          pincode: formData.pincode.trim(),
          instructions: formData.deliveryInstructions.trim()
        },
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          portionSize: item.portionSize || 'Regular',
          spiceLevel: item.spiceLevel || 'Medium',
          image: item.image,
          isVeg: item.isVeg
        })),
        pricing: {
          subtotal,
          discount: discountAmount,
          couponApplied: appliedCoupon ? appliedCoupon.code : null,
          deliveryFee,
          tax: taxAmount,
          total: totalAmount
        },
        paymentMethod:
          paymentMethod === 'cod'
            ? 'Cash on Delivery'
            : paymentMethod === 'upi'
              ? 'UPI Demo'
              : 'Card Payment Demo',
        paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid',
        status: 'Order Placed'
      };

      const placedOrder = createOrder(orderPayload);
      clearCart();
      setIsSubmitting(false);
      showToast({
        title: 'Order Placed',
        message: `Reference ${placedOrder.id} sent to our kitchen.`,
        type: 'success'
      });
      navigate(`/order-success/${placedOrder.id}`);
    }, 900);
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <Link
              to="/cart"
              className="text-decoration-none text-stone small d-inline-flex align-items-center gap-1 mb-1"
            >
              <FaArrowLeft size={11} /> Back to Dining Bag
            </Link>
            <h1 className="editorial-serif display-6 fw-bold m-0">Checkout &amp; Dispatch</h1>
          </div>
          <span className="es-eyebrow mt-2 mt-md-0">Step 2 of 3 · Delivery &amp; Demo Payment</span>
        </div>

        <div className="alert bg-brass-soft border border-warning d-flex align-items-center gap-2 mb-4">
          <FaInfoCircle className="fs-5 flex-shrink-0" />
          <span className="small">
            <strong>Frontend Demonstration Mode:</strong> No real payment gateway or monetary charge is
            executed. All orders are saved locally for live tracking and Admin Studio testing.
          </span>
        </div>

        <form onSubmit={handlePlaceOrder} noValidate>
          <div className="row g-4">
            <div className="col-lg-7">
              {/* Saved Address Quick Picker */}
              {savedAddresses.length > 0 && (
                <div className="es-card p-4 mb-4">
                  <h6 className="editorial-serif fw-bold mb-2 d-flex align-items-center gap-2">
                    <FaMapMarkerAlt className="text-terracotta" /> Saved Delivery Addresses
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {savedAddresses.map((addr) => (
                      <button
                        type="button"
                        key={addr.id}
                        onClick={() => handleSelectSavedAddress(addr)}
                        className={`btn btn-sm text-start p-2 px-3 rounded-3 border ${
                          formData.address === addr.street
                            ? 'bg-terracotta-soft border-danger fw-semibold'
                            : 'bg-alabaster border-es text-dark'
                        }`}
                      >
                        <strong className="d-block small">{addr.label}</strong>
                        <small className="text-stone d-block text-truncate" style={{ maxWidth: '210px' }}>
                          {addr.street}
                        </small>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery Form */}
              <div className="es-card p-4 mb-4">
                <h4 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">
                  1. Delivery Details
                </h4>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Mobile Number *</label>
                    <input
                      type="text"
                      name="mobile"
                      className={`form-control ${formErrors.mobile ? 'is-invalid' : ''}`}
                      value={formData.mobile}
                      onChange={handleInputChange}
                    />
                    {formErrors.mobile && <div className="invalid-feedback">{formErrors.mobile}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Street / Flat / Building *</label>
                    <textarea
                      rows="2"
                      name="address"
                      className={`form-control ${formErrors.address ? 'is-invalid' : ''}`}
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                    {formErrors.address && <div className="invalid-feedback">{formErrors.address}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">City *</label>
                    <input
                      type="text"
                      name="city"
                      className={`form-control ${formErrors.city ? 'is-invalid' : ''}`}
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                    {formErrors.city && <div className="invalid-feedback">{formErrors.city}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      className={`form-control mono-code ${formErrors.pincode ? 'is-invalid' : ''}`}
                      value={formData.pincode}
                      onChange={handleInputChange}
                    />
                    {formErrors.pincode && <div className="invalid-feedback">{formErrors.pincode}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">
                      Kitchen / Valet Instructions (Optional)
                    </label>
                    <input
                      type="text"
                      name="deliveryInstructions"
                      className="form-control form-control-sm"
                      value={formData.deliveryInstructions}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="es-card p-4">
                <h4 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">
                  2. Payment Option (Simulated Demo)
                </h4>

                <div className="d-flex flex-column gap-3 mb-4">
                  {/* UPI */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-3 border ${
                      paymentMethod === 'upi' ? 'border-danger bg-alabaster' : 'border-es'
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          id="payUpi"
                          checked={paymentMethod === 'upi'}
                          onChange={() => setPaymentMethod('upi')}
                        />
                        <label htmlFor="payUpi" className="fw-bold d-flex align-items-center gap-2 mb-0" style={{ cursor: 'pointer' }}>
                          <FaQrcode className="text-terracotta" /> UPI Demo (GPay / PhonePe)
                        </label>
                      </div>
                      <span className="badge bg-sage-soft">Instant</span>
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="mt-3 ps-4 pt-2 border-top border-es">
                        <label className="small text-stone mb-1 d-block">Demo Virtual UPI ID</label>
                        <input
                          type="text"
                          className={`form-control form-control-sm ${formErrors.upiId ? 'is-invalid' : ''}`}
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                        />
                        {formErrors.upiId && <div className="invalid-feedback">{formErrors.upiId}</div>}
                      </div>
                    )}
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-3 border ${
                      paymentMethod === 'card' ? 'border-danger bg-alabaster' : 'border-es'
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          id="payCard"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                        />
                        <label htmlFor="payCard" className="fw-bold d-flex align-items-center gap-2 mb-0" style={{ cursor: 'pointer' }}>
                          <FaCreditCard className="text-terracotta" /> Card Payment Demo
                        </label>
                      </div>
                      <span className="badge bg-linen text-stone">Simulated</span>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="mt-3 ps-4 pt-2 border-top border-es row g-2">
                        <div className="col-12">
                          <label className="small text-stone mb-1 d-block">Demo Card Number</label>
                          <input
                            type="text"
                            className="form-control form-control-sm mono-code"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                          />
                        </div>
                        <div className="col-6">
                          <label className="small text-stone mb-1 d-block">Expiry</label>
                          <input
                            type="text"
                            className="form-control form-control-sm mono-code"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                          />
                        </div>
                        <div className="col-6">
                          <label className="small text-stone mb-1 d-block">CVV</label>
                          <input
                            type="password"
                            className="form-control form-control-sm mono-code"
                            maxLength="3"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* COD */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-3 border ${
                      paymentMethod === 'cod' ? 'border-danger bg-alabaster' : 'border-es'
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          id="payCod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        <label htmlFor="payCod" className="fw-bold d-flex align-items-center gap-2 mb-0" style={{ cursor: 'pointer' }}>
                          <FaMoneyBillWave className="text-terracotta" /> Cash on Delivery
                        </label>
                      </div>
                      <span className="badge bg-linen text-stone">Pay at Doorstep</span>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 text-stone small p-2 bg-alabaster rounded-2">
                  <FaLock className="text-sage" />
                  <span>Frontend demo checkout — zero live banking calls made.</span>
                </div>
              </div>
            </div>

            {/* Summary Column */}
            <div className="col-lg-5">
              <div className="es-card p-4 sticky-top" style={{ top: '100px' }}>
                <h5 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">
                  Table Summary ({cartItems.length})
                </h5>

                <div className="d-flex flex-column gap-3 mb-4" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  {cartItems.map((item) => (
                    <div
                      key={item.cartKey || item.id}
                      className="d-flex align-items-center justify-content-between gap-2"
                    >
                      <div className="d-flex align-items-center gap-2 min-w-0">
                        <VegBadge isVeg={item.isVeg} />
                        <div className="min-w-0">
                          <strong className="text-dark small d-block text-truncate">{item.name}</strong>
                          <small className="text-stone">
                            {item.quantity} × ₹{item.price} · {item.portionSize || 'Regular'}
                          </small>
                        </div>
                      </div>
                      <span className="fw-bold text-dark small mono-code flex-shrink-0">
                        ₹{(item.price * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-top border-es pt-3">
                  <div className="d-flex justify-content-between mb-2 small text-stone">
                    <span>Subtotal</span>
                    <span className="text-dark fw-semibold mono-code">₹{subtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="d-flex justify-content-between mb-2 small text-sage">
                      <span>Promo ({appliedCoupon?.code})</span>
                      <span className="fw-bold mono-code">-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="d-flex justify-content-between mb-2 small text-stone">
                    <span>Delivery</span>
                    <span className="text-dark fw-semibold mono-code">
                      {deliveryFee === 0 ? <strong className="text-sage">FREE</strong> : `₹${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between mb-3 small text-stone">
                    <span>GST (5%)</span>
                    <span className="text-dark fw-semibold mono-code">₹{taxAmount.toFixed(2)}</span>
                  </div>

                  <div className="d-flex justify-content-between py-3 border-top border-bottom border-es mb-4">
                    <span className="fs-5 fw-bold text-dark">Payable Amount</span>
                    <span className="fs-4 fw-bold text-dark mono-code">₹{totalAmount.toFixed(2)}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-ember w-100 py-3 fw-bold"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                        <span>Dispatching to Kitchen...</span>
                      </>
                    ) : (
                      <>
                        <FaCheckCircle /> Place Order · ₹{totalAmount.toFixed(2)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
