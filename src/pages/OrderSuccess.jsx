import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FaCheckCircle, 
  FaMapMarkerAlt, 
  FaUtensils, 
  FaCopy, 
  FaCheck, 
  FaArrowRight, 
  FaMotorcycle, 
  FaPrint 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { orders } = useRestaurant();
  const [copied, setCopied] = useState(false);

  const order = orders.find(o => o.id === orderId);

  const handleCopyId = () => {
    if (orderId) {
      navigator.clipboard.writeText(orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="py-5">
      <div className="container py-3">
        <div className="max-w-2xl mx-auto bg-white p-4 p-md-5 rounded-4 shadow-sm border" style={{ maxWidth: '720px' }}>
          {/* Success Check Icon */}
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex p-3 rounded-circle bg-success-subtle text-success mb-3 shadow-sm"
              style={{ fontSize: '3rem' }}
            >
              <FaCheckCircle />
            </div>
            <span className="badge bg-gold text-dark fw-bold text-uppercase px-3 py-1 mb-2">Order Confirmed</span>
            <h1 className="serif-font display-6 fw-bold mb-2">Royal Banquet on Its Way!</h1>
            <p className="text-muted">
              Thank you for dining with Virundhu House. Our master chefs have received your feast order and are preparing it with pure heritage ingredients.
            </p>
          </div>

          {/* Order ID banner */}
          <div className="p-3 bg-light rounded-3 border d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 mb-4">
            <div>
              <small className="text-muted text-uppercase d-block fw-semibold">Order Reference ID</small>
              <strong className="fs-5 text-dark brand-font">{orderId}</strong>
            </div>
            <button
              onClick={handleCopyId}
              className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
            >
              {copied ? <FaCheck className="text-success" /> : <FaCopy />}
              <span>{copied ? 'Copied' : 'Copy ID'}</span>
            </button>
          </div>

          {/* Quick info grid */}
          <div className="row g-3 text-center mb-4 pb-3 border-bottom">
            <div className="col-4">
              <small className="text-muted d-block">Estimated Prep Time</small>
              <strong className="text-dark">30-40 Mins</strong>
            </div>
            <div className="col-4 border-start border-end">
              <small className="text-muted d-block">Payment Mode</small>
              <strong className="text-dark">{order?.paymentMethod || 'UPI Demo'}</strong>
            </div>
            <div className="col-4">
              <small className="text-muted d-block">Current Stage</small>
              <strong className="text-warning">Order Placed</strong>
            </div>
          </div>

          {/* Ordered items summary */}
          {order && order.items && (
            <div className="mb-4">
              <h6 className="fw-bold serif-font mb-3 text-dark">Ordered Delicacies:</h6>
              <div className="d-flex flex-column gap-2">
                {order.items.map((item, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center p-2 rounded-2 bg-light">
                    <div className="d-flex align-items-center gap-2">
                      <VegBadge isVeg={item.isVeg} />
                      <span className="small fw-semibold">{item.name} <span className="text-muted">× {item.quantity}</span></span>
                    </div>
                    <span className="small fw-bold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="d-flex justify-content-between pt-3 mt-3 border-top fw-bold text-dark">
                <span>Total Paid (Demo)</span>
                <span className="fs-5">₹{order.pricing?.total?.toFixed(2) || '0.00'}</span>
              </div>
            </div>
          )}

          {/* Destination */}
          {order && order.customer && (
            <div className="p-3 bg-light rounded-3 mb-4 small text-muted">
              <strong className="text-dark d-flex align-items-center gap-1 mb-1">
                <FaMapMarkerAlt className="text-gold" /> Delivering To:
              </strong>
              <span>{order.customer.name} ({order.customer.mobile})</span><br />
              <span>{order.customer.address}, {order.customer.city} - {order.customer.pincode}</span>
            </div>
          )}

          {/* Action buttons */}
          <div className="d-flex flex-column flex-sm-row gap-3 pt-2">
            <Link
              to={`/track?orderId=${orderId}`}
              className="btn btn-royal flex-grow-1 py-3 d-flex align-items-center justify-content-center gap-2"
            >
              <FaMotorcycle /> Track Live Order Status
            </Link>
            <Link
              to="/menu"
              className="btn btn-outline-dark flex-grow-1 py-3 d-flex align-items-center justify-content-center gap-2"
            >
              <FaUtensils /> Order More Delicacies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
