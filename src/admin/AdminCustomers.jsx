import React, { useState } from 'react';
import { FaSearch, FaUser } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useAuth } from '../context/AuthContext';
import { ORDER_STATUS_META } from '../utils/formatters';

export default function AdminCustomers() {
  const { orders } = useRestaurant();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customersMap = {};

  if (currentUser) {
    customersMap[currentUser.email.toLowerCase()] = {
      name: currentUser.name,
      email: currentUser.email,
      mobile: currentUser.mobile,
      city: currentUser.city,
      address: currentUser.address,
      orders: []
    };
  }

  orders.forEach((order) => {
    if (order.customer?.email) {
      const key = order.customer.email.toLowerCase();
      if (!customersMap[key]) {
        customersMap[key] = {
          name: order.customer.name,
          email: order.customer.email,
          mobile: order.customer.mobile,
          city: order.customer.city,
          address: order.customer.address,
          orders: []
        };
      }
      customersMap[key].orders.push(order);
    }
  });

  const customerList = Object.values(customersMap);

  const filtered = customerList.filter((c) => {
    const q = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.mobile && c.mobile.includes(q))
    );
  });

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Guest Directory</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Patron Accounts</h2>
        </div>
        <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mono-code mt-2 mt-md-0">
          {customerList.length} Patrons
        </span>
      </div>

      <div className="es-admin-panel p-3 mb-4">
        <div className="input-group" style={{ maxWidth: '420px' }}>
          <span className="input-group-text bg-alabaster border-end-0 border-es">
            <FaSearch className="text-stone" />
          </span>
          <input
            type="text"
            className="form-control bg-alabaster border-start-0 border-es"
            placeholder="Search by patron name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="es-admin-panel p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table align-middle table-hover mb-0">
                <thead className="bg-linen small text-uppercase text-stone">
                  <tr>
                    <th className="ps-4">Patron</th>
                    <th>Contact</th>
                    <th>City</th>
                    <th>Orders</th>
                    <th className="text-end pe-4">History</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((cust, idx) => (
                    <tr
                      key={cust.email}
                      className={selectedCustomer?.email === cust.email ? 'table-warning' : ''}
                    >
                      <td className="ps-4">
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle bg-obsidian text-saffron d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                            style={{ width: '36px', height: '36px', fontSize: '0.8rem' }}
                          >
                            {cust.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong className="text-dark small d-block">{cust.name}</strong>
                            <small className="text-stone mono-code">PAT-{1000 + idx}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <small className="text-dark d-block">{cust.email}</small>
                        <small className="text-stone">{cust.mobile}</small>
                      </td>
                      <td>
                        <span className="small text-stone">{cust.city || 'Chennai'}</span>
                      </td>
                      <td>
                        <span className="badge bg-linen text-dark mono-code">
                          {cust.orders.length} Orders
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCustomer(cust)}
                          className="btn btn-sm btn-outline-dark"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {selectedCustomer ? (
            <div className="es-admin-panel sticky-top" style={{ top: '85px' }}>
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-es">
                <h5 className="editorial-serif fw-bold m-0">Patron Dossier</h5>
                <button
                  type="button"
                  onClick={() => setSelectedCustomer(null)}
                  className="btn btn-sm btn-link text-stone p-0"
                >
                  Close
                </button>
              </div>

              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-obsidian text-saffron d-inline-flex align-items-center justify-content-center fw-bold mb-2"
                  style={{ width: '60px', height: '60px', fontSize: '1.4rem' }}
                >
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>
                <h5 className="fw-bold editorial-serif mb-0">{selectedCustomer.name}</h5>
                <small className="text-stone">{selectedCustomer.email}</small>
              </div>

              <div className="p-3 bg-alabaster rounded-3 border border-es mb-4 small">
                <div className="mb-2">
                  <span className="text-stone d-block">Phone:</span>
                  <strong className="text-dark">{selectedCustomer.mobile}</strong>
                </div>
                <div>
                  <span className="text-stone d-block">Address:</span>
                  <span className="text-dark">
                    {selectedCustomer.address}, {selectedCustomer.city}
                  </span>
                </div>
              </div>

              <h6 className="editorial-serif fw-bold mb-2">
                Order History ({selectedCustomer.orders.length})
              </h6>
              {selectedCustomer.orders.length === 0 ? (
                <p className="small text-stone">No orders recorded yet.</p>
              ) : (
                <div className="d-flex flex-column gap-2" style={{ maxHeight: '240px', overflowY: 'auto' }}>
                  {selectedCustomer.orders.map((o) => {
                    const meta = ORDER_STATUS_META[o.status] || { badge: 'bg-linen text-dark' };
                    return (
                      <div
                        key={o.id}
                        className="p-2 border border-es rounded-2 bg-alabaster small d-flex justify-content-between align-items-center"
                      >
                        <div>
                          <strong className="text-dark mono-code">{o.id}</strong>
                          <small className="text-stone d-block">
                            {new Date(o.createdAt).toLocaleDateString()}
                          </small>
                        </div>
                        <div className="text-end">
                          <span className="fw-bold text-dark d-block mono-code">
                            ₹{o.pricing?.total?.toFixed(0)}
                          </span>
                          <span className={`badge ${meta.badge}`}>{o.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="es-admin-panel text-center py-5 text-stone">
              <FaUser size={34} className="opacity-50 mb-2" />
              <p className="small m-0">Select a patron to inspect their order history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
