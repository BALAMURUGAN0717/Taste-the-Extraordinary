import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaCheck, 
  FaClock, 
  FaMotorcycle, 
  FaUtensils, 
  FaBoxOpen, 
  FaHome, 
  FaMapMarkerAlt, 
  FaPhoneAlt,
  FaShieldAlt
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

const STAGES = [
  { key: "Order Placed", label: "Order Placed", icon: FaCheck, desc: "Your feast request has been registered in our kitchen." },
  { key: "Order Confirmed", label: "Order Confirmed", icon: FaShieldAlt, desc: "Order validated and kitchen ingredients allocated." },
  { key: "Food Preparing", label: "Food Preparing", icon: FaUtensils, desc: "Master chefs are cooking in slow copper handis." },
  { key: "Ready for Pickup", label: "Ready for Pickup", icon: FaBoxOpen, desc: "Sealed in multi-layer insulated thermal containers." },
  { key: "Out for Delivery", label: "Out for Delivery", icon: FaMotorcycle, desc: "Royal Feast delivery valet is speeding to your address." },
  { key: "Delivered", label: "Delivered", icon: FaHome, desc: "Enjoy your extraordinary royal feast!" }
];

export default function OrderTracking() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { orders, updateOrderStatus } = useRestaurant();

  const queryId = searchParams.get('orderId') || '';
  const [searchQuery, setSearchQuery] = useState(queryId);
  const [activeOrderId, setActiveOrderId] = useState(queryId || (orders.length > 0 ? orders[0].id : ''));

  useEffect(() => {
    if (queryId) {
      setActiveOrderId(queryId);
      setSearchQuery(queryId);
    } else if (orders.length > 0 && !activeOrderId) {
      setActiveOrderId(orders[0].id);
    }
  }, [queryId, orders]);

  const activeOrder = orders.find(o => o.id.toLowerCase() === activeOrderId.toLowerCase());

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveOrderId(searchQuery.trim());
      setSearchParams({ orderId: searchQuery.trim() });
    }
  };

  // Determine stage progression index (0 to 5)
  const currentStageIndex = activeOrder 
    ? STAGES.findIndex(s => s.key === activeOrder.status)
    : -1;
  const safeStageIndex = currentStageIndex >= 0 ? currentStageIndex : 0;

  // Demo simulator button to advance status for presentation
  const handleAdvanceStatus = () => {
    if (!activeOrder) return;
    const nextIdx = (safeStageIndex + 1) % STAGES.length;
    updateOrderStatus(activeOrder.id, STAGES[nextIdx].key);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Live Valet Dispatch</span>
          <h1 className="display-5 fw-bold serif-font mt-1">Track Your Royal Feast</h1>
          <p className="text-muted">Enter your unique Order Reference ID to monitor real-time kitchen preparation and delivery valet coordinates.</p>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto mt-4" style={{ maxWidth: '480px' }}>
            <div className="input-group input-group-lg shadow-sm border rounded-pill overflow-hidden bg-white">
              <span className="input-group-text bg-white border-0 ps-4 text-gold">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control border-0 ps-2"
                placeholder="Enter Order ID (e.g. RF-89210)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-royal px-4">
                Track
              </button>
            </div>
          </form>

          {/* Quick links to existing demo orders */}
          {orders.length > 0 && (
            <div className="mt-3 small text-muted">
              <span>Sample Active Orders: </span>
              {orders.slice(0, 3).map((o, idx) => (
                <button
                  key={o.id}
                  onClick={() => { setActiveOrderId(o.id); setSearchQuery(o.id); }}
                  className="btn btn-sm btn-link p-0 mx-1 text-gold fw-bold text-decoration-none"
                >
                  {o.id}{idx < Math.min(orders.length, 3) - 1 ? ',' : ''}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tracking Details */}
        {!activeOrder ? (
          <div className="bg-white p-5 rounded-4 shadow-sm border text-center max-w-md mx-auto" style={{ maxWidth: '540px' }}>
            <h4 className="serif-font fw-bold text-muted mb-2">Order Not Located</h4>
            <p className="text-muted small mb-4">
              We couldn't find an order with ID "<strong>{activeOrderId}</strong>". Please verify your order receipt or place a new order.
            </p>
            <Link to="/menu" className="btn btn-royal btn-sm">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="row g-4 justify-content-center">
            <div className="col-lg-10">
              {/* Stepper Progress Bar */}
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border mb-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center pb-4 mb-4 border-bottom">
                  <div>
                    <span className="badge bg-gold text-dark fw-bold text-uppercase px-3 py-1 mb-1">
                      Status: {activeOrder.status}
                    </span>
                    <h3 className="serif-font fw-bold m-0 text-dark">Order {activeOrder.id}</h3>
                    <small className="text-muted">
                      Placed on {new Date(activeOrder.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </small>
                  </div>

                  <div className="text-md-end mt-3 mt-md-0">
                    <span className="text-muted small d-block">Estimated Arrival</span>
                    <strong className="fs-4 text-dark d-flex align-items-center gap-1 justify-content-md-end">
                      <FaClock className="text-gold" /> {activeOrder.status === 'Delivered' ? 'Delivered' : activeOrder.estimatedDelivery || '30-40 mins'}
                    </strong>
                    {/* Demo progression button */}
                    <button
                      onClick={handleAdvanceStatus}
                      className="btn btn-sm btn-outline-warning text-dark mt-2"
                      title="Advance to next stage for frontend demonstration"
                    >
                      ▶ Simulate Next Stage
                    </button>
                  </div>
                </div>

                {/* Multi-step timeline */}
                <div className="position-relative py-3">
                  <div className="d-flex justify-content-between align-items-center flex-column flex-md-row gap-4 gap-md-0">
                    {STAGES.map((stage, idx) => {
                      const Icon = stage.icon;
                      const isCompleted = idx < safeStageIndex;
                      const isCurrent = idx === safeStageIndex;

                      return (
                        <div
                          key={stage.key}
                          className={`tracking-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                        >
                          {/* Connecting line */}
                          {idx < STAGES.length - 1 && (
                            <div className={`step-line d-none d-md-block ${idx < safeStageIndex ? 'completed' : ''}`} />
                          )}

                          <div className="step-icon-circle">
                            <Icon />
                          </div>

                          <span className="fw-bold small text-dark mt-1" style={{ fontSize: '0.8rem' }}>
                            {stage.label}
                          </span>
                          <span className="text-muted small d-none d-lg-block mt-1 px-1" style={{ fontSize: '0.72rem', maxWidth: '140px' }}>
                            {stage.desc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Order Info & Delivery Address Cards */}
              <div className="row g-4">
                {/* Left: Ordered Delicacies */}
                <div className="col-md-7">
                  <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
                    <h5 className="serif-font fw-bold mb-3 pb-2 border-bottom">Delicacies in this Feast</h5>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {activeOrder.items?.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-center justify-content-between gap-3">
                          <div className="d-flex align-items-center gap-3">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="rounded-3 object-fit-cover shadow-sm"
                                style={{ width: '56px', height: '56px' }}
                              />
                            )}
                            <div>
                              <div className="d-flex align-items-center gap-2">
                                <VegBadge isVeg={item.isVeg} />
                                <strong className="text-dark small">{item.name}</strong>
                              </div>
                              <small className="text-muted">Quantity: {item.quantity} × ₹{item.price}</small>
                            </div>
                          </div>
                          <span className="fw-bold text-dark small">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pricing summary */}
                    <div className="border-top pt-3 small">
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Subtotal</span>
                        <span>₹{activeOrder.pricing?.subtotal?.toFixed(2) || '0.00'}</span>
                      </div>
                      {activeOrder.pricing?.discount > 0 && (
                        <div className="d-flex justify-content-between mb-1 text-success">
                          <span>Discount ({activeOrder.pricing?.couponApplied || 'Coupon'})</span>
                          <span>-₹{activeOrder.pricing?.discount?.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Delivery Fee</span>
                        <span>{activeOrder.pricing?.deliveryFee === 0 ? 'FREE' : `₹${activeOrder.pricing?.deliveryFee}`}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2 text-muted">
                        <span>Taxes & GST</span>
                        <span>₹{activeOrder.pricing?.tax?.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between pt-2 border-top fw-bold fs-6 text-dark">
                        <span>Total Paid</span>
                        <span>₹{activeOrder.pricing?.total?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Delivery Address & Valet */}
                <div className="col-md-5">
                  <div className="bg-white p-4 rounded-4 shadow-sm border h-100 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="serif-font fw-bold mb-3 pb-2 border-bottom">Delivery Coordinates</h5>

                      <div className="mb-3">
                        <small className="text-muted d-block fw-semibold text-uppercase">Recipient</small>
                        <strong className="text-dark">{activeOrder.customer?.name}</strong>
                        <div className="small text-muted d-flex align-items-center gap-1 mt-1">
                          <FaPhoneAlt className="text-gold" /> {activeOrder.customer?.mobile}
                        </div>
                      </div>

                      <div className="mb-3">
                        <small className="text-muted d-block fw-semibold text-uppercase">Destination</small>
                        <p className="text-dark small mb-0 d-flex align-items-start gap-1">
                          <FaMapMarkerAlt className="text-gold mt-1 flex-shrink-0" />
                          <span>
                            {activeOrder.customer?.address}, {activeOrder.customer?.city} - {activeOrder.customer?.pincode}
                          </span>
                        </p>
                      </div>

                      {activeOrder.customer?.instructions && (
                        <div className="p-2 rounded-2 bg-light small text-muted mb-3">
                          <strong>Note:</strong> {activeOrder.customer.instructions}
                        </div>
                      )}
                    </div>

                    {/* Support card */}
                    <div className="p-3 bg-light rounded-3 border">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <FaPhoneAlt className="text-gold" />
                        <span className="small fw-bold">Royal Concierge Helpdesk</span>
                      </div>
                      <p className="small text-muted m-0">
                        Need assistance with this order? Call our dining desk at <strong>+91 98401 23456</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
