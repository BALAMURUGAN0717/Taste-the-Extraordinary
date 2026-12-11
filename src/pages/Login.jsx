import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaLock, FaEnvelope, FaSignInAlt, FaInfoCircle, FaFire } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/validators';
import SafeImage from '../components/SafeImage';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginAsDemoPatron } = useAuth();
  const { showToast } = useToast();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('aarav.menon@embersaffron.in');
  const [password, setPassword] = useState('feast2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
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
        showToast({ title: 'Welcome Back', message: res.message, type: 'success' });
        navigate(redirectTo, { replace: true });
      } else {
        setError(res.message);
      }
    }, 350);
  };

  const handleQuickDemo = () => {
    const res = loginAsDemoPatron();
    if (res.success) {
      showToast({ title: 'Demo Access Granted', message: res.message, type: 'success' });
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <div className="py-5">
      <div className="container py-3">
        <div className="row g-0 mx-auto es-card overflow-hidden" style={{ maxWidth: '920px' }}>
          {/* Left Editorial Visual */}
          <div className="col-lg-5 d-none d-lg-block position-relative bg-obsidian text-white">
            <SafeImage
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80"
              alt="Ember & Saffron Dining"
              className="w-100 h-100 object-fit-cover opacity-50"
            />
            <div
              className="position-absolute inset-0 p-4 d-flex flex-column justify-content-between"
              style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(23,20,18,0.92), rgba(23,20,18,0.35))' }}
            >
              <span className="badge bg-brass-soft align-self-start">Patron Sanctuary</span>
              <div>
                <h3 className="editorial-serif fw-bold text-white mb-2">
                  Return to Your Curated Table
                </h3>
                <p className="small text-white-50 m-0">
                  Access saved delivery coordinates, live thermal dispatch tracking, and 1-click meal reorders.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="col-lg-7 p-4 p-md-5 bg-white">
            <div className="mb-4">
              <span className="es-eyebrow mb-1">Member Access</span>
              <h2 className="editorial-serif fw-bold mb-1">Sign In to Ember &amp; Saffron</h2>
              <p className="text-stone small m-0">
                Demo account credentials are pre-filled for instant verification.
              </p>
            </div>

            <div className="alert bg-alabaster border border-es small text-stone p-2 px-3 mb-4 d-flex align-items-center justify-content-between gap-2">
              <div className="d-flex align-items-center gap-2">
                <FaInfoCircle className="text-terracotta flex-shrink-0" />
                <span>Demo Patron (LocalStorage Auth)</span>
              </div>
              <button type="button" onClick={handleQuickDemo} className="btn btn-sm btn-obsidian py-1 px-2">
                <FaFire className="text-saffron me-1" size={11} /> Quick Sign In
              </button>
            </div>

            {error && <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaEnvelope className="text-stone" />
                  </span>
                  <input
                    type="email"
                    className="form-control border-start-0 border-es"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label small fw-semibold m-0">Password</label>
                  <Link to="/forgot-password" className="small text-terracotta text-decoration-none fw-semibold">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaLock className="text-stone" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control border-start-0 border-end-0 border-es"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-light border border-start-0 border-es text-stone"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn btn-ember w-100 py-3">
                {loading ? (
                  'Signing In...'
                ) : (
                  <>
                    <FaSignInAlt /> Sign In
                  </>
                )}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top border-es small text-stone">
              New to Ember &amp; Saffron?{' '}
              <Link to="/register" className="text-terracotta fw-bold text-decoration-none">
                Create an Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
