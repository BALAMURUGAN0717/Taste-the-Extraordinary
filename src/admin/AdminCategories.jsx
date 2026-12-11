import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaLayerGroup, FaSave } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminCategories() {
  const { categories, getCategoryItemCount, addCategory, updateCategory, deleteCategory } =
    useRestaurant();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80'
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      description: 'Artisanal dishes crafted fresh with single-origin spices.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80'
    });
    setError('');
    setIsModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      image: cat.image
    });
    setError('');
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Cuisine name is required.');
      return;
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, formData);
      showToast({ title: 'Cuisine Updated', message: formData.name, type: 'success' });
    } else {
      addCategory(formData);
      showToast({ title: 'Cuisine Created', message: formData.name, type: 'success' });
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Taxonomy</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Cuisine Categories</h2>
        </div>
        <button type="button" onClick={openAdd} className="btn btn-ember mt-3 mt-md-0">
          <FaPlus /> Add Cuisine
        </button>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {categories.map((cat) => {
          const count = getCategoryItemCount(cat.slug);
          return (
            <div key={cat.id} className="col">
              <div className="es-admin-panel h-100 p-0 overflow-hidden d-flex flex-column">
                <div className="position-relative" style={{ height: '140px' }}>
                  <SafeImage src={cat.image} alt={cat.name} className="w-100 h-100 object-fit-cover" />
                  <span className="badge bg-obsidian text-white position-absolute bottom-0 start-0 m-3 mono-code">
                    {count} Active Dishes
                  </span>
                </div>

                <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <h4 className="editorial-serif fw-bold text-dark mb-1">{cat.name}</h4>
                    <small className="text-stone d-block mb-2 mono-code" style={{ fontSize: '0.74rem' }}>
                      /{cat.slug}
                    </small>
                    <p className="small text-stone mb-3">{cat.description}</p>
                  </div>

                  <div className="d-flex justify-content-end gap-2 pt-2 border-top border-es mt-auto">
                    <button type="button" onClick={() => openEdit(cat)} className="btn btn-sm btn-outline-secondary">
                      <FaEdit /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(cat)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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
                  <FaLayerGroup className="text-saffron" />
                  {editingCategory ? `Edit: ${editingCategory.name}` : 'New Cuisine Category'}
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
                    <label className="form-label small fw-semibold">Cuisine Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">URL Slug</label>
                    <input
                      type="text"
                      className="form-control mono-code"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="auto-generated-from-name"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Banner Image URL *</label>
                    <input
                      type="url"
                      className="form-control"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small fw-semibold">Description</label>
                    <textarea
                      rows="2"
                      className="form-control"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-alabaster px-4 py-3">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-ember">
                    <FaSave /> Save Cuisine
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Cuisine Category?"
        message={`Remove "${deleteTarget?.name}" from navigation categories?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteCategory(deleteTarget.id);
          showToast({ title: 'Category Deleted', message: deleteTarget.name, type: 'info' });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
