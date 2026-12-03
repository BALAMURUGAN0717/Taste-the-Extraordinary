import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCrown, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaInstagram, 
  FaFacebookF, 
  FaTwitter, 
  FaCheckCircle 
} from 'react-icons/fa';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@') || !newsletterEmail.includes('.')) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-charcoal text-white-50 pt-5 border-top border-secondary border-opacity-25 mt-auto">
      <div className="container pb-5">
        <div className="row g-4 justify-content-between">
          {/* Brand info */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div 
                className="d-flex align-items-center justify-content-center rounded-circle border border-warning"
                style={{ width: '42px', height: '42px', background: '#1c1e24' }}
              >
                <FaCrown className="text-gold fs-5" />
              </div>
              <div>
                <h4 className="brand-font text-white m-0 lh-1">ROYAL FEAST</h4>
                <small className="text-gold tracking-widest" style={{ fontSize: '0.65rem', letterSpacing: '0.12em' }}>
                  VIRUNDHU HOUSE HERITAGE
                </small>
              </div>
            </div>

            <p className="small text-white-50 mb-3" style={{ lineHeight: '1.7' }}>
              Celebrating five generations of authentic royal recipes, fragrant handi dum biriyanis, coastal seafood masterstrokes, and grand thali banquets crafted for connoisseurs.
            </p>

            <div className="d-flex gap-2">
              <a href="#instagram" className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#facebook" className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#twitter" className="btn btn-sm btn-outline-secondary rounded-circle text-white p-2" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 brand-font">Explore</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li><Link to="/" className="text-decoration-none text-white-50 hover-gold">Home</Link></li>
              <li><Link to="/menu" className="text-decoration-none text-white-50">Grand Menu</Link></li>
              <li><Link to="/categories" className="text-decoration-none text-white-50">Cuisines</Link></li>
              <li><Link to="/offers" className="text-decoration-none text-white-50">Royal Offers</Link></li>
              <li><Link to="/about" className="text-decoration-none text-white-50">Our Heritage</Link></li>
              <li><Link to="/contact" className="text-decoration-none text-white-50">Reservations & Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 brand-font">Cuisines</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li><Link to="/menu?category=biriyani" className="text-decoration-none text-white-50">Dum Biriyanis</Link></li>
              <li><Link to="/menu?category=south-indian" className="text-decoration-none text-white-50">South Indian</Link></li>
              <li><Link to="/menu?category=north-indian" className="text-decoration-none text-white-50">North Indian</Link></li>
              <li><Link to="/menu?category=starters" className="text-decoration-none text-white-50">Tandoori & Starters</Link></li>
              <li><Link to="/menu?category=desserts" className="text-decoration-none text-white-50">Royal Desserts</Link></li>
              <li><Link to="/menu?diet=veg" className="text-decoration-none text-white-50">Pure Vegetarian</Link></li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="col-lg-4 col-md-6">
            <h6 className="text-white text-uppercase fw-bold mb-3 brand-font">Royal Newsletter</h6>
            <p className="small text-white-50 mb-3">
              Subscribe to unlock privileged culinary tasting invites, chef specials, and festive discount coupons.
            </p>

            <form onSubmit={handleSubscribe} className="mb-3">
              <div className="input-group">
                <input
                  type="email"
                  className="form-control form-control-sm bg-dark text-white border-secondary"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-sm btn-royal">
                  Join
                </button>
              </div>
              {error && <small className="text-danger mt-1 d-block">{error}</small>}
              {subscribed && (
                <div className="alert alert-success py-1 px-2 mt-2 small d-flex align-items-center gap-1 mb-0">
                  <FaCheckCircle className="text-success" /> Welcome to the Royal Patron Circle!
                </div>
              )}
            </form>

            <div className="small text-white-50 d-flex flex-column gap-1">
              <span className="d-flex align-items-center gap-2">
                <FaClock className="text-gold" /> Daily: 11:30 AM – 11:30 PM IST
              </span>
              <span className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-gold" /> +91 98401 23456 / +91 44 2626 7890
              </span>
              <span className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-gold" /> concierge@virundhuhouse.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer */}
      <div className="py-3 border-top border-secondary border-opacity-25 bg-black text-center small text-white-50">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <span>
            © {new Date().getFullYear()} <strong>Royal Feast</strong> by Virundhu House Hospitality. All rights reserved.
          </span>
          <div className="d-flex gap-3">
            <Link to="/track" className="text-white-50 text-decoration-none">Track Order</Link>
            <Link to="/admin" className="text-gold text-decoration-none fw-semibold">Admin Portal</Link>
            <span className="text-secondary">|</span>
            <span className="text-white-50">100% Pure Ghee & Farm Fresh Spices</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
