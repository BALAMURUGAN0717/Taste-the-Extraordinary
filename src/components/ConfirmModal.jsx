import React, { useEffect } from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

export default function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  confirmVariant = 'danger',
  onConfirm,
  onCancel
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      onClick={onCancel}
      style={{ backgroundColor: 'rgba(23, 20, 18, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1070 }}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="modal-body p-4 text-center">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle bg-terracotta-soft mb-3"
              style={{ width: '52px', height: '52px' }}
            >
              <FaExclamationTriangle className="text-terracotta fs-4" />
            </div>
            <h5 className="editorial-serif fw-bold mb-2">{title}</h5>
            <p className="text-stone small mb-4">{message}</p>
            <div className="d-flex gap-2">
              <button type="button" onClick={onCancel} className="btn btn-outline-secondary btn-sm flex-fill py-2">
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`btn btn-${confirmVariant} btn-sm flex-fill py-2 fw-semibold`}
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
