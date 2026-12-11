import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { useToast } from '../context/ToastContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();
  const navigate = useNavigate();

  if (toasts.length === 0) return null;

  return (
    <div className="es-toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`es-toast-item ${toast.type}`}>
          <div className="d-flex align-items-start gap-2 flex-grow-1">
            <span className="mt-1 flex-shrink-0">
              {toast.type === 'success' && <FaCheckCircle className="text-saffron" />}
              {toast.type === 'error' && <FaExclamationCircle className="text-danger" />}
              {toast.type === 'info' && <FaInfoCircle className="text-saffron" />}
            </span>
            <div className="small">
              {toast.title && <strong className="d-block text-white">{toast.title}</strong>}
              <span className="text-white-50">{toast.message}</span>
              {toast.actionLabel && toast.actionPath && (
                <button
                  type="button"
                  onClick={() => {
                    dismissToast(toast.id);
                    navigate(toast.actionPath);
                  }}
                  className="btn btn-link btn-sm p-0 ms-2 text-saffron fw-bold text-decoration-none"
                >
                  {toast.actionLabel} →
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="btn btn-link btn-sm text-white-50 p-0 border-0"
            aria-label="Close notification"
          >
            <FaTimes size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
