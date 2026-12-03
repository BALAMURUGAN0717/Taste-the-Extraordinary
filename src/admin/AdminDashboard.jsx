import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaClipboardList, 
  FaRupeeSign, 
  FaUsers, 
  FaUtensils, 
  FaClock, 
  FaCheckCircle, 
  FaArrowRight, 
  FaChartLine 
} from 'react-icons/fa';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  CartesianGrid 
} from 'recharts';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';

export default function AdminDashboard() {
  const { foods, orders, categories, reviews, updateOrderStatus } = useRestaurant();

  // Overview metrics
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.pricing?.total || 0), 0);
  const totalCustomers = 48 + orders.length; // Demo customer base count
  const totalFoods = foods.length;
  const pendingOrders = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

  // Chart data: Orders by Category
  const categoryCounts = categories.map(cat => ({
    name: cat.name,
    count: foods.filter(f => f.category === cat.slug).length
  })).filter(c => c.count > 0).slice(0, 6);

  // Status breakdown
  const statusData = [
    { name: 'Delivered', value: deliveredOrders, color: '#198754' },
    { name: 'In Progress', value: pendingOrders, color: '#ffc107' },
    { name: 'Cancelled', value: orders.filter(o => o.status === 'Cancelled').length, color: '#dc3545' }
  ].filter(s => s.value > 0);

  // Fallback if status data is empty
  const safeStatusData = statusData.length > 0 ? statusData : [
    { name: 'Delivered', value: 1, color: '#198754' },
    { name: 'Preparing', value: 1, color: '#ffc107' }
  ];

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Executive Operations Overview</h2>
          <p className="text-muted small m-0 mt-1">Live metrics from the Virundhu House kitchen and delivery network.</p>
        </div>
        <div className="mt-3 mt-md-0 d-flex gap-2">
          <Link to="/admin/foods" className="btn btn-sm btn-royal">
            + Add New Dish
          </Link>
          <Link to="/admin/orders" className="btn btn-sm btn-outline-dark">
            View All Orders
          </Link>
        </div>
      </div>

      {/* 6 Key Stats Cards */}
      <div className="row g-3 mb-4">
        {/* Total Orders */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">Total Orders</span>
              <FaClipboardList className="text-primary" />
            </div>
            <h3 className="serif-font fw-bold text-dark m-0">{totalOrders}</h3>
            <small className="text-success small">Live in system</small>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">Revenue</span>
              <FaRupeeSign className="text-gold" />
            </div>
            <h3 className="serif-font fw-bold text-dark m-0">₹{totalRevenue.toFixed(0)}</h3>
            <small className="text-muted small">Frontend demo</small>
          </div>
        </div>

        {/* Total Customers */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">Customers</span>
              <FaUsers className="text-info" />
            </div>
            <h3 className="serif-font fw-bold text-dark m-0">{totalCustomers}</h3>
            <small className="text-success small">Registered patrons</small>
          </div>
        </div>

        {/* Food Products */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">Food Dishes</span>
              <FaUtensils className="text-warning" />
            </div>
            <h3 className="serif-font fw-bold text-dark m-0">{totalFoods}</h3>
            <small className="text-muted small">Active on menu</small>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">In Kitchen</span>
              <FaClock className="text-warning" />
            </div>
            <h3 className="serif-font fw-bold text-warning m-0">{pendingOrders}</h3>
            <small className="text-warning small">Active preparation</small>
          </div>
        </div>

        {/* Delivered Orders */}
        <div className="col-sm-6 col-xl-2">
          <div className="admin-card h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-muted mb-2">
              <span className="small fw-semibold text-uppercase">Delivered</span>
              <FaCheckCircle className="text-success" />
            </div>
            <h3 className="serif-font fw-bold text-success m-0">{deliveredOrders}</h3>
            <small className="text-success small">Successfully fulfilled</small>
          </div>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="row g-4 mb-4">
        {/* Category Food Distribution BarChart */}
        <div className="col-lg-7">
          <div className="admin-card h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="serif-font fw-bold m-0">Food Offerings by Cuisine</h5>
              <small className="text-muted">Top Cuisines</small>
            </div>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={categoryCounts} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Bar dataKey="count" fill="#c89d56" radius={[6, 6, 0, 0]} name="Dishes" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Order Status Distribution PieChart */}
        <div className="col-lg-5">
          <div className="admin-card h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="serif-font fw-bold m-0">Order Status Breakdown</h5>
              <small className="text-muted">Live distribution</small>
            </div>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={safeStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {safeStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="d-flex justify-content-center gap-4 small mt-1">
              {safeStatusData.map((item, idx) => (
                <div key={idx} className="d-flex align-items-center gap-1">
                  <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: item.color }} />
                  <span className="text-muted">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table with Instant Status Update */}
      <div className="admin-card">
        <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
          <h5 className="serif-font fw-bold m-0">Recent Kitchen Orders</h5>
          <Link to="/admin/orders" className="text-gold fw-semibold small text-decoration-none">
            Manage All Orders →
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="table-light small text-uppercase text-muted">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items Ordered</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.id}>
                  <td>
                    <strong className="brand-font text-dark">{order.id}</strong>
                    <small className="text-muted d-block" style={{ fontSize: '0.72rem' }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </small>
                  </td>
                  <td>
                    <div className="small fw-bold text-dark">{order.customer?.name}</div>
                    <small className="text-muted">{order.customer?.mobile}</small>
                  </td>
                  <td>
                    <small className="text-dark">
                      {order.items?.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                    </small>
                  </td>
                  <td className="fw-bold text-dark">
                    ₹{order.pricing?.total?.toFixed(2) || '0.00'}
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
                      style={{ fontSize: '0.78rem', minWidth: '130px' }}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
