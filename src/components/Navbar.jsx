import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaHeart,
  FaShoppingBag,
  FaUser,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaClipboardList,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaChevronDown,
  FaFireAlt
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurant } from '../context/RestaurantContext';
import BrandLogo from './BrandLogo';
import SearchModal from './SearchModal';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const navigate = useNavigate();
  const { cartCount, openCartDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { categories } = useRestaurant();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

  const userMenuRef = useRef(null);
  const categoryMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut Ctrl+K or / for search + outside click dropdown closure
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
      if (e.key === 'Escape') {
        setUserDropdownOpen(false);
        setCategoryMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(e.target)) {
        setCategoryMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setCategoryMenuOpen(false);
  };

  return (
    <>
      <header className={`sticky-top es-header ${isScrolled ? 'scrolled' : ''}`}>
        {/* Architectural Top Ribbon */}
        <div className="es-top-ribbon py-1 px-3">
          <div className="container d-flex justify-content-between align-items-center">
            <span className="d-none d-lg-flex align-items-center gap-2">
              <FaFireAlt className="text-saffron" />
              <span>Hearth Kitchen Live · Anna Nagar &amp; Khader Nawaz Khan Rd, Chennai</span>
            </span>
            <span className="mx-auto mx-lg-0 text-center">
              Complimentary delivery on tables ₹500+ · Use code{' '}
              <strong className="text-saffron mono-code">WELCOME10</strong> for 10% OFF
            </span>
            <Link
              to="/track"
              className="d-none d-md-inline-flex align-items-center gap-1 text-saffron text-decoration-none fw-semibold"
            >
              <FaMapMarkerAlt size={11} /> Track Order
            </Link>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav className="navbar navbar-expand-lg py-2">
          <div className="container">
            <Link to="/" className="navbar-brand py-1" onClick={closeAllMenus}>
              <BrandLogo variant="light" />
            </Link>

            {/* Mobile Quick Controls */}
            <div className="d-flex align-items-center gap-2 d-lg-none">
              <button
                type="button"
                className="es-icon-btn"
                onClick={() => setSearchModalOpen(true)}
                aria-label="Search dishes"
              >
                <FaSearch size={14} />
              </button>

              <button
                type="button"
                className="es-icon-btn"
                onClick={openCartDrawer}
                aria-label="Open bag drawer"
              >
                <FaShoppingBag size={15} />
                {cartCount > 0 && <span className="es-badge-count">{cartCount}</span>}
              </button>

              <button
                type="button"
                className="btn btn-sm btn-outline-dark border-es p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </button>
            </div>

            {/* Navigation Links & Desktop Controls */}
            <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show d-block mt-3 mt-lg-0' : ''}`}>
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1 align-items-lg-center">
                <li className="nav-item">
                  <NavLink to="/" end className="nav-link es-nav-link" onClick={closeAllMenus}>
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/menu" className="nav-link es-nav-link" onClick={closeAllMenus}>
                    Menu
                  </NavLink>
                </li>

                {/* Cuisines Dropdown */}
                <li className="nav-item dropdown position-relative" ref={categoryMenuRef}>
                  <div className="d-flex align-items-center">
                    <NavLink
                      to="/categories"
                      className="nav-link es-nav-link d-inline-flex align-items-center gap-1"
                      onClick={closeAllMenus}
                    >
                      Categories
                    </NavLink>
                    <button
                      type="button"
                      className="btn btn-link btn-sm text-stone p-1 d-none d-lg-inline-flex border-0"
                      onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
                      aria-label="Toggle cuisines dropdown"
                    >
                      <FaChevronDown size={10} />
                    </button>
                  </div>

                  {categoryMenuOpen && (
                    <div
                      className="dropdown-menu show position-absolute mt-2 p-3 shadow-lg border border-es rounded-4 bg-white"
                      style={{ minWidth: '340px', zIndex: 1050 }}
                    >
                      <div className="d-flex justify-content-between align-items-center pb-2 mb-2 border-bottom border-es">
                        <span className="small fw-bold text-uppercase text-stone">Explore 13 Cuisines</span>
                        <Link
                          to="/categories"
                          onClick={closeAllMenus}
                          className="small text-terracotta fw-semibold text-decoration-none"
                        >
                          View All →
                        </Link>
                      </div>
                      <div className="row g-1">
                        {categories.map((cat) => (
                          <div key={cat.id} className="col-6">
                            <Link
                              to={`/menu?category=${cat.slug}`}
                              onClick={closeAllMenus}
                              className="dropdown-item rounded-2 py-1 px-2 small"
                            >
                              {cat.name}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                <li className="nav-item">
                  <NavLink to="/offers" className="nav-link es-nav-link" onClick={closeAllMenus}>
                    Offers
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/about" className="nav-link es-nav-link" onClick={closeAllMenus}>
                    Our Story
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/contact" className="nav-link es-nav-link" onClick={closeAllMenus}>
                    Contact
                  </NavLink>
                </li>
              </ul>

              {/* Action Icons & Account */}
              <div className="d-flex flex-wrap align-items-center gap-2 pt-2 pt-lg-0">
                <button
                  type="button"
                  className="es-icon-btn d-none d-lg-inline-flex"
                  onClick={() => setSearchModalOpen(true)}
                  title="Search dishes (Ctrl+K)"
                  aria-label="Search dishes"
                >
                  <FaSearch size={14} />
                </button>

                <Link
                  to="/wishlist"
                  className="es-icon-btn"
                  title="Wishlist"
                  onClick={closeAllMenus}
                  aria-label="Wishlist"
                >
                  <FaHeart size={14} />
                  {wishlistCount > 0 && <span className="es-badge-count">{wishlistCount}</span>}
                </Link>

                <button
                  type="button"
                  onClick={openCartDrawer}
                  className="es-icon-btn d-none d-lg-inline-flex"
                  title="Dining Bag"
                  aria-label="Dining Bag"
                >
                  <FaShoppingBag size={15} />
                  {cartCount > 0 && <span className="es-badge-count">{cartCount}</span>}
                </button>

                <div className="position-relative ms-lg-1" ref={userMenuRef}>
                  {isAuthenticated ? (
                    <div className="dropdown">
                      <button
                        type="button"
                        className="btn btn-sm btn-obsidian rounded-pill px-3 py-2 d-flex align-items-center gap-2"
                        onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                        aria-expanded={userDropdownOpen}
                      >
                        <FaUser size={12} className="text-saffron" />
                        <span className="text-truncate" style={{ maxWidth: '110px' }}>
                          {currentUser?.name?.split(' ')[0] || 'Account'}
                        </span>
                        <FaChevronDown size={10} />
                      </button>

                      {userDropdownOpen && (
                        <div
                          className="dropdown-menu dropdown-menu-end show position-absolute mt-2 py-2 shadow-lg border border-es rounded-3 bg-white"
                          style={{ minWidth: '235px', zIndex: 1050 }}
                        >
                          <div className="px-3 py-2 border-bottom border-es">
                            <span className="d-block fw-bold text-dark">{currentUser?.name}</span>
                            <small className="text-stone text-truncate d-block">{currentUser?.email}</small>
                          </div>
                          <Link
                            to="/dashboard"
                            className="dropdown-item py-2 d-flex align-items-center gap-2 small"
                            onClick={closeAllMenus}
                          >
                            <FaClipboardList className="text-terracotta" /> My Orders &amp; Dashboard
                          </Link>
                          <Link
                            to="/profile"
                            className="dropdown-item py-2 d-flex align-items-center gap-2 small"
                            onClick={closeAllMenus}
                          >
                            <FaUser className="text-terracotta" /> Profile &amp; Addresses
                          </Link>
                          <Link
                            to="/track"
                            className="dropdown-item py-2 d-flex align-items-center gap-2 small"
                            onClick={closeAllMenus}
                          >
                            <FaMapMarkerAlt className="text-terracotta" /> Track Live Order
                          </Link>
                          <div className="dropdown-divider my-1" />
                          <Link
                            to="/admin"
                            className="dropdown-item py-2 d-flex align-items-center gap-2 small fw-semibold text-terracotta"
                            onClick={closeAllMenus}
                          >
                            <FaShieldAlt /> Admin Studio
                          </Link>
                          <div className="dropdown-divider my-1" />
                          <button
                            type="button"
                            className="dropdown-item py-2 d-flex align-items-center gap-2 small text-danger"
                            onClick={() => {
                              logout();
                              closeAllMenus();
                              navigate('/');
                            }}
                          >
                            <FaSignOutAlt /> Sign Out
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="d-flex align-items-center gap-2">
                      <Link
                        to="/login"
                        className="btn btn-sm btn-ember rounded-pill px-3 py-2"
                        onClick={closeAllMenus}
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/admin"
                        className="btn btn-sm btn-outline-dark rounded-pill px-3 py-2"
                        onClick={closeAllMenus}
                      >
                        Admin
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
      <CartDrawer />
    </>
  );
}
