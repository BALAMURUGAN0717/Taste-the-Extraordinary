import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  FaSearch, 
  FaHeart, 
  FaShoppingBag, 
  FaUser, 
  FaBars, 
  FaTimes, 
  FaCrown, 
  FaSignOutAlt, 
  FaClipboardList, 
  FaShieldAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import SearchModal from './SearchModal';

export default function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, isAuthenticated, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className={`sticky-top royal-navbar ${isScrolled ? 'shadow-lg' : ''}`}>
        {/* Top announcement mini banner */}
        <div className="py-1 px-3 bg-black text-center small border-bottom border-secondary border-opacity-25" style={{ fontSize: '0.78rem' }}>
          <div className="container d-flex justify-content-between align-items-center text-white-50">
            <span className="d-none d-md-flex align-items-center gap-1">
              <FaMapMarkerAlt className="text-gold" /> Anna Nagar & Alwarpet, Chennai • Fine Dining & Swift Delivery
            </span>
            <span className="mx-auto mx-md-0 text-light">
              👑 Taste the Extraordinary: Use coupon <strong className="text-gold">WELCOME10</strong> for 10% OFF!
            </span>
            <span className="d-none d-md-block text-gold fw-semibold">
              Call: +91 98401 23456
            </span>
          </div>
        </div>

        <nav className="navbar navbar-expand-lg navbar-dark py-2">
          <div className="container">
            {/* Brand Logo */}
            <Link to="/" className="navbar-brand d-flex align-items-center gap-2" onClick={closeMobileMenu}>
              <div 
                className="d-flex align-items-center justify-content-center rounded-circle border border-warning"
                style={{
                  width: '42px',
                  height: '42px',
                  background: 'linear-gradient(135deg, #1f2128 0%, #111215 100%)',
                  boxShadow: '0 0 12px rgba(200, 157, 86, 0.4)'
                }}
              >
                <FaCrown className="text-gold fs-5" />
              </div>
              <div className="d-flex flex-column">
                <span className="brand-font fw-bold fs-4 text-white lh-1">
                  ROYAL FEAST
                </span>
                <span className="small text-gold text-uppercase tracking-widest" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>
                  VIRUNDHU HOUSE HERITAGE
                </span>
              </div>
            </Link>

            {/* Mobile Hamburger & Quick Icons */}
            <div className="d-flex align-items-center gap-2 d-lg-none">
              <button
                className="nav-icon-btn"
                onClick={() => setSearchModalOpen(true)}
                aria-label="Search"
              >
                <FaSearch size={15} />
              </button>

              <Link to="/cart" className="nav-icon-btn" aria-label="Cart">
                <FaShoppingBag size={16} />
                {cartCount > 0 && <span className="badge-counter">{cartCount}</span>}
              </Link>

              <button
                className="btn btn-link text-white p-2 border-0"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <FaTimes size={24} className="text-gold" /> : <FaBars size={24} />}
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show d-block mt-3 mt-lg-0' : ''}`}>
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
                <li className="nav-item">
                  <NavLink to="/" className="nav-link" onClick={closeMobileMenu}>
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/menu" className="nav-link" onClick={closeMobileMenu}>
                    Menu
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/categories" className="nav-link" onClick={closeMobileMenu}>
                    Categories
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/offers" className="nav-link" onClick={closeMobileMenu}>
                    Offers
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/about" className="nav-link" onClick={closeMobileMenu}>
                    About
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/contact" className="nav-link" onClick={closeMobileMenu}>
                    Contact
                  </NavLink>
                </li>
              </ul>

              {/* Action Icons & User Profile */}
              <div className="d-flex align-items-center gap-3 pt-2 pt-lg-0">
                {/* Search Button */}
                <button
                  className="nav-icon-btn d-none d-lg-flex"
                  onClick={() => setSearchModalOpen(true)}
                  title="Search dishes"
                  aria-label="Search dishes"
                >
                  <FaSearch size={15} />
                </button>

                {/* Wishlist Button */}
                <Link
                  to="/wishlist"
                  className="nav-icon-btn"
                  title="Your Wishlist"
                  onClick={closeMobileMenu}
                  aria-label="Wishlist"
                >
                  <FaHeart size={16} />
                  {wishlistCount > 0 && (
                    <span className="badge-counter">{wishlistCount}</span>
                  )}
                </Link>

                {/* Cart Button */}
                <Link
                  to="/cart"
                  className="nav-icon-btn d-none d-lg-flex"
                  title="Shopping Cart"
                  onClick={closeMobileMenu}
                  aria-label="Shopping Cart"
                >
                  <FaShoppingBag size={16} />
                  {cartCount > 0 && (
                    <span className="badge-counter">{cartCount}</span>
                  )}
                </Link>

                {/* User Dropdown */}
                <div className="position-relative">
                  {isAuthenticated ? (
                    <div className="dropdown">
                      <button
                        className="btn btn-outline-secondary border-opacity-50 text-white rounded-pill px-3 py-1 d-flex align-items-center gap-2"
                        onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                        aria-expanded={userDropdownOpen}
                        style={{ fontSize: '0.85rem' }}
                      >
                        <FaUser className="text-gold" />
                        <span className="d-none d-md-inline text-truncate" style={{ maxWidth: '100px' }}>
                          {currentUser?.name || 'Account'}
                        </span>
                      </button>

                      {userDropdownOpen && (
                        <div 
                          className="dropdown-menu dropdown-menu-end show position-absolute mt-2 py-2 shadow-lg border-0 bg-white"
                          style={{ minWidth: '220px', zIndex: 1050 }}
                        >
                          <div className="px-3 py-2 border-bottom">
                            <span className="d-block fw-bold text-dark">{currentUser?.name}</span>
                            <small className="text-muted text-truncate d-block">{currentUser?.email}</small>
                          </div>
                          <Link 
                            to="/dashboard" 
                            className="dropdown-item py-2 d-flex align-items-center gap-2"
                            onClick={() => { setUserDropdownOpen(false); closeMobileMenu(); }}
                          >
                            <FaClipboardList className="text-gold" /> My Orders & History
                          </Link>
                          <Link 
                            to="/profile" 
                            className="dropdown-item py-2 d-flex align-items-center gap-2"
                            onClick={() => { setUserDropdownOpen(false); closeMobileMenu(); }}
                          >
                            <FaUser className="text-gold" /> Profile Settings
                          </Link>
                          <Link 
                            to="/track" 
                            className="dropdown-item py-2 d-flex align-items-center gap-2"
                            onClick={() => { setUserDropdownOpen(false); closeMobileMenu(); }}
                          >
                            <FaMapMarkerAlt className="text-gold" /> Track Live Order
                          </Link>
                          <div className="dropdown-divider my-1"></div>
                          <Link 
                            to="/admin" 
                            className="dropdown-item py-2 d-flex align-items-center gap-2 text-primary fw-semibold"
                            onClick={() => { setUserDropdownOpen(false); closeMobileMenu(); }}
                          >
                            <FaShieldAlt /> Admin Dashboard
                          </Link>
                          <div className="dropdown-divider my-1"></div>
                          <button 
                            className="dropdown-item py-2 d-flex align-items-center gap-2 text-danger"
                            onClick={() => {
                              logout();
                              setUserDropdownOpen(false);
                              closeMobileMenu();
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
                        className="btn btn-sm btn-royal-outline px-3"
                        onClick={closeMobileMenu}
                      >
                        Sign In
                      </Link>
                      <Link 
                        to="/admin" 
                        className="btn btn-sm btn-outline-secondary text-white-50 border-0 px-2"
                        title="Admin Demo"
                        onClick={closeMobileMenu}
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

      {/* Global Quick Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
}
