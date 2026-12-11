import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaKey, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/validators';

export default function ForgotPassword() {
  const { resetPasswordDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const res = resetPasswordDemo(email, 'feast2026');
    setMessage(res.message);
  };

  return (
    <div className="py-5">
      <div className="container py-4">
        <div className="mx-auto es-card p-4 p-md-5" style={{ maxWidth: '460px' }}>
          <div className="text-center mb-4">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle bg-terracotta-soft mb-3"
              style={{ width: '56px', height: '56px' }}
            >
              <FaKey size={22} />
            </div>
            <h2 className="editorial-serif fw-bold mb-1">Reset Access</h2>
            <p className="text-stone small">
              Enter your registered email to reset your demo password immediately.
            </p>
          </div>

          {message ? (
            <div className="text-center">
              <div className="alert alert-success d-flex align-items-start gap-2 mb-4 p-3 rounded-3 text-start">
                <FaCheckCircle className="mt-1 flex-shrink-0" />
                <div className="small">{message}</div>
              </div>
              <Link to="/login" className="btn btn-ember w-100 py-2">
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {error && <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>}

              <div className="mb-4">
                <label className="form-label small fw-semibold">Registered Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-alabaster border-end-0 border-es">
                    <FaEnvelope className="text-stone" />
                  </span>
                  <input
                    type="email"
                    className="form-control border-start-0 border-es"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-ember w-100 py-3 mb-3">
                Reset Password (Demo)
              </button>

              <div className="text-center">
                <Link
                  to="/login"
                  className="small text-stone text-decoration-none d-inline-flex align-items-center gap-1"
                >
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
