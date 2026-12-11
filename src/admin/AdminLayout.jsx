import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUtensils,
  FaLayerGroup,
  FaClipboardList,
  FaUsers,
  FaTag,
  FaStar,
  FaChartBar,
  FaArrowLeft,
  FaBars,
  FaTimes,
  FaStore,
  FaCalendarAlt
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import BrandLogo from '../components/BrandLogo';

export default function AdminLayout() {
  const { orders, reservations } = useRestaurant();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingOrdersCount = orders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
  ).length;
  const openReservationsCount = reservations.filter(
    (r) => r.status === 'Confirmed' || r.status === 'Open'
  ).length;

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="d-flex flex-column es-admin-shell">
      {/* Admin Top Header */}
      <header className="bg-obsidian text-white py-2 px-3 border-bottom border-secondary border-opacity-25 sticky-top z-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-outline-secondary text-white d-lg-none p-1 px-2 border-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle admin navigation"
            >
              {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>

            <Link to="/admin" className="text-decoration-none">
              <BrandLogo variant="dark" subtitle="ADMIN STUDIO" />
            </Link>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="btn btn-sm btn-ember d-flex align-items-center gap-2">
              <FaStore size={12} /> <span className="d-none d-md-inline">Storefront</span>
            </Link>
            <div className="d-none d-sm-flex align-items-center gap-2 ps-3 border-start border-secondary">
              <div
                className="rounded-circle bg-saffron text-dark fw-bold d-flex align-items-center justify-content-center"
                style={{ width: '32px', height: '32px', fontSize: '0.78rem', backgroundColor: 'var(--es-saffron)' }}
              >
                EC
              </div>
              <div className="small">
                <strong className="text-white d-block lh-1">Executive Chef</strong>
                <small className="text-white-50">Studio Admin</small>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="d-flex flex-column flex-lg-row flex-grow-1">
        <aside className={`es-admin-sidebar ${sidebarOpen ? 'd-block' : 'd-none d-lg-block'}`}>
          <div className="py-3 px-3 border-bottom border-secondary border-opacity-25 small text-uppercase fw-bold text-white-50">
            Operations Console
          </div>
          <nav className="d-flex flex-column py-2">
            <NavLink to="/admin" end className="es-admin-link" onClick={closeSidebar}>
              <FaTachometerAlt /> Overview
            </NavLink>
            <NavLink to="/admin/foods" className="es-admin-link" onClick={closeSidebar}>
              <FaUtensils /> Menu Dishes
            </NavLink>
            <NavLink to="/admin/categories" className="es-admin-link" onClick={closeSidebar}>
              <FaLayerGroup /> Cuisines
            </NavLink>
            <NavLink
              to="/admin/orders"
              className="es-admin-link justify-content-between"
              onClick={closeSidebar}
            >
              <span className="d-flex align-items-center gap-2">
                <FaClipboardList /> Live Orders
              </span>
              {pendingOrdersCount > 0 && (
                <span className="badge bg-brass-soft rounded-pill mono-code">
                  {pendingOrdersCount}
                </span>
              )}
            </NavLink>
            <NavLink
              to="/admin/reservations"
              className="es-admin-link justify-content-between"
              onClick={closeSidebar}
            >
              <span className="d-flex align-items-center gap-2">
                <FaCalendarAlt /> Reservations
              </span>
              {openReservationsCount > 0 && (
                <span className="badge bg-secondary rounded-pill mono-code">
                  {openReservationsCount}
                </span>
              )}
            </NavLink>
            <NavLink to="/admin/customers" className="es-admin-link" onClick={closeSidebar}>
              <FaUsers /> Patrons
            </NavLink>
            <NavLink to="/admin/coupons" className="es-admin-link" onClick={closeSidebar}>
              <FaTag /> Promo Vouchers
            </NavLink>
            <NavLink to="/admin/reviews" className="es-admin-link" onClick={closeSidebar}>
              <FaStar /> Tasting Reviews
            </NavLink>
            <NavLink to="/admin/analytics" className="es-admin-link" onClick={closeSidebar}>
              <FaChartBar /> Analytics
            </NavLink>

            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 px-3">
              <Link to="/" className="btn btn-sm btn-outline-secondary w-100 text-white-50 mb-2">
                <FaArrowLeft className="me-1" /> Exit Studio
              </Link>
            </div>
          </nav>
        </aside>

        <main className="flex-grow-1 p-3 p-md-4 p-xl-5 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
