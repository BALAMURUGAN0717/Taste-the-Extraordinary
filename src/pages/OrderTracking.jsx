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
import SafeImage from '../components/SafeImage';

const STAGES = [
  { key: 'Order Placed', label: 'Order Placed', icon: FaCheck, desc: 'Ticket received at kitchen.' },
  { key: 'Order Confirmed', label: 'Confirmed', icon: FaShieldAlt, desc: 'Ingredients allocated.' },
  { key: 'Food Preparing', label: 'Preparing', icon: FaUtensils, desc: 'Simmering over live fire.' },
  { key: 'Ready for Pickup', label: 'Packed', icon: FaBoxOpen, desc: 'Sealed in thermal lock.' },
  { key: 'Out for Delivery', label: 'En Route', icon: FaMotorcycle, desc: 'Valet heading to you.' },
  { key: 'Delivered', label: 'Delivered', icon: FaHome, desc: 'Enjoy your meal!' }
];

export default function OrderTracking() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { orders, updateOrderStatus } = useRestaurant();

  const queryId = searchParams.get('orderId') || '';
  const [searchQuery, setSearchQuery] = useState(queryId);
  const [activeOrderId, setActiveOrderId] = useState(queryId || (orders[0]?.id || ''));

  useEffect(() => {
    if (queryId) {
      setActiveOrderId(queryId);
      setSearchQuery(queryId);
    } else if (orders.length > 0 && !activeOrderId) {
      setActiveOrderId(orders[0].id);
    }
  }, [queryId, orders, activeOrderId]);

  const activeOrder = orders.find((o) => o.id.toLowerCase() === activeOrderId.toLowerCase());

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveOrderId(searchQuery.trim());
      setSearchParams({ orderId: searchQuery.trim() });
    }
  };

  const currentStageIndex = activeOrder
    ? STAGES.findIndex((s) => s.key === activeOrder.status)
    : -1;
  const safeStageIndex = currentStageIndex >= 0 ? currentStageIndex : 0;

  const handleAdvanceStatus = () => {
    if (!activeOrder) return;
    const nextIdx = (safeStageIndex + 1) % STAGES.length;
    updateOrderStatus(activeOrder.id, STAGES[nextIdx].key);
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
          <span className="es-eyebrow mb-1">Live Kitchen Dispatch</span>
          <h1 className="display-5 fw-bold editorial-serif mt-1">Track Your Order</h1>
          <p className="text-stone">
            Enter your Order Reference ID to view real-time kitchen preparation and dispatch stages.
          </p>

          <form onSubmit={handleSearch} className="mx-auto mt-4" style={{ maxWidth: '480px' }}>
            <div className="input-group input-group-lg shadow-xs border border-es rounded-pill overflow-hidden bg-white">
              <span className="input-group-text bg-white border-0 ps-4 text-terracotta">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control border-0 ps-2 mono-code"
                placeholder="Order ID (e.g. ES-94812)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-ember px-4">
                Track
              </button>
            </div>
          </form>

          {orders.length > 0 && (
            <div className="mt-3 small text-stone">
              <span>Recent Orders: </span>
              {orders.slice(0, 3).map((o, idx) => (
                <button
                  type="button"
                  key={o.id}
                  onClick={() => {
                    setActiveOrderId(o.id);
                    setSearchQuery(o.id);
                    setSearchParams({ orderId: o.id });
                  }}
                  className="btn btn-sm btn-link p-0 mx-1 text-terracotta fw-bold text-decoration-none mono-code"
                >
                  {o.id}
                  {idx < Math.min(orders.length, 3) - 1 ? ',' : ''}
                </button>
              ))}
            </div>
          )}
        </div>

        {!activeOrder ? (
          <div className="es-card p-5 text-center mx-auto" style={{ maxWidth: '520px' }}>
            <h4 className="editorial-serif fw-bold text-stone mb-2">Order Reference Not Found</h4>
            <p className="text-stone small mb-4">
              No order matching "<strong>{activeOrderId}</strong>" exists in this browser session.
            </p>
            <Link to="/menu" className="btn btn-ember btn-sm">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="row g-4 justify-content-center">
            <div className="col-lg-10">
              <div className="es-card p-4 p-md-5 mb-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center pb-4 mb-4 border-bottom border-es">
                  <div>
                    <span className="badge bg-terracotta-soft text-uppercase px-3 py-1 mb-2">
                      Status: {activeOrder.status}
                    </span>
                    <h3 className="editorial-serif fw-bold m-0 text-dark mono-code">
                      Order {activeOrder.id}
                    </h3>
                    <small className="text-stone">
                      Placed on{' '}
                      {new Date(activeOrder.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </small>
                  </div>

                  <div className="text-md-end mt-3 mt-md-0">
                    <span className="text-stone small d-block">Estimated Arrival</span>
                    <strong className="fs-4 text-dark d-flex align-items-center gap-2 justify-content-md-end">
                      <FaClock className="text-terracotta" />
                      {activeOrder.status === 'Delivered'
                        ? 'Delivered'
                        : activeOrder.estimatedDelivery || '25-35 mins'}
                    </strong>
                    {activeOrder.status !== 'Cancelled' && (
                      <button
                        type="button"
                        onClick={handleAdvanceStatus}
                        className="btn btn-sm btn-outline-dark mt-2"
                      >
                        ▶ Advance Demo Stage
                      </button>
                    )}
                  </div>
                </div>

                {activeOrder.status === 'Cancelled' ? (
                  <div className="alert alert-danger m-0">
                    This order has been cancelled. Contact concierge if you need assistance.
                  </div>
                ) : (
                  <div className="py-3">
                    <div className="d-flex justify-content-between align-items-center flex-column flex-md-row gap-4 gap-md-0">
                      {STAGES.map((stage, idx) => {
                        const Icon = stage.icon;
                        const isCompleted = idx < safeStageIndex;
                        const isCurrent = idx === safeStageIndex;
                        return (
                          <div
                            key={stage.key}
                            className={`tracking-step ${isCompleted ? 'completed' : ''} ${
                              isCurrent ? 'current' : ''
                            }`}
                          >
                            {idx < STAGES.length - 1 && (
                              <div
                                className={`step-line d-none d-md-block ${
                                  idx < safeStageIndex ? 'completed' : ''
                                }`}
                              />
                            )}
                            <div className="step-icon-circle">
                              <Icon />
                            </div>
                            <span className="fw-bold small text-dark mt-1" style={{ fontSize: '0.82rem' }}>
                              {stage.label}
                            </span>
                            <span
                              className="text-stone small d-none d-lg-block mt-1 px-1"
                              style={{ fontSize: '0.72rem', maxWidth: '130px' }}
                            >
                              {stage.desc}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="row g-4">
                <div className="col-md-7">
                  <div className="es-card p-4 h-100">
                    <h5 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">
                      Items in This Order
                    </h5>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {activeOrder.items?.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-center justify-content-between gap-3">
                          <div className="d-flex align-items-center gap-3">
                            {item.image && (
                              <SafeImage
                                src={item.image}
                                alt={item.name}
                                className="rounded-3 object-fit-cover"
                                style={{ width: '54px', height: '54px' }}
                              />
                            )}
                            <div>
                              <div className="d-flex align-items-center gap-2">
                                <VegBadge isVeg={item.isVeg} />
                                <strong className="text-dark small">{item.name}</strong>
                              </div>
                              <small className="text-stone">
                                Qty: {item.quantity} × ₹{item.price}
                              </small>
                            </div>
                          </div>
                          <span className="fw-bold text-dark small mono-code">
                            ₹{(item.price * item.quantity).toFixed(0)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-top border-es pt-3 small">
                      <div className="d-flex justify-content-between mb-1 text-stone">
                        <span>Subtotal</span>
                        <span className="mono-code">₹{activeOrder.pricing?.subtotal?.toFixed(2) || '0.00'}</span>
                      </div>
                      {activeOrder.pricing?.discount > 0 && (
                        <div className="d-flex justify-content-between mb-1 text-sage">
                          <span>Promo ({activeOrder.pricing?.couponApplied})</span>
                          <span className="mono-code">-₹{activeOrder.pricing?.discount?.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between mb-1 text-stone">
                        <span>Delivery</span>
                        <span className="mono-code">
                          {activeOrder.pricing?.deliveryFee === 0
                            ? 'FREE'
                            : `₹${activeOrder.pricing?.deliveryFee}`}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mb-2 text-stone">
                        <span>GST (5%)</span>
                        <span className="mono-code">₹{activeOrder.pricing?.tax?.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between pt-2 border-top border-es fw-bold fs-6 text-dark">
                        <span>Total Paid</span>
                        <span className="mono-code">₹{activeOrder.pricing?.total?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-5">
                  <div className="es-card p-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es">
                        Delivery Destination
                      </h5>
                      <div className="mb-3">
                        <small className="text-stone d-block fw-semibold text-uppercase">Recipient</small>
                        <strong className="text-dark">{activeOrder.customer?.name}</strong>
                        <div className="small text-stone d-flex align-items-center gap-1 mt-1">
                          <FaPhoneAlt className="text-terracotta" size={12} /> {activeOrder.customer?.mobile}
                        </div>
                      </div>
                      <div className="mb-3">
                        <small className="text-stone d-block fw-semibold text-uppercase">Address</small>
                        <p className="text-dark small mb-0 d-flex align-items-start gap-1">
                          <FaMapMarkerAlt className="text-terracotta mt-1 flex-shrink-0" />
                          <span>
                            {activeOrder.customer?.address}, {activeOrder.customer?.city} –{' '}
                            {activeOrder.customer?.pincode}
                          </span>
                        </p>
                      </div>
                      {activeOrder.customer?.instructions && (
                        <div className="p-2 rounded-2 bg-alabaster border border-es small text-stone mb-3">
                          <strong>Note:</strong> {activeOrder.customer.instructions}
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-alabaster rounded-3 border border-es">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <FaPhoneAlt className="text-terracotta" size={12} />
                        <span className="small fw-bold">Concierge Support</span>
                      </div>
                      <p className="small text-stone m-0">
                        Questions about your dispatch? Call <strong>+91 98401 23456</strong>.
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
