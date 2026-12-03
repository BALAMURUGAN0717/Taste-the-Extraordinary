import React, { useState } from 'react';
import { FaSearch, FaUser, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaShoppingBag } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useAuth } from '../context/AuthContext';

export default function AdminCustomers() {
  const { orders } = useRestaurant();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Group orders by customer email or name
  const customersMap = {};

  // Add current demo user
  if (currentUser) {
    customersMap[currentUser.email] = {
      name: currentUser.name,
      email: currentUser.email,
      mobile: currentUser.mobile,
      city: currentUser.city,
      address: currentUser.address,
      orders: []
    };
  }

  // Populate from orders
  orders.forEach(order => {
    if (order.customer?.email) {
      const email = order.customer.email;
      if (!customersMap[email]) {
        customersMap[email] = {
          name: order.customer.name,
          email: order.customer.email,
          mobile: order.customer.mobile,
          city: order.customer.city,
          address: order.customer.address,
          orders: []
        };
      }
      customersMap[email].orders.push(order);
    }
  });

  const customerList = Object.values(customersMap);

  const filtered = customerList.filter(c => {
    const q = searchTerm.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.mobile && c.mobile.includes(q));
  });

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Patron Directory</h2>
          <p className="text-muted small m-0 mt-1">Review registered banquet patrons and dining frequency.</p>
        </div>
        <span className="badge bg-gold text-dark fs-6 px-3 py-2 fw-semibold">
          {customerList.length} Active Patrons
        </span>
      </div>

      <div className="admin-card p-3 mb-4">
        <div className="input-group" style={{ maxWidth: '400px' }}>
          <span className="input-group-text bg-light border-end-0">
            <FaSearch className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0"
            placeholder="Search by patron name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="admin-card p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table align-middle table-hover mb-0">
                <thead className="table-light small text-uppercase text-muted">
                  <tr>
                    <th>Customer Name</th>
                    <th>Contact Details</th>
                    <th>Location</th>
                    <th>Orders</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((cust, idx) => (
                    <tr key={idx} className={selectedCustomer?.email === cust.email ? 'table-warning' : ''}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="rounded-circle bg-dark text-gold d-flex align-items-center justify-content-center fw-bold" style={{ width: '36px', height: '36px', fontSize: '0.8rem' }}>
                            {cust.name.charAt(0)}
                          </div>
                          <div>
                            <strong className="text-dark small d-block">{cust.name}</strong>
                            <small className="text-muted">ID: PAT-{1000 + idx}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <small className="text-dark d-block">{cust.email}</small>
                        <small className="text-muted">{cust.mobile}</small>
                      </td>
                      <td>
                        <span className="small text-muted">{cust.city || 'Chennai'}</span>
                      </td>
                      <td>
                        <span className="badge bg-light text-dark border">
                          {cust.orders.length} Feasts
                        </span>
                      </td>
                      <td className="text-end">
                        <button
                          onClick={() => setSelectedCustomer(cust)}
                          className="btn btn-sm btn-outline-dark"
                        >
                          View History
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Selected Customer Drawer / Details */}
        <div className="col-lg-4">
          {selectedCustomer ? (
            <div className="admin-card sticky-top" style={{ top: '80px' }}>
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                <h5 className="serif-font fw-bold m-0">Customer Dossier</h5>
                <button onClick={() => setSelectedCustomer(null)} className="btn btn-sm btn-link text-muted p-0">
                  Close
                </button>
              </div>

              <div className="text-center mb-4">
                <div className="rounded-circle bg-dark text-gold d-inline-flex align-items-center justify-content-center fw-bold mb-2" style={{ width: '64px', height: '64px', fontSize: '1.5rem' }}>
                  {selectedCustomer.name.charAt(0)}
                </div>
                <h5 className="fw-bold serif-font mb-0">{selectedCustomer.name}</h5>
                <small className="text-muted">{selectedCustomer.email}</small>
              </div>

              <div className="p-3 bg-light rounded-3 mb-4 small">
                <div className="mb-2">
                  <span className="text-muted d-block">Phone:</span>
                  <strong className="text-dark">{selectedCustomer.mobile}</strong>
                </div>
                <div>
                  <span className="text-muted d-block">Delivery Destination:</span>
                  <span className="text-dark">{selectedCustomer.address}, {selectedCustomer.city}</span>
                </div>
              </div>

              <h6 className="serif-font fw-bold mb-2">Order History ({selectedCustomer.orders.length})</h6>
              {selectedCustomer.orders.length === 0 ? (
                <p className="small text-muted">No orders found for this customer.</p>
              ) : (
                <div className="d-flex flex-column gap-2" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  {selectedCustomer.orders.map(o => (
                    <div key={o.id} className="p-2 border rounded-2 bg-light small d-flex justify-content-between align-items-center">
                      <div>
                        <strong className="text-dark brand-font">{o.id}</strong>
                        <small className="text-muted d-block">{new Date(o.createdAt).toLocaleDateString()}</small>
                      </div>
                      <div className="text-end">
                        <span className="fw-bold text-dark d-block">₹{o.pricing?.total?.toFixed(0)}</span>
                        <span className="badge bg-success small">{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="admin-card text-center py-5 text-muted">
              <FaUser size={36} className="text-secondary opacity-50 mb-2" />
              <h6>Select a customer to view order dossier and delivery history.</h6>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
