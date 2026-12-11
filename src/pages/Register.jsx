import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateRegistration } from '../utils/validators';
import SafeImage from '../components/SafeImage';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    address: '15, Banyan Courtyard',
    city: 'Chennai',
    pincode: '600040'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegistration(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = register(formData);
      setLoading(false);
      if (res.success) {
        showToast({ title: 'Account Created', message: res.message, type: 'success' });
        navigate('/dashboard');
      } else {
        setServerError(res.message);
      }
    }, 400);
  };

  return (
    <div className="py-5">
      <div className="container py-2">
        <div className="row g-0 mx-auto es-card overflow-hidden" style={{ maxWidth: '940px' }}>
          <div className="col-lg-5 d-none d-lg-block position-relative bg-obsidian text-white">
            <SafeImage
              src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&auto=format&fit=crop&q=80"
              alt="Artisanal Dining"
              className="w-100 h-100 object-fit-cover opacity-50"
            />
            <div
              className="position-absolute inset-0 p-4 d-flex flex-column justify-content-between"
              style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(23,20,18,0.92), rgba(23,20,18,0.35))' }}
            >
              <span className="badge bg-brass-soft align-self-start">Join the Table</span>
              <div>
                <h3 className="editorial-serif fw-bold text-white mb-2">
                  Unlock Seamless Dining Privileges
                </h3>
                <p className="small text-white-50 m-0">
                  Save multiple addresses, track every dish from ember to doorstep, and earn seasonal tasting invites.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-7 p-4 p-md-5 bg-white">
            <div className="mb-4">
              <span className="es-eyebrow mb-1">New Patron</span>
              <h2 className="editorial-serif fw-bold mb-1">Create Your Account</h2>
              <p className="text-stone small m-0">Demo registration persisted in browser storage.</p>
            </div>

            {serverError && <div className="alert alert-danger py-2 px-3 small mb-3">{serverError}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Full Name *</label>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaUser className="text-stone" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    className={`form-control border-start-0 border-es ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="e.g. Aarav Menon"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Email Address *</label>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaEnvelope className="text-stone" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    className={`form-control border-start-0 border-es ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Mobile Number *</label>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaPhone className="text-stone" />
                  </span>
                  <input
                    type="tel"
                    name="mobile"
                    className={`form-control border-start-0 border-es ${errors.mobile ? 'is-invalid' : ''}`}
                    placeholder="+91 98401 23456"
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                  {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
                </div>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Password *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-alabaster border-end-0 border-es">
                      <FaLock className="text-stone" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className={`form-control border-start-0 border-es ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="Min 6 chars"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Confirm Password *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-alabaster border-end-0 border-es">
                      <FaLock className="text-stone" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      className={`form-control border-start-0 border-es ${
                        errors.confirmPassword ? 'is-invalid' : ''
                      }`}
                      placeholder="Repeat password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">{errors.confirmPassword}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showRegPass"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <label className="form-check-label small text-stone" htmlFor="showRegPass">
                  {showPassword ? <FaEyeSlash className="me-1" /> : <FaEye className="me-1" />}
                  Show password characters
                </label>
              </div>

              <button type="submit" disabled={loading} className="btn btn-ember w-100 py-3">
                {loading ? (
                  'Creating Account...'
                ) : (
                  <>
                    <FaUserPlus /> Register Account
                  </>
                )}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top border-es small text-stone">
              Already registered?{' '}
              <Link to="/login" className="text-terracotta fw-bold text-decoration-none">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
