import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend
} from 'recharts';
import { FaFire } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';

export default function AdminAnalytics() {
  const { foods, orders, categories, reviews } = useRestaurant();

  // Compute monthly revenue & order counts dynamically from actual LocalStorage orders
  const monthBuckets = {};
  orders.forEach((order) => {
    if (order.status === 'Cancelled') return;
    const d = new Date(order.createdAt);
    const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    const sortKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!monthBuckets[sortKey]) {
      monthBuckets[sortKey] = { month: label, revenue: 0, orders: 0, sortKey };
    }
    monthBuckets[sortKey].revenue += Number(order.pricing?.total || 0);
    monthBuckets[sortKey].orders += 1;
  });

  const monthlyRevenueData = Object.values(monthBuckets)
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .map((m) => ({ ...m, revenue: Number(m.revenue.toFixed(0)) }));

  // Compute actual ordered quantities per dish across all non-cancelled orders
  const dishOrderQty = {};
  orders.forEach((o) => {
    if (o.status === 'Cancelled') return;
    o.items?.forEach((item) => {
      dishOrderQty[item.id] = (dishOrderQty[item.id] || 0) + (item.quantity || 1);
    });
  });

  const bestSellers = [...foods]
    .map((f) => ({
      name: f.name.length > 20 ? `${f.name.substring(0, 18)}…` : f.name,
      score: (dishOrderQty[f.id] || 0) * 10 + (f.reviewsCount || 0) * f.rating,
      orderedUnits: dishOrderQty[f.id] || 0,
      rating: f.rating
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const categoryPerformance = categories
    .filter((c) => c.slug !== 'veg-food' && c.slug !== 'non-veg-food')
    .map((cat) => {
      const catFoods = foods.filter((f) => f.category === cat.slug);
      const count = catFoods.length;
      const units = catFoods.reduce((sum, f) => sum + (dishOrderQty[f.id] || 0), 0);
      return {
        name: cat.name,
        dishes: count,
        orderedUnits: units
      };
    })
    .sort((a, b) => b.orderedUnits + b.dishes - (a.orderedUnits + a.dishes))
    .slice(0, 6);

  const delivered = orders.filter((o) => o.status === 'Delivered').length;
  const preparing = orders.filter((o) =>
    ['Order Placed', 'Order Confirmed', 'Food Preparing'].includes(o.status)
  ).length;
  const inTransit = orders.filter((o) =>
    ['Ready for Pickup', 'Out for Delivery'].includes(o.status)
  ).length;
  const cancelled = orders.filter((o) => o.status === 'Cancelled').length;

  const statusData = [
    { name: 'Delivered', value: delivered, color: '#1f5e4b' },
    { name: 'In Kitchen', value: preparing, color: '#c84b31' },
    { name: 'In Transit', value: inTransit, color: '#b88642' },
    { name: 'Cancelled', value: cancelled, color: '#9a9087' }
  ].filter((d) => d.value > 0);

  // Live aggregated metrics
  const avgOrderValue =
    orders.length > 0
      ? orders.reduce((s, o) => s + (o.pricing?.total || 0), 0) / orders.length
      : 0;
  const avgDishRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length).toFixed(2)
      : '5.00';

  const uniqueEmails = {};
  orders.forEach((o) => {
    const email = o.customer?.email;
    if (email) uniqueEmails[email] = (uniqueEmails[email] || 0) + 1;
  });
  const totalUniqueCustomers = Object.keys(uniqueEmails).length;
  const repeatCustomers = Object.values(uniqueEmails).filter((c) => c > 1).length;
  const repeatRate =
    totalUniqueCustomers > 0 ? ((repeatCustomers / totalUniqueCustomers) * 100).toFixed(0) : 0;

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Live Telemetry</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Analytics &amp; Revenue Intelligence</h2>
        </div>
        <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mt-2 mt-md-0">
          Computed from Live LocalStorage
        </span>
      </div>

      {/* Revenue Chart */}
      <div className="es-admin-panel mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="editorial-serif fw-bold m-0">Monthly Gross Billing (₹)</h5>
            <small className="text-stone">Aggregated directly from active and fulfilled orders</small>
          </div>
        </div>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={monthlyRevenueData} margin={{ top: 10, right: 20, left: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="esRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c84b31" stopOpacity={0.75} />
                  <stop offset="95%" stopColor="#c84b31" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(val) => `₹${val}`} />
              <Tooltip
                formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Revenue']}
                contentStyle={{ backgroundColor: '#171412', color: '#fff', borderRadius: '8px', border: 'none' }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#c84b31"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#esRevGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="es-admin-panel h-100">
            <h5 className="editorial-serif fw-bold mb-1">Top-Performing Dishes</h5>
            <small className="text-stone d-block mb-3">Ranked by ordered volume &amp; rating score</small>

            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer>
                <BarChart data={bestSellers} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.2} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={120} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#171412', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Bar dataKey="orderedUnits" fill="#171412" radius={[0, 6, 6, 0]} name="Ordered Units" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="es-admin-panel h-100">
            <h5 className="editorial-serif fw-bold mb-1">Cuisine Breadth &amp; Demand</h5>
            <small className="text-stone d-block mb-3">Dishes available vs units ordered</small>

            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer>
                <BarChart data={categoryPerformance} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#171412', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Bar dataKey="dishes" fill="#b88642" radius={[6, 6, 0, 0]} name="Active Dishes" />
                  <Bar dataKey="orderedUnits" fill="#c84b31" radius={[6, 6, 0, 0]} name="Ordered Units" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="es-admin-panel h-100">
            <h5 className="editorial-serif fw-bold mb-1">Order Status Distribution</h5>
            <small className="text-stone d-block mb-3">Live dispatch stage breakdown</small>

            <div style={{ width: '100%', height: 250 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={82}
                    innerRadius={48}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#171412', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="es-admin-panel h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <FaFire className="text-terracotta fs-5" />
                <h5 className="editorial-serif fw-bold m-0">Computed Kitchen Metrics</h5>
              </div>
              <p className="text-stone small mb-3">
                Calculated dynamically from your current orders, reviews, and patron accounts.
              </p>

              <div className="d-flex flex-column gap-3">
                <div className="p-3 bg-alabaster border border-es rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Average Order Value</strong>
                    <small className="text-stone">Across {orders.length} orders</small>
                  </div>
                  <span className="fw-bold fs-5 text-dark mono-code">₹{avgOrderValue.toFixed(0)}</span>
                </div>

                <div className="p-3 bg-alabaster border border-es rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Verified Rating Average</strong>
                    <small className="text-stone">Across {reviews.length} guest reviews</small>
                  </div>
                  <span className="fw-bold fs-5 text-brass mono-code">{avgDishRating} / 5.0 ★</span>
                </div>

                <div className="p-3 bg-alabaster border border-es rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Repeat Guest Ratio</strong>
                    <small className="text-stone">Patrons with 2+ orders</small>
                  </div>
                  <span className="fw-bold fs-5 text-sage mono-code">{repeatRate}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
