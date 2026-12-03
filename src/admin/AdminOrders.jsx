import React, { useState } from 'react';
import { 
  FaSearch, 
  FaFilter, 
  FaEye, 
  FaTimesCircle, 
  FaCheckCircle, 
  FaClock, 
  FaMotorcycle, 
  FaTimes, 
  FaPhoneAlt, 
  FaMapMarkerAlt 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function AdminOrders() {
  const { orders, updateOrderStatus, cancelOrder } = useRestaurant();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const query = searchTerm.toLowerCase();
    const matchesSearch = searchTerm.trim() === '' ||
      order.id.toLowerCase().includes(query) ||
      (order.customer && order.customer.name.toLowerCase().includes(query)) ||
      (order.customer && order.customer.mobile.includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Live Order Dispatch Management</h2>
          <p className="text-muted small m-0 mt-1">Real-time status updates, delivery dispatch, and order fulfillment controls.</p>
        </div>
        <span className="badge bg-gold text-dark fs-6 px-3 py-2 fw-semibold mt-2 mt-md-0">
          {orders.length} Total Feasts Placed
        </span>
      </div>

      {/* Filter / Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control bg-light border-start-0"
                placeholder="Search by Order ID (RF-...), customer name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-6 d-flex align-items-center gap-2">
            <FaFilter className="text-muted d-none d-sm-block" />
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Order Stages</option>
              <option value="Order Placed">Order Placed</option>
              <option value="Order Confirmed">Order Confirmed</option>
              <option value="Food Preparing">Food Preparing</option>
              <option value="Ready for Pickup">Ready for Pickup</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="admin-card">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <h5>No orders matched your search criteria.</h5>
            <button onClick={() => { setSearchTerm(''); setStatusFilter('all'); }} className="btn btn-sm btn-royal mt-2">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle table-hover mb-0">
              <thead className="table-light small text-uppercase text-muted">
                <tr>
                  <th>Order ID & Date</th>
                  <th>Customer Information</th>
                  <th>Items Summary</th>
                  <th>Amount & Payment</th>
                  <th>Current Status</th>
                  <th>Update Stage</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id}>
                    <td>
                      <strong className="brand-font text-dark fs-6">{order.id}</strong>
                      <small className="text-muted d-block">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </small>
                    </td>

                    <td>
                      <div className="small fw-bold text-dark">{order.customer?.name}</div>
                      <small className="text-muted d-block">{order.customer?.mobile}</small>
                      <small className="text-muted text-truncate d-block" style={{ maxWidth: '180px' }}>
                        {order.customer?.city}
                      </small>
                    </td>

                    <td>
                      <div className="small">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="text-truncate" style={{ maxWidth: '200px' }}>
                            • {item.name} × {item.quantity}
                          </div>
                        ))}
                      </div>
                    </td>

                    <td>
                      <strong className="text-dark fs-6">₹{order.pricing?.total?.toFixed(2) || '0.00'}</strong>
                      <small className="text-muted d-block">{order.paymentMethod}</small>
                      <span className={`badge ${order.paymentStatus === 'Paid' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                        {order.paymentStatus || 'Paid'}
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${
                        order.status === 'Delivered' 
                          ? 'bg-success' 
                          : order.status === 'Cancelled' 
                            ? 'bg-danger' 
                            : 'bg-warning text-dark'
                      }`}>
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        style={{ fontSize: '0.8rem', minWidth: '140px' }}
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="Order Confirmed">Order Confirmed</option>
                        <option value="Food Preparing">Food Preparing</option>
                        <option value="Ready for Pickup">Ready for Pickup</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="text-end">
                      <div className="btn-group btn-group-sm">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="btn btn-outline-secondary"
                          title="View order details"
                        >
                          <FaEye />
                        </button>
                        {order.status !== 'Cancelled' && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Cancel order ${order.id}?`)) {
                                cancelOrder(order.id);
                              }
                            }}
                            className="btn btn-outline-danger"
                            title="Cancel order"
                          >
                            <FaTimesCircle />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div 
          className="modal fade show d-block" 
          tabIndex="-1" 
          style={{ backgroundColor: 'rgba(17, 18, 21, 0.75)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-charcoal text-white px-4 py-3">
                <div>
                  <h5 className="modal-title serif-font fw-bold m-0">Feast Order Details: {selectedOrder.id}</h5>
                  <small className="text-gold">Placed on {new Date(selectedOrder.createdAt).toLocaleString()}</small>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedOrder(null)}
                />
              </div>

              <div className="modal-body p-4">
                {/* Status Bar */}
                <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <span className="small text-muted d-block">Current Order Stage:</span>
                    <strong className="fs-5 text-dark">{selectedOrder.status}</strong>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="small text-muted">Update:</span>
                    <select
                      className="form-select form-select-sm"
                      value={selectedOrder.status}
                      onChange={(e) => {
                        updateOrderStatus(selectedOrder.id, e.target.value);
                        setSelectedOrder(prev => ({ ...prev, status: e.target.value }));
                      }}
                    >
                      <option value="Order Placed">Order Placed</option>
                      <option value="Order Confirmed">Order Confirmed</option>
                      <option value="Food Preparing">Food Preparing</option>
                      <option value="Ready for Pickup">Ready for Pickup</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="row g-4">
                  {/* Customer info */}
                  <div className="col-md-6">
                    <h6 className="fw-bold serif-font mb-2">Customer & Coordinates</h6>
                    <div className="p-3 bg-light rounded-3 small">
                      <strong className="text-dark d-block mb-1">{selectedOrder.customer?.name}</strong>
                      <div className="text-muted d-flex align-items-center gap-1 mb-1">
                        <FaPhoneAlt size={12} className="text-gold" /> {selectedOrder.customer?.mobile}
                      </div>
                      <div className="text-muted mb-2">{selectedOrder.customer?.email}</div>
                      <div className="text-dark d-flex align-items-start gap-1">
                        <FaMapMarkerAlt size={12} className="text-gold mt-1 flex-shrink-0" />
                        <span>
                          {selectedOrder.customer?.address}, {selectedOrder.customer?.city} - {selectedOrder.customer?.pincode}
                        </span>
                      </div>
                      {selectedOrder.customer?.instructions && (
                        <div className="mt-2 pt-2 border-top text-muted">
                          <strong>Note:</strong> {selectedOrder.customer.instructions}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing info */}
                  <div className="col-md-6">
                    <h6 className="fw-bold serif-font mb-2">Payment & Billing Summary</h6>
                    <div className="p-3 bg-light rounded-3 small">
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Payment Method:</span>
                        <strong className="text-dark">{selectedOrder.paymentMethod}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Payment Status:</span>
                        <span className="badge bg-success-subtle text-success">{selectedOrder.paymentStatus || 'Paid'}</span>
                      </div>
                      <hr className="my-2" />
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Subtotal:</span>
                        <span>₹{selectedOrder.pricing?.subtotal?.toFixed(2) || '0.00'}</span>
                      </div>
                      {selectedOrder.pricing?.discount > 0 && (
                        <div className="d-flex justify-content-between mb-1 text-success">
                          <span>Coupon Discount:</span>
                          <span>-₹{selectedOrder.pricing?.discount?.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Delivery Fee:</span>
                        <span>₹{selectedOrder.pricing?.deliveryFee || 0}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1 text-muted">
                        <span>Taxes & GST:</span>
                        <span>₹{selectedOrder.pricing?.tax?.toFixed(2) || '0.00'}</span>
                      </div>
                      <div className="d-flex justify-content-between pt-2 border-top fw-bold fs-6 text-dark">
                        <span>Final Total:</span>
                        <span>₹{selectedOrder.pricing?.total?.toFixed(2) || '0.00'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="col-12">
                    <h6 className="fw-bold serif-font mb-2">Ordered Dishes ({selectedOrder.items?.length})</h6>
                    <div className="table-responsive border rounded-3">
                      <table className="table table-sm align-middle mb-0">
                        <thead className="table-light small">
                          <tr>
                            <th>Dish</th>
                            <th className="text-center">Diet</th>
                            <th className="text-center">Price</th>
                            <th className="text-center">Quantity</th>
                            <th className="text-end">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedOrder.items?.map((item, idx) => (
                            <tr key={idx}>
                              <td>
                                <strong className="small text-dark">{item.name}</strong>
                              </td>
                              <td className="text-center">
                                <VegBadge isVeg={item.isVeg} />
                              </td>
                              <td className="text-center small">₹{item.price}</td>
                              <td className="text-center small fw-bold">x{item.quantity}</td>
                              <td className="text-end small fw-bold">₹{item.price * item.quantity}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer bg-light px-4 py-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedOrder(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
