import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaCreditCard, 
  FaMoneyBillWave, 
  FaQrcode, 
  FaCheckCircle, 
  FaLock, 
  FaArrowLeft, 
  FaInfoCircle 
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, subtotal, deliveryFee, discountAmount, taxAmount, totalAmount, appliedCoupon, clearCart } = useCart();
  const { currentUser } = useAuth();
  const { createOrder } = useRestaurant();

  // Form Fields initialized with demo user info if available
  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Praveen Kumar',
    email: currentUser?.email || 'praveen@virundhuhouse.com',
    mobile: currentUser?.mobile || '+91 98400 12345',
    address: currentUser?.address || 'Plot 24, Grand Palace Enclave, Anna Nagar West',
    city: currentUser?.city || 'Chennai',
    pincode: currentUser?.pincode || '600040',
    deliveryInstructions: 'Ring the doorbell and place safely at the door.'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'cod', 'upi', 'card'
  const [upiId, setUpiId] = useState('praveen@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8921');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('789');

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If cart is empty, redirect
  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3 className="serif-font fw-bold">No Items in Cart</h3>
        <p className="text-muted">Please add delicious items to your cart before proceeding to checkout.</p>
        <Link to="/menu" className="btn btn-royal">
          Browse Menu
        </Link>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    if (!formData.mobile.trim()) errors.mobile = 'Mobile number is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email is required.';
    if (!formData.address.trim()) errors.address = 'Delivery address is required.';
    if (!formData.city.trim()) errors.city = 'City is required.';
    if (!formData.pincode.trim() || formData.pincode.length < 5) errors.pincode = 'Valid pincode required.';
    return errors;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      window.scrollTo({ top: 150, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderPayload = {
        customer: {
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
          instructions: formData.deliveryInstructions
        },
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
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
        paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? 'UPI Demo' : 'Card Payment Demo',
        paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid',
        status: 'Order Placed'
      };

      const placedOrder = createOrder(orderPayload);
      clearCart();
      setIsSubmitting(false);
      navigate(`/order-success/${placedOrder.id}`);
    }, 1200);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Breadcrumb */}
        <div className="mb-4">
          <Link to="/cart" className="text-decoration-none text-muted small d-inline-flex align-items-center gap-1 hover-gold">
            <FaArrowLeft size={11} /> Return to Cart
          </Link>
        </div>

        {/* Demo Notice Alert */}
        <div className="alert alert-warning border-warning d-flex align-items-center gap-2 mb-4 shadow-sm">
          <FaInfoCircle className="fs-5 text-dark" />
          <span className="small">
            <strong>Frontend Demonstration Notice:</strong> This is a simulation platform for portfolio demonstration. No real financial transaction or bank charge will occur.
          </span>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="row g-4">
            {/* Left Column: Delivery Info & Payment */}
            <div className="col-lg-7">
              {/* Delivery Address Card */}
              <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
                <h4 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center justify-content-between">
                  <span>1. Delivery Destination</span>
                  <span className="badge bg-light text-muted small border">Step 1 of 2</span>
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
                      placeholder="e.g. S. Praveen Kumar"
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
                      placeholder="+91 98400 12345"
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
                      placeholder="praveen@example.com"
                    />
                    {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Street / Flat / House Address *</label>
                    <textarea
                      rows="2"
                      name="address"
                      className={`form-control ${formErrors.address ? 'is-invalid' : ''}`}
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Apartment name, door number, street, landmark..."
                    ></textarea>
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
                      placeholder="Chennai"
                    />
                    {formErrors.city && <div className="invalid-feedback">{formErrors.city}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      className={`form-control ${formErrors.pincode ? 'is-invalid' : ''}`}
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="600040"
                    />
                    {formErrors.pincode && <div className="invalid-feedback">{formErrors.pincode}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Delivery Instructions (Optional)</label>
                    <input
                      type="text"
                      name="deliveryInstructions"
                      className="form-control form-control-sm"
                      value={formData.deliveryInstructions}
                      onChange={handleInputChange}
                      placeholder="e.g. Leave with security, ring bell twice..."
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods Card */}
              <div className="bg-white p-4 rounded-4 shadow-sm border">
                <h4 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center justify-content-between">
                  <span>2. Select Payment Method (Demo)</span>
                  <span className="badge bg-light text-muted small border">Step 2 of 2</span>
                </h4>

                <div className="d-flex flex-column gap-3 mb-4">
                  {/* UPI Demo Option */}
                  <div 
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-3 border cursor-pointer ${paymentMethod === 'upi' ? 'border-warning bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="form-check d-flex align-items-center justify-content-between p-0 m-0">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          className="form-check-input ms-0 mt-0"
                          type="radio"
                          name="paymentMethod"
                          id="payUpi"
                          checked={paymentMethod === 'upi'}
                          onChange={() => setPaymentMethod('upi')}
                        />
                        <label className="form-check-label fw-bold d-flex align-items-center gap-2 cursor-pointer" htmlFor="payUpi">
                          <FaQrcode className="text-gold fs-5" /> Instant UPI Demo (GPay, PhonePe, Paytm)
                        </label>
                      </div>
                      <span className="badge bg-success-subtle text-success small">Fastest</span>
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="mt-3 ps-4 pt-2 border-top">
                        <label className="small text-muted mb-1 d-block">Demo Virtual UPI ID:</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                        />
                        <small className="text-muted d-block mt-1">Instant simulated approval on checkout click.</small>
                      </div>
                    )}
                  </div>

                  {/* Card Demo Option */}
                  <div 
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-3 border cursor-pointer ${paymentMethod === 'card' ? 'border-warning bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="form-check d-flex align-items-center justify-content-between p-0 m-0">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          className="form-check-input ms-0 mt-0"
                          type="radio"
                          name="paymentMethod"
                          id="payCard"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                        />
                        <label className="form-check-label fw-bold d-flex align-items-center gap-2 cursor-pointer" htmlFor="payCard">
                          <FaCreditCard className="text-gold fs-5" /> Debit / Credit Card Demo
                        </label>
                      </div>
                      <span className="badge bg-light text-muted small border">Simulated</span>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="mt-3 ps-4 pt-2 border-top">
                        <div className="row g-2">
                          <div className="col-12">
                            <label className="small text-muted mb-1 d-block">Card Number</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                            />
                          </div>
                          <div className="col-6">
                            <label className="small text-muted mb-1 d-block">Valid Thru</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                            />
                          </div>
                          <div className="col-6">
                            <label className="small text-muted mb-1 d-block">CVV</label>
                            <input
                              type="password"
                              className="form-control form-control-sm"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              maxLength="3"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Cash on Delivery Option */}
                  <div 
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-3 border cursor-pointer ${paymentMethod === 'cod' ? 'border-warning bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="form-check d-flex align-items-center justify-content-between p-0 m-0">
                      <div className="d-flex align-items-center gap-3">
                        <input
                          className="form-check-input ms-0 mt-0"
                          type="radio"
                          name="paymentMethod"
                          id="payCod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        <label className="form-check-label fw-bold d-flex align-items-center gap-2 cursor-pointer" htmlFor="payCod">
                          <FaMoneyBillWave className="text-gold fs-5" /> Cash on Delivery (COD)
                        </label>
                      </div>
                      <span className="badge bg-light text-muted small border">Pay at Doorstep</span>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 text-muted small p-2 bg-light rounded-2">
                  <FaLock className="text-success" />
                  <span>256-Bit SSL Encrypted Demo Checkout Session</span>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="col-lg-5">
              <div className="bg-white p-4 rounded-4 shadow-sm border sticky-top" style={{ top: '90px' }}>
                <h5 className="serif-font fw-bold mb-3 pb-2 border-bottom">Order Summary ({cartItems.length} items)</h5>

                <div className="d-flex flex-column gap-3 mb-4" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex align-items-center justify-content-between gap-3">
                      <div className="d-flex align-items-center gap-2">
                        <VegBadge isVeg={item.isVeg} />
                        <div>
                          <strong className="text-dark small d-block text-truncate" style={{ maxWidth: '180px' }}>
                            {item.name}
                          </strong>
                          <small className="text-muted">Qty: {item.quantity} × ₹{item.price}</small>
                        </div>
                      </div>
                      <span className="fw-bold text-dark small">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Bill Breakdown */}
                <div className="border-top pt-3">
                  <div className="d-flex justify-content-between mb-2 small text-muted">
                    <span>Subtotal</span>
                    <span className="text-dark fw-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="d-flex justify-content-between mb-2 small text-success">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span className="fw-bold">-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="d-flex justify-content-between mb-2 small text-muted">
                    <span>Delivery Charge</span>
                    <span className="text-dark fw-semibold">
                      {deliveryFee === 0 ? <strong className="text-success">FREE</strong> : `₹${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between mb-3 small text-muted">
                    <span>GST (5%)</span>
                    <span className="text-dark fw-semibold">₹{taxAmount.toFixed(2)}</span>
                  </div>

                  <div className="d-flex justify-content-between py-3 border-top border-bottom mb-4">
                    <span className="fs-5 fw-bold text-dark">Total Amount</span>
                    <span className="fs-4 fw-bold text-dark">₹{totalAmount.toFixed(2)}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-royal w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Securing Your Feast...</span>
                      </>
                    ) : (
                      <>
                        <FaCheckCircle />
                        <span>Place Royal Feast Order (₹{totalAmount.toFixed(2)})</span>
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
