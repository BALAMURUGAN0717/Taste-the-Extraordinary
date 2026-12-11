import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaClipboardList,
  FaRupeeSign,
  FaUsers,
  FaUtensils,
  FaClock,
  FaCheckCircle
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
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ORDER_STATUS_META } from '../utils/formatters';

export default function AdminDashboard() {
  const { foods, orders, categories, updateOrderStatus, getCategoryItemCount } = useRestaurant();
  const { usersCount } = useAuth();
  const { showToast } = useToast();

  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.pricing?.total || 0), 0);

  const uniqueEmails = new Set(orders.map((o) => o.customer?.email).filter(Boolean));
  const totalCustomers = Math.max(uniqueEmails.size, usersCount);
  const totalFoods = foods.length;
  const pendingOrders = orders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
  ).length;
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered').length;
  const cancelledOrders = orders.filter((o) => o.status === 'Cancelled').length;

  const categoryCounts = categories
    .filter((c) => c.slug !== 'veg-food' && c.slug !== 'non-veg-food')
    .map((cat) => ({
      name: cat.name,
      count: getCategoryItemCount(cat.slug)
    }))
    .filter((c) => c.count > 0)
    .slice(0, 7);

  const statusData = [
    { name: 'Delivered', value: deliveredOrders, color: '#1f5e4b' },
    { name: 'Active', value: pendingOrders, color: '#c84b31' },
    { name: 'Cancelled', value: cancelledOrders, color: '#9a9087' }
  ].filter((s) => s.value > 0);

  const handleStatusChange = (orderId, nextStatus) => {
    updateOrderStatus(orderId, nextStatus);
    showToast({
      title: 'Status Updated',
      message: `${orderId} → ${nextStatus}`,
      type: 'success'
    });
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Ember &amp; Saffron Studio</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Executive Kitchen Overview</h2>
        </div>
        <div className="mt-3 mt-md-0 d-flex gap-2">
          <Link to="/admin/foods" className="btn btn-sm btn-ember">
            + Add New Dish
          </Link>
          <Link to="/admin/orders" className="btn btn-sm btn-outline-dark">
            Manage All Orders
          </Link>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">Orders</span>
              <FaClipboardList className="text-terracotta" />
            </div>
            <h3 className="editorial-serif fw-bold text-dark m-0 mono-code">{totalOrders}</h3>
            <small className="text-stone">Total recorded</small>
          </div>
        </div>

        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">Revenue</span>
              <FaRupeeSign className="text-brass" />
            </div>
            <h3 className="editorial-serif fw-bold text-dark m-0 mono-code">
              ₹{totalRevenue.toFixed(0)}
            </h3>
            <small className="text-stone">Demo gross</small>
          </div>
        </div>

        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">Patrons</span>
              <FaUsers className="text-dark" />
            </div>
            <h3 className="editorial-serif fw-bold text-dark m-0 mono-code">{totalCustomers}</h3>
            <small className="text-stone">Unique guests</small>
          </div>
        </div>

        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">Dishes</span>
              <FaUtensils className="text-brass" />
            </div>
            <h3 className="editorial-serif fw-bold text-dark m-0 mono-code">{totalFoods}</h3>
            <small className="text-stone">Active menu</small>
          </div>
        </div>

        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">In Kitchen</span>
              <FaClock className="text-terracotta" />
            </div>
            <h3 className="editorial-serif fw-bold text-terracotta m-0 mono-code">
              {pendingOrders}
            </h3>
            <small className="text-stone">Active prep</small>
          </div>
        </div>

        <div className="col-sm-6 col-xl-2">
          <div className="es-admin-panel h-100 p-3">
            <div className="d-flex align-items-center justify-content-between text-stone mb-2">
              <span className="small fw-semibold text-uppercase">Delivered</span>
              <FaCheckCircle className="text-sage" />
            </div>
            <h3 className="editorial-serif fw-bold text-sage m-0 mono-code">{deliveredOrders}</h3>
            <small className="text-stone">Completed</small>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row g-4 mb-4">
        <div className="col-lg-7">
          <div className="es-admin-panel h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="editorial-serif fw-bold m-0">Menu Breadth by Cuisine</h5>
              <small className="text-stone">Active Dishes</small>
            </div>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={categoryCounts} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#171412',
                      color: '#fff',
                      borderRadius: '8px',
                      border: 'none'
                    }}
                  />
                  <Bar dataKey="count" fill="#c84b31" radius={[6, 6, 0, 0]} name="Dishes" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="es-admin-panel h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="editorial-serif fw-bold m-0">Live Fulfillment Mix</h5>
              <small className="text-stone">Orders</small>
            </div>
            <div style={{ width: '100%', height: 230 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#171412',
                      color: '#fff',
                      borderRadius: '8px',
                      border: 'none'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="d-flex justify-content-center gap-4 small mt-1">
              {statusData.map((item, idx) => (
                <div key={idx} className="d-flex align-items-center gap-1">
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: item.color
                    }}
                  />
                  <span className="text-stone">
                    {item.name} ({item.value})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="es-admin-panel">
        <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-es">
          <h5 className="editorial-serif fw-bold m-0">Recent Kitchen Orders</h5>
          <Link to="/admin/orders" className="text-terracotta fw-semibold small text-decoration-none">
            Open Dispatch Board →
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="bg-linen small text-uppercase text-stone">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => {
                const meta = ORDER_STATUS_META[order.status] || { badge: 'bg-linen text-dark' };
                return (
                  <tr key={order.id}>
                    <td>
                      <strong className="mono-code text-dark">{order.id}</strong>
                      <small className="text-stone d-block" style={{ fontSize: '0.72rem' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </small>
                    </td>
                    <td>
                      <div className="small fw-bold text-dark">{order.customer?.name}</div>
                      <small className="text-stone">{order.customer?.mobile}</small>
                    </td>
                    <td>
                      <small className="text-dark">
                        {order.items?.map((i) => `${i.name} (×${i.quantity})`).join(', ')}
                      </small>
                    </td>
                    <td className="fw-bold text-dark mono-code">
                      ₹{order.pricing?.total?.toFixed(2) || '0.00'}
                    </td>
                    <td>
                      <span className={`badge ${meta.badge}`}>{order.status}</span>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ fontSize: '0.78rem', minWidth: '140px' }}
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
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
