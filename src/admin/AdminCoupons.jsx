import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaTag, FaSave } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminCoupons() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useRestaurant();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formData, setFormData] = useState({
    code: '',
    discountPercent: 15,
    discountFlat: 0,
    maxDiscount: 200,
    minOrderAmount: 399,
    description: '',
    isActive: true
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditingCoupon(null);
    setFormData({
      code: '',
      discountPercent: 15,
      discountFlat: 0,
      maxDiscount: 200,
      minOrderAmount: 399,
      description: 'Save 15% up to ₹200 on curated dining orders.',
      isActive: true
    });
    setError('');
    setIsModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingCoupon(c);
    setFormData({
      code: c.code,
      discountPercent: c.discountPercent || 0,
      discountFlat: c.discountFlat || 0,
      maxDiscount: c.maxDiscount || 0,
      minOrderAmount: c.minOrderAmount || 0,
      description: c.description || '',
      isActive: c.isActive !== false
    });
    setError('');
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.code.trim()) {
      setError('Promo code is required.');
      return;
    }

    const payload = {
      ...formData,
      code: formData.code.trim().toUpperCase(),
      discountPercent: Number(formData.discountPercent),
      discountFlat: Number(formData.discountFlat),
      maxDiscount: Number(formData.maxDiscount),
      minOrderAmount: Number(formData.minOrderAmount)
    };

    if (editingCoupon) {
      updateCoupon(editingCoupon.id, payload);
      showToast({ title: 'Voucher Updated', message: payload.code, type: 'success' });
    } else {
      addCoupon(payload);
      showToast({ title: 'Voucher Created', message: payload.code, type: 'success' });
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Promotions</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Promo Vouchers</h2>
        </div>
        <button type="button" onClick={openAdd} className="btn btn-ember mt-3 mt-md-0">
          <FaPlus /> Create Voucher
        </button>
      </div>

      <div className="row g-4">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="col-md-6 col-lg-4">
            <div className="es-admin-panel h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-obsidian text-saffron fs-6 mono-code px-3 py-1">
                    {coupon.code}
                  </span>
                  <span className={`badge ${coupon.isActive ? 'bg-sage-soft' : 'bg-secondary text-white'}`}>
                    {coupon.isActive ? 'Active' : 'Paused'}
                  </span>
                </div>

                <h4 className="editorial-serif fw-bold text-dark mb-1">
                  {coupon.discountPercent > 0
                    ? `${coupon.discountPercent}% Discount`
                    : `Flat ₹${coupon.discountFlat} Off`}
                </h4>

                <p className="text-stone small mb-3">{coupon.description}</p>

                <div className="p-3 bg-alabaster rounded-3 border border-es small text-stone mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Min Order:</span>
                    <strong className="text-dark mono-code">₹{coupon.minOrderAmount || 0}</strong>
                  </div>
                  {coupon.maxDiscount > 0 && (
                    <div className="d-flex justify-content-between">
                      <span>Max Cap:</span>
                      <strong className="text-dark mono-code">₹{coupon.maxDiscount}</strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-2 border-top border-es mt-auto">
                <button type="button" onClick={() => openEdit(coupon)} className="btn btn-sm btn-outline-secondary">
                  <FaEdit /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(coupon)}
                  className="btn btn-sm btn-outline-danger"
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          onClick={() => setIsModalOpen(false)}
          style={{ backgroundColor: 'rgba(23, 20, 18, 0.72)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-obsidian text-white px-4 py-3">
                <h5 className="modal-title editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaTag className="text-saffron" />
                  {editingCoupon ? `Edit Voucher: ${editingCoupon.code}` : 'New Promo Voucher'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsModalOpen(false)}
                />
              </div>

              <form onSubmit={handleSave}>
                <div className="modal-body p-4">
                  {error && <div className="alert alert-danger py-2 px-3 small mb-3">{error}</div>}
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Voucher Code *</label>
                    <input
                      type="text"
                      className="form-control text-uppercase mono-code"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. SAFFRON15"
                      required
                    />
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Discount %</label>
                      <input
                        type="number"
                        className="form-control mono-code"
                        value={formData.discountPercent}
                        onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                        min="0"
                        max="100"
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Flat Discount (₹)</label>
                      <input
                        type="number"
                        className="form-control mono-code"
                        value={formData.discountFlat}
                        onChange={(e) => setFormData({ ...formData, discountFlat: e.target.value })}
                        min="0"
                      />
                    </div>
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Min Order (₹)</label>
                      <input
                        type="number"
                        className="form-control mono-code"
                        value={formData.minOrderAmount}
                        onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                        min="0"
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Max Cap (₹)</label>
                      <input
                        type="number"
                        className="form-control mono-code"
                        value={formData.maxDiscount}
                        onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                        min="0"
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="voucherActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    />
                    <label className="form-check-label small fw-semibold" htmlFor="voucherActive">
                      Active at Checkout
                    </label>
                  </div>
                </div>
                <div className="modal-footer bg-alabaster px-4 py-3">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-ember">
                    <FaSave /> Save Voucher
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Promo Voucher?"
        message={`Remove promo code "${deleteTarget?.code}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteCoupon(deleteTarget.id);
          showToast({ title: 'Voucher Deleted', message: deleteTarget.code, type: 'info' });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
