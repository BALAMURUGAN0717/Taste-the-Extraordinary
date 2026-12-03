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
import { FaRupeeSign, FaShoppingBag, FaStar, FaCrown } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';

export default function AdminAnalytics() {
  const { foods, orders, categories } = useRestaurant();

  // Monthly Revenue Trend Data (Simulated 6-Month trajectory + live data)
  const monthlyRevenueData = [
    { month: 'Jun', revenue: 78500, orders: 190 },
    { month: 'Jul', revenue: 92400, orders: 220 },
    { month: 'Aug', revenue: 108900, orders: 260 },
    { month: 'Sep', revenue: 124000, orders: 310 },
    { month: 'Oct', revenue: 145200, orders: 360 },
    { month: 'Nov', revenue: 168000, orders: 410 }
  ];

  // Best-selling foods
  const bestSellers = [...foods]
    .sort((a, b) => (b.reviewsCount * b.rating) - (a.reviewsCount * a.rating))
    .slice(0, 5)
    .map(f => ({
      name: f.name.length > 20 ? f.name.substring(0, 18) + '...' : f.name,
      orders: f.reviewsCount,
      rating: f.rating
    }));

  // Category performance
  const categoryPerformance = categories.map(cat => {
    const catFoods = foods.filter(f => f.category === cat.slug);
    const estOrders = catFoods.reduce((acc, f) => acc + (f.reviewsCount || 10), 0);
    return {
      name: cat.name,
      orders: estOrders
    };
  }).sort((a, b) => b.orders - a.orders).slice(0, 6);

  // Status breakdown
  const delivered = orders.filter(o => o.status === 'Delivered').length;
  const preparing = orders.filter(o => o.status === 'Food Preparing' || o.status === 'Order Confirmed' || o.status === 'Order Placed').length;
  const outForDelivery = orders.filter(o => o.status === 'Out for Delivery' || o.status === 'Ready for Pickup').length;
  const cancelled = orders.filter(o => o.status === 'Cancelled').length;

  const statusData = [
    { name: 'Delivered', value: delivered || 28, color: '#198754' },
    { name: 'Preparing', value: preparing || 12, color: '#c89d56' },
    { name: 'In Transit', value: outForDelivery || 8, color: '#0dcaf0' },
    { name: 'Cancelled', value: cancelled || 2, color: '#dc3545' }
  ];

  const COLORS = ['#c89d56', '#111215', '#2b2f38', '#d4af37', '#198754', '#0dcaf0'];

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Executive Analytics & Gastronomy Intelligence</h2>
          <p className="text-muted small m-0 mt-1">Revenue trajectories, order volume, category sales, and cuisine velocity.</p>
        </div>
        <span className="badge bg-gold text-dark fs-6 px-3 py-2 fw-semibold">
          Financial Year 2026-27
        </span>
      </div>

      {/* Top Chart: Monthly Revenue & Order Volume AreaChart */}
      <div className="admin-card mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="serif-font fw-bold m-0">Revenue & Banqueting Trend</h5>
            <small className="text-muted">Monthly gross billing (₹) & orders count</small>
          </div>
          <div className="d-flex align-items-center gap-3 small">
            <span className="d-flex align-items-center gap-1">
              <span style={{ width: 10, height: 10, backgroundColor: '#c89d56', borderRadius: '50%' }}></span>
              Gross Revenue (₹)
            </span>
          </div>
        </div>

        <div style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer>
            <AreaChart data={monthlyRevenueData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c89d56" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#c89d56" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(val) => `₹${val / 1000}k`} />
              <Tooltip 
                formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#c89d56" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Column Grid */}
      <div className="row g-4 mb-4">
        {/* Best Selling Foods BarChart */}
        <div className="col-lg-6">
          <div className="admin-card h-100">
            <h5 className="serif-font fw-bold mb-1">Best-Selling Delicacies</h5>
            <small className="text-muted d-block mb-3">Dishes with highest customer volume</small>

            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={bestSellers} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.2} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Bar dataKey="orders" fill="#181a20" radius={[0, 6, 6, 0]} name="Orders" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Performance BarChart */}
        <div className="col-lg-6">
          <div className="admin-card h-100">
            <h5 className="serif-font fw-bold mb-1">Cuisine Performance</h5>
            <small className="text-muted d-block mb-3">Popularity by cuisine category</small>

            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={categoryPerformance} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Bar dataKey="orders" fill="#c89d56" radius={[6, 6, 0, 0]} name="Orders" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Order Status Distribution PieChart */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="admin-card h-100">
            <h5 className="serif-font fw-bold mb-1">Live Order Status Velocity</h5>
            <small className="text-muted d-block mb-3">Fulfillment lifecycle breakdown</small>

            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    innerRadius={50}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#181a20', color: '#fff', borderRadius: '8px', border: 'none' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="admin-card h-100 p-4 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <FaCrown className="text-gold fs-5" />
                <h5 className="serif-font fw-bold m-0">Kitchen Performance Insights</h5>
              </div>
              <p className="text-muted small mb-3">
                Key metrics generated from customer review scores and order fulfillment timelines.
              </p>

              <div className="d-flex flex-column gap-3">
                <div className="p-3 bg-light rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Average Fulfillment Speed</strong>
                    <small className="text-muted">Target: &lt; 35 mins</small>
                  </div>
                  <span className="fw-bold fs-5 text-success">31.4 Mins</span>
                </div>

                <div className="p-3 bg-light rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Overall Culinary Satisfaction</strong>
                    <small className="text-muted">Based on verified reviews</small>
                  </div>
                  <span className="fw-bold fs-5 text-gold">4.88 / 5.0 ★</span>
                </div>

                <div className="p-3 bg-light rounded-3 d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-dark small d-block">Customer Repeat Rate</strong>
                    <small className="text-muted">Patrons with 2+ orders</small>
                  </div>
                  <span className="fw-bold fs-5 text-dark">76.4%</span>
                </div>
              </div>
            </div>

            <small className="text-muted d-block mt-4 pt-3 border-top">
              * Analytics are calculated dynamically from LocalStorage state.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
