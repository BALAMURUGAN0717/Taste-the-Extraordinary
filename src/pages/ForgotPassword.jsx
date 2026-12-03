import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCrown, FaEnvelope, FaKey, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid registered email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="py-5">
      <div className="container py-4">
        <div className="max-w-md mx-auto bg-white p-4 p-md-5 rounded-4 shadow-sm border" style={{ maxWidth: '460px' }}>
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex p-3 rounded-circle bg-dark text-gold mb-3 border border-warning"
              style={{ width: '56px', height: '56px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <FaKey size={24} />
            </div>
            <h3 className="serif-font fw-bold mb-1">Reset Password</h3>
            <p className="text-muted small">Enter your email to receive demo password reset instructions.</p>
          </div>

          {sent ? (
            <div className="text-center">
              <div className="alert alert-success d-flex align-items-center gap-2 mb-4 p-3 rounded-3 text-start">
                <FaCheckCircle className="text-success fs-5 flex-shrink-0" />
                <div className="small">
                  Password reset link dispatched to <strong>{email}</strong>. For demo purposes, you may sign in with password <code>royalfeast123</code>.
                </div>
              </div>
              <Link to="/login" className="btn btn-royal w-100 py-2">
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>
              )}

              <div className="mb-4">
                <label className="form-label small fw-semibold">Registered Email Address</label>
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

              <button type="submit" className="btn btn-royal w-100 py-3 mb-3">
                Send Reset Link (Demo)
              </button>

              <div className="text-center">
                <Link to="/login" className="small text-muted text-decoration-none d-inline-flex align-items-center gap-1 hover-gold">
                  <FaArrowLeft size={11} /> Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
