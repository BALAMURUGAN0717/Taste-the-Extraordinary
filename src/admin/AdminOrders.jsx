import React, { useState } from 'react';
import {
  FaSearch,
  FaFilter,
  FaEye,
  FaTimesCircle,
  FaPhoneAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import { ORDER_STATUS_META } from '../utils/formatters';
import VegBadge from '../components/VegBadge';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminOrders() {
  const { orders, updateOrderStatus, cancelOrder } = useRestaurant();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      searchTerm.trim() === '' ||
      order.id.toLowerCase().includes(query) ||
      (order.customer && order.customer.name.toLowerCase().includes(query)) ||
      (order.customer && order.customer.mobile.includes(query));
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (id, status) => {
    updateOrderStatus(id, status);
    showToast({ title: 'Order Updated', message: `${id} → ${status}`, type: 'success' });
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Kitchen Dispatch</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Orders Management</h2>
        </div>
        <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mono-code mt-2 mt-md-0">
          {orders.length} Orders
        </span>
      </div>

      {/* Filters */}
      <div className="es-admin-panel p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-alabaster border-end-0 border-es">
                <FaSearch className="text-stone" />
              </span>
              <input
                type="text"
                className="form-control bg-alabaster border-start-0 border-es"
                placeholder="Search by Order ID (ES-...), guest name, or mobile..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-6 d-flex align-items-center gap-2">
            <FaFilter className="text-stone d-none d-sm-block" />
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Stages</option>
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

      {/* Table */}
      <div className="es-admin-panel p-0 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-5 text-stone">
            <h5>No orders match your criteria.</h5>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
              className="btn btn-sm btn-ember mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle table-hover mb-0">
              <thead className="bg-linen small text-uppercase text-stone">
                <tr>
                  <th className="ps-4">Order ID</th>
                  <th>Guest</th>
                  <th>Dishes</th>
                  <th>Total &amp; Payment</th>
                  <th>Status</th>
                  <th>Stage Selector</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const meta = ORDER_STATUS_META[order.status] || { badge: 'bg-linen text-dark' };
                  return (
                    <tr key={order.id}>
                      <td className="ps-4">
                        <strong className="mono-code text-dark">{order.id}</strong>
                        <small className="text-stone d-block">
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
                        <small className="text-stone d-block">{order.customer?.mobile}</small>
                      </td>
                      <td>
                        <div className="small">
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="text-truncate" style={{ maxWidth: '190px' }}>
                              • {item.name} × {item.quantity}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td>
                        <strong className="text-dark mono-code">
                          ₹{order.pricing?.total?.toFixed(2) || '0.00'}
                        </strong>
                        <small className="text-stone d-block">{order.paymentMethod}</small>
                      </td>
                      <td>
                        <span className={`badge ${meta.badge}`}>{order.status}</span>
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          style={{ fontSize: '0.8rem', minWidth: '145px' }}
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
                      <td className="text-end pe-4">
                        <div className="btn-group btn-group-sm">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="btn btn-outline-secondary"
                            aria-label="View order"
                          >
                            <FaEye />
                          </button>
                          {order.status !== 'Cancelled' && (
                            <button
                              type="button"
                              onClick={() => setCancelTarget(order)}
                              className="btn btn-outline-danger"
                              aria-label="Cancel order"
                            >
                              <FaTimesCircle />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          onClick={() => setSelectedOrder(null)}
          style={{ backgroundColor: 'rgba(23, 20, 18, 0.72)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-obsidian text-white px-4 py-3">
                <div>
                  <h5 className="modal-title editorial-serif fw-bold m-0 mono-code">
                    Order {selectedOrder.id}
                  </h5>
                  <small className="text-saffron">
                    Placed {new Date(selectedOrder.createdAt).toLocaleString()}
                  </small>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedOrder(null)}
                />
              </div>

              <div className="modal-body p-4">
                <div className="p-3 bg-alabaster rounded-3 border border-es d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <span className="small text-stone d-block">Current Stage:</span>
                    <strong className="fs-5 text-dark">{selectedOrder.status}</strong>
                  </div>
                  <select
                    className="form-select form-select-sm"
                    style={{ width: '180px' }}
                    value={selectedOrder.status}
                    onChange={(e) => {
                      handleStatusChange(selectedOrder.id, e.target.value);
                      setSelectedOrder((prev) => ({ ...prev, status: e.target.value }));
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

                <div className="row g-4">
                  <div className="col-md-6">
                    <h6 className="editorial-serif fw-bold mb-2">Customer Coordinates</h6>
                    <div className="p-3 bg-alabaster rounded-3 border border-es small">
                      <strong className="text-dark d-block mb-1">{selectedOrder.customer?.name}</strong>
                      <div className="text-stone d-flex align-items-center gap-1 mb-1">
                        <FaPhoneAlt size={11} className="text-terracotta" /> {selectedOrder.customer?.mobile}
                      </div>
                      <div className="text-stone mb-2">{selectedOrder.customer?.email}</div>
                      <div className="text-dark d-flex align-items-start gap-1">
                        <FaMapMarkerAlt size={12} className="text-terracotta mt-1 flex-shrink-0" />
                        <span>
                          {selectedOrder.customer?.address}, {selectedOrder.customer?.city} –{' '}
                          {selectedOrder.customer?.pincode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h6 className="editorial-serif fw-bold mb-2">Billing Summary</h6>
                    <div className="p-3 bg-alabaster rounded-3 border border-es small">
                      <div className="d-flex justify-content-between mb-1 text-stone">
                        <span>Method:</span>
                        <strong className="text-dark">{selectedOrder.paymentMethod}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-1 text-stone">
                        <span>Subtotal:</span>
                        <span className="mono-code">₹{selectedOrder.pricing?.subtotal?.toFixed(2)}</span>
                      </div>
                      {selectedOrder.pricing?.discount > 0 && (
                        <div className="d-flex justify-content-between mb-1 text-sage">
                          <span>Discount:</span>
                          <span className="mono-code">-₹{selectedOrder.pricing?.discount?.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between mb-1 text-stone">
                        <span>Delivery &amp; Tax:</span>
                        <span className="mono-code">
                          ₹
                          {(
                            (selectedOrder.pricing?.deliveryFee || 0) +
                            (selectedOrder.pricing?.tax || 0)
                          ).toFixed(2)}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between pt-2 border-top border-es fw-bold fs-6 text-dark">
                        <span>Total:</span>
                        <span className="mono-code">₹{selectedOrder.pricing?.total?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <h6 className="editorial-serif fw-bold mb-2">Ordered Plates</h6>
                    <div className="table-responsive border border-es rounded-3">
                      <table className="table table-sm align-middle mb-0">
                        <thead className="bg-linen small">
                          <tr>
                            <th>Dish</th>
                            <th className="text-center">Diet</th>
                            <th className="text-center">Price</th>
                            <th className="text-center">Qty</th>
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
                              <td className="text-center small mono-code">₹{item.price}</td>
                              <td className="text-center small fw-bold mono-code">×{item.quantity}</td>
                              <td className="text-end small fw-bold mono-code">
                                ₹{item.price * item.quantity}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer bg-alabaster px-4 py-3">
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

      <ConfirmModal
        isOpen={Boolean(cancelTarget)}
        title="Cancel Customer Order?"
        message={`Cancel order ${cancelTarget?.id}? This action marks the order as Cancelled.`}
        confirmLabel="Cancel Order"
        onConfirm={() => {
          cancelOrder(cancelTarget.id);
          showToast({ title: 'Order Cancelled', message: cancelTarget.id, type: 'info' });
          setCancelTarget(null);
        }}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
}
