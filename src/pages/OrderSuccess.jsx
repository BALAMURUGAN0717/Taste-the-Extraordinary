import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaUtensils,
  FaCopy,
  FaCheck,
  FaMotorcycle,
  FaPrint
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { orders } = useRestaurant();
  const [copied, setCopied] = useState(false);

  const order = orders.find((o) => o.id === orderId);

  const handleCopyId = () => {
    if (orderId && navigator.clipboard) {
      navigator.clipboard.writeText(orderId).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="py-5">
      <div className="container py-2">
        <div className="mx-auto es-card print-only-card p-4 p-md-5" style={{ maxWidth: '720px' }}>
          <div className="text-center mb-4">
            <div
              className="d-inline-flex p-3 rounded-circle bg-sage-soft mb-3"
              style={{ fontSize: '2.8rem' }}
            >
              <FaCheckCircle />
            </div>
            <span className="badge bg-brass-soft text-uppercase px-3 py-1 mb-2 d-inline-block">
              Order Received by Kitchen
            </span>
            <h1 className="editorial-serif display-5 fw-bold mb-2">Your Feast is in Motion</h1>
            <p className="text-stone">
              Thank you for dining with Ember &amp; Saffron. Our chefs have begun preparing your order fresh.
            </p>
          </div>

          <div className="p-3 bg-alabaster rounded-3 border border-es d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 mb-4">
            <div>
              <small className="text-stone text-uppercase d-block fw-semibold">Order Reference ID</small>
              <strong className="fs-4 text-dark mono-code">{orderId}</strong>
            </div>
            <div className="d-flex gap-2 no-print">
              <button
                type="button"
                onClick={handleCopyId}
                className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
              >
                {copied ? <FaCheck className="text-sage" /> : <FaCopy />}
                <span>{copied ? 'Copied' : 'Copy ID'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn btn-sm btn-outline-dark d-flex align-items-center gap-1"
              >
                <FaPrint /> Print Receipt
              </button>
            </div>
          </div>

          <div className="row g-3 text-center mb-4 pb-3 border-bottom border-es">
            <div className="col-4">
              <small className="text-stone d-block">Estimated ETA</small>
              <strong className="text-dark">{order?.estimatedDelivery || '30-35 mins'}</strong>
            </div>
            <div className="col-4 border-start border-end border-es">
              <small className="text-stone d-block">Payment Mode</small>
              <strong className="text-dark">{order?.paymentMethod || 'Demo'}</strong>
            </div>
            <div className="col-4">
              <small className="text-stone d-block">Current Stage</small>
              <strong className="text-terracotta">{order?.status || 'Order Placed'}</strong>
            </div>
          </div>

          {order && order.items && (
            <div className="mb-4">
              <h5 className="editorial-serif fw-bold mb-3">Receipt Breakdown</h5>
              <div className="d-flex flex-column gap-2">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex justify-content-between align-items-center p-2 px-3 rounded-2 bg-alabaster border border-es"
                  >
                    <div className="d-flex align-items-center gap-2">
                      <VegBadge isVeg={item.isVeg} />
                      <span className="small fw-semibold">
                        {item.name}{' '}
                        <span className="text-stone">
                          ({item.portionSize || 'Regular'}) × {item.quantity}
                        </span>
                      </span>
                    </div>
                    <span className="small fw-bold mono-code">₹{(item.price * item.quantity).toFixed(0)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-top border-es small">
                {order.pricing?.discount > 0 && (
                  <div className="d-flex justify-content-between text-sage mb-1">
                    <span>Promo Savings ({order.pricing.couponApplied})</span>
                    <span className="mono-code">-₹{order.pricing.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between text-stone mb-1">
                  <span>GST (5%) &amp; Delivery</span>
                  <span className="mono-code">
                    ₹{((order.pricing?.tax || 0) + (order.pricing?.deliveryFee || 0)).toFixed(2)}
                  </span>
                </div>
                <div className="d-flex justify-content-between pt-2 border-top border-es fw-bold text-dark fs-5">
                  <span>Total (Demo)</span>
                  <span className="mono-code">₹{order.pricing?.total?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            </div>
          )}

          {order && order.customer && (
            <div className="p-3 bg-alabaster border border-es rounded-3 mb-4 small text-stone">
              <strong className="text-dark d-flex align-items-center gap-1 mb-1">
                <FaMapMarkerAlt className="text-terracotta" /> Dispatching To:
              </strong>
              <span>
                {order.customer.name} ({order.customer.mobile})
              </span>
              <br />
              <span>
                {order.customer.address}, {order.customer.city} – {order.customer.pincode}
              </span>
            </div>
          )}

          <div className="d-flex flex-column flex-sm-row gap-3 pt-2 no-print">
            <Link to={`/track?orderId=${orderId}`} className="btn btn-ember flex-grow-1 py-3">
              <FaMotorcycle /> Track Live Order
            </Link>
            <Link to="/menu" className="btn btn-outline-dark flex-grow-1 py-3">
              <FaUtensils /> Order More Dishes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
