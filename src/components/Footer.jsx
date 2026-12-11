import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaCheckCircle
} from 'react-icons/fa';
import BrandLogo from './BrandLogo';
import { isValidEmail } from '../utils/validators';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/formatters';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const existing = loadFromStorage(STORAGE_KEYS.NEWSLETTER, []);
    if (!existing.includes(newsletterEmail.trim().toLowerCase())) {
      saveToStorage(STORAGE_KEYS.NEWSLETTER, [...existing, newsletterEmail.trim().toLowerCase()]);
    }
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-obsidian text-white-50 pt-5 mt-auto no-print">
      <div className="container pb-5">
        <div className="row g-4 justify-content-between">
          {/* Brand Summary */}
          <div className="col-lg-4 col-md-6">
            <div className="mb-3">
              <BrandLogo variant="dark" />
            </div>
            <p className="small text-white-50 mb-4" style={{ lineHeight: '1.75' }}>
              Crafted over glowing white-oak embers and sealed copper handis. From Chettinad spice
              blends to 48-hour fermented sourdough pies, Ember &amp; Saffron brings modern
              gastronomy straight to your dining table.
            </p>
            <div className="d-flex gap-2">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 small tracking-wide">Explore</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/" className="text-decoration-none text-white-50">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-decoration-none text-white-50">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-decoration-none text-white-50">
                  All Cuisines
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-decoration-none text-white-50">
                  Offers &amp; Combos
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-decoration-none text-white-50">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none text-white-50">
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Cuisines */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 small tracking-wide">Kitchens</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/menu?category=biriyani" className="text-decoration-none text-white-50">
                  Copper-Handi Biriyani
                </Link>
              </li>
              <li>
                <Link to="/menu?category=south-indian" className="text-decoration-none text-white-50">
                  South Indian Classics
                </Link>
              </li>
              <li>
                <Link to="/menu?category=north-indian" className="text-decoration-none text-white-50">
                  Tandoor &amp; Curries
                </Link>
              </li>
              <li>
                <Link to="/menu?category=pizza" className="text-decoration-none text-white-50">
                  Wood-Fired Sourdough
                </Link>
              </li>
              <li>
                <Link to="/menu?category=desserts" className="text-decoration-none text-white-50">
                  Artisan Desserts
                </Link>
              </li>
              <li>
                <Link to="/menu?diet=veg" className="text-decoration-none text-white-50">
                  Pure Vegetarian
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="col-lg-4 col-md-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 small tracking-wide">
              Tasting Notes &amp; Dispatch
            </h6>
            <p className="small text-white-50 mb-3">
              Receive seasonal tasting menu previews, chef table invitations, and subscriber-only promo vouchers.
            </p>

            <form onSubmit={handleSubscribe} className="mb-3" noValidate>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control form-control-sm bg-umber text-white border-secondary"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-sm btn-ember">
                  Subscribe
                </button>
              </div>
              {error && <small className="text-danger mt-1 d-block">{error}</small>}
              {subscribed && (
                <div className="alert alert-success py-1 px-2 mt-2 small d-flex align-items-center gap-1 mb-0">
                  <FaCheckCircle /> Welcome to the Ember &amp; Saffron Tasting Circle.
                </div>
              )}
            </form>

            <div className="small text-white-50 d-flex flex-column gap-1">
              <span className="d-flex align-items-center gap-2">
                <FaClock className="text-saffron" /> Daily: 11:30 AM – 11:30 PM IST
              </span>
              <span className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-saffron" /> +91 98401 23456 · +91 44 2626 7890
              </span>
              <span className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-saffron" /> concierge@embersaffron.in
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="py-3 border-top border-secondary border-opacity-25 bg-black bg-opacity-50 small text-white-50">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <span>
            © {new Date().getFullYear()} <strong className="text-white">Ember &amp; Saffron</strong> Culinary Atelier. All rights reserved.
          </span>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/track" className="text-white-50 text-decoration-none">
              Order Tracker
            </Link>
            <Link to="/cart" className="text-white-50 text-decoration-none">
              Dining Bag
            </Link>
            <Link to="/admin" className="text-saffron text-decoration-none fw-semibold">
              Admin Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
