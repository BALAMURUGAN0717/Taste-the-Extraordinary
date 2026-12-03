import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaTag, FaSave, FaCheckCircle } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';

export default function AdminCoupons() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useRestaurant();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);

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
      description: 'Get 15% OFF up to ₹200 on all royal delicacies.',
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
      setError('Coupon code is required.');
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
    } else {
      addCoupon(payload);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id, code) => {
    if (window.confirm(`Delete coupon "${code}"?`)) {
      deleteCoupon(id);
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Coupon & Offer Management</h2>
          <p className="text-muted small m-0 mt-1">Configure discount vouchers, festive codes, and minimum order requirements.</p>
        </div>
        <button onClick={openAdd} className="btn btn-royal mt-3 mt-md-0 d-flex align-items-center gap-2">
          <FaPlus /> Create New Coupon
        </button>
      </div>

      <div className="row g-4">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="col-md-6 col-lg-4">
            <div className="admin-card h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-gold text-dark fs-6 brand-font px-3 py-1">
                    {coupon.code}
                  </span>
                  <span className={`badge ${coupon.isActive ? 'bg-success-subtle text-success' : 'bg-secondary'}`}>
                    {coupon.isActive ? 'Active' : 'Disabled'}
                  </span>
                </div>

                <h4 className="serif-font fw-bold text-dark mb-1">
                  {coupon.discountPercent > 0 ? `${coupon.discountPercent}% Discount` : `Flat ₹${coupon.discountFlat} Discount`}
                </h4>

                <p className="text-muted small mb-3">{coupon.description}</p>

                <div className="p-3 bg-light rounded-3 small text-muted mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Min Order Value:</span>
                    <strong className="text-dark">₹{coupon.minOrderAmount || 0}</strong>
                  </div>
                  {coupon.maxDiscount > 0 && (
                    <div className="d-flex justify-content-between">
                      <span>Max Discount Cap:</span>
                      <strong className="text-dark">₹{coupon.maxDiscount}</strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-2 border-top mt-auto">
                <button
                  onClick={() => openEdit(coupon)}
                  className="btn btn-sm btn-outline-secondary"
                >
                  <FaEdit /> Edit
                </button>
                <button
                  onClick={() => handleDelete(coupon.id, coupon.code)}
                  className="btn btn-sm btn-outline-danger"
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div 
          className="modal fade show d-block" 
          tabIndex="-1" 
          style={{ backgroundColor: 'rgba(17, 18, 21, 0.75)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-charcoal text-white px-4 py-3">
                <h5 className="modal-title serif-font fw-bold m-0 d-flex align-items-center gap-2">
                  <FaTag className="text-gold" />
                  {editingCoupon ? `Edit Coupon: ${editingCoupon.code}` : 'Create New Coupon'}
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
                    <label className="form-label small fw-semibold">Coupon Code *</label>
                    <input
                      type="text"
                      className="form-control text-uppercase"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. GRANDFEST"
                      required
                    />
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Discount %</label>
                      <input
                        type="number"
                        className="form-control"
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
                        className="form-control"
                        value={formData.discountFlat}
                        onChange={(e) => setFormData({ ...formData, discountFlat: e.target.value })}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Min Order Amount (₹)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.minOrderAmount}
                        onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                        min="0"
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Max Discount Cap (₹)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.maxDiscount}
                        onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Coupon Description</label>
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
                      id="couponActiveCheck"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    />
                    <label className="form-check-label small fw-semibold" htmlFor="couponActiveCheck">
                      Coupon is Active & Usable at Checkout
                    </label>
                  </div>
                </div>

                <div className="modal-footer bg-light px-4 py-3">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-royal d-flex align-items-center gap-2">
                    <FaSave /> Save Coupon
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
