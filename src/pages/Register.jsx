import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCrown, FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    address: '15, Royal Enclave',
    city: 'Chennai',
    pincode: '600028'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!formData.mobile.trim() || formData.mobile.length < 10) {
      setError('Please provide a valid 10-digit mobile number.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = register(formData);
      setLoading(false);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
      }
    }, 600);
  };

  return (
    <div className="py-5">
      <div className="container py-3">
        <div className="max-w-md mx-auto bg-white p-4 p-md-5 rounded-4 shadow-sm border" style={{ maxWidth: '500px' }}>
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex p-3 rounded-circle bg-dark text-gold mb-3 border border-warning"
              style={{ width: '56px', height: '56px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <FaCrown size={24} />
            </div>
            <h2 className="serif-font fw-bold mb-1">Create Patron Account</h2>
            <p className="text-muted small">Join Virundhu House to unlock member discounts and rapid ordering.</p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Full Name *</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaUser className="text-muted" />
                </span>
                <input
                  type="text"
                  name="name"
                  className="form-control border-start-0"
                  placeholder="e.g. S. Praveen"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Email Address *</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaEnvelope className="text-muted" />
                </span>
                <input
                  type="email"
                  name="email"
                  className="form-control border-start-0"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Mobile Number *</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaPhone className="text-muted" />
                </span>
                <input
                  type="tel"
                  name="mobile"
                  className="form-control border-start-0"
                  placeholder="+91 98400 12345"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row g-2 mb-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Password *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <FaLock className="text-muted" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="form-control border-start-0"
                    placeholder="Min 6 chars"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold">Confirm Password *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <FaLock className="text-muted" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className="form-control border-start-0"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="showPassCheck"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <label className="form-check-label small text-muted cursor-pointer" htmlFor="showPassCheck">
                Show passwords
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-royal w-100 py-3 d-flex align-items-center justify-content-center gap-2"
            >
              {loading ? (
                <span>Registering Account...</span>
              ) : (
                <>
                  <FaUserPlus />
                  <span>Register & Join Feast</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top small text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-gold fw-bold text-decoration-none">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
