import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  FaCrown, 
  FaTachometerAlt, 
  FaUtensils, 
  FaLayerGroup, 
  FaClipboardList, 
  FaUsers, 
  FaTag, 
  FaStar, 
  FaChartBar, 
  FaArrowLeft, 
  FaSignOutAlt, 
  FaBars, 
  FaTimes,
  FaStore
} from 'react-icons/fa';

export default function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Admin Top Header */}
      <header className="bg-charcoal text-white py-2 px-3 border-bottom border-secondary border-opacity-25 sticky-top z-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-secondary text-white d-lg-none p-1 px-2 border-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>

            <Link to="/admin" className="text-decoration-none d-flex align-items-center gap-2">
              <div 
                className="d-flex align-items-center justify-content-center rounded-circle border border-warning"
                style={{ width: '36px', height: '36px', background: '#1c1e24' }}
              >
                <FaCrown className="text-gold fs-6" />
              </div>
              <div className="d-flex flex-column">
                <span className="brand-font fw-bold fs-5 text-white lh-1">ROYAL FEAST</span>
                <span className="text-gold text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.12em' }}>
                  ADMINISTRATION CONSOLE
                </span>
              </div>
            </Link>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="btn btn-sm btn-royal d-flex align-items-center gap-2">
              <FaStore /> <span className="d-none d-md-inline">Customer Storefront</span>
            </Link>
            <div className="d-none d-sm-flex align-items-center gap-2 ps-3 border-start border-secondary">
              <div className="rounded-circle bg-warning text-dark fw-bold d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                AD
              </div>
              <div className="small">
                <strong className="text-white d-block lh-1">Executive Chef</strong>
                <small className="text-white-50">Master Admin</small>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body with Sidebar + Content */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar Navigation */}
        <aside className={`admin-sidebar ${sidebarOpen ? 'd-block' : 'd-none d-lg-block'}`}>
          <div className="py-3 px-3 border-bottom border-secondary border-opacity-25 small text-uppercase fw-bold text-white-50">
            Navigation Menu
          </div>
          <nav className="d-flex flex-column py-2">
            <NavLink to="/admin" end className="admin-sidebar-link" onClick={closeSidebar}>
              <FaTachometerAlt /> Dashboard Overview
            </NavLink>
            <NavLink to="/admin/foods" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaUtensils /> Food Management
            </NavLink>
            <NavLink to="/admin/categories" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaLayerGroup /> Category Management
            </NavLink>
            <NavLink to="/admin/orders" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaClipboardList /> Orders Management
            </NavLink>
            <NavLink to="/admin/customers" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaUsers /> Customer Directory
            </NavLink>
            <NavLink to="/admin/coupons" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaTag /> Coupon Management
            </NavLink>
            <NavLink to="/admin/reviews" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaStar /> Reviews & Ratings
            </NavLink>
            <NavLink to="/admin/analytics" className="admin-sidebar-link" onClick={closeSidebar}>
              <FaChartBar /> Analytics & Reports
            </NavLink>

            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 px-3">
              <Link to="/" className="btn btn-sm btn-outline-secondary w-100 text-white-50 mb-2">
                <FaArrowLeft className="me-1" /> Exit to Store
              </Link>
            </div>
          </nav>
        </aside>

        {/* Content Outlet */}
        <main className="flex-grow-1 p-3 p-md-4 p-xl-5 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
