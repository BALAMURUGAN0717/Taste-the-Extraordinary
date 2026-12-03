import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCrown, FaEye, FaEyeSlash, FaLock, FaEnvelope, FaSignInAlt, FaInfoCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('praveen@virundhuhouse.com');
  const [password, setPassword] = useState('royalfeast123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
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
      <div className="container py-4">
        <div className="max-w-md mx-auto bg-white p-4 p-md-5 rounded-4 shadow-sm border" style={{ maxWidth: '460px' }}>
          {/* Header */}
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex p-3 rounded-circle bg-dark text-gold mb-3 border border-warning"
              style={{ width: '56px', height: '56px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <FaCrown size={24} />
            </div>
            <h2 className="serif-font fw-bold mb-1">Patron Sign In</h2>
            <p className="text-muted small">Sign in to track orders and redeem royal rewards.</p>
          </div>

          {/* Quick Demo Info Pill */}
          <div className="alert alert-light border small text-muted p-2 mb-4 d-flex align-items-center gap-2">
            <FaInfoCircle className="text-gold" />
            <span>Pre-filled with demo patron credentials. Click Sign In to test immediately!</span>
          </div>

          {error && (
            <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaEnvelope className="text-muted" />
                </span>
                <input
                  type="email"
                  className="form-control border-start-0"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label small fw-semibold m-0">Password</label>
                <Link to="/forgot-password" className="small text-gold text-decoration-none">
                  Forgot Password?
                </Link>
              </div>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaLock className="text-muted" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-light border-start-0 text-muted"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-royal w-100 py-3 mt-3 d-flex align-items-center justify-content-center gap-2"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <FaSignInAlt />
                  <span>Sign In to Royal Feast</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top small text-muted">
            New to Royal Feast?{' '}
            <Link to="/register" className="text-gold fw-bold text-decoration-none">
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
