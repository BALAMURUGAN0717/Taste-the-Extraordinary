import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaLayerGroup, FaSave } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';

export default function AdminCategories() {
  const { categories, foods, addCategory, updateCategory, deleteCategory } = useRestaurant();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80'
  });

  const [error, setError] = useState('');

  const openAdd = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      description: 'Traditional royal delicacies prepared with pure ingredients.',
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
      setError('Category name is required.');
      return;
    }

    const slug = formData.slug.trim() || formData.name.toLowerCase().replace(/\s+/g, '-');
    const payload = {
      ...formData,
      slug
    };

    if (editingCategory) {
      updateCategory(editingCategory.id, payload);
    } else {
      addCategory(payload);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
      deleteCategory(id);
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Category Management</h2>
          <p className="text-muted small m-0 mt-1">Manage food kingdoms, descriptions, and banner images.</p>
        </div>
        <button onClick={openAdd} className="btn btn-royal mt-3 mt-md-0 d-flex align-items-center gap-2">
          <FaPlus /> Add New Category
        </button>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {categories.map((cat) => {
          const count = foods.filter(f => f.category === cat.slug).length;
          return (
            <div key={cat.id} className="col">
              <div className="admin-card h-100 p-0 overflow-hidden d-flex flex-column">
                <div className="position-relative" style={{ height: '140px' }}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-100 h-100 object-fit-cover"
                  />
                  <span className="badge bg-dark bg-opacity-75 text-white position-absolute bottom-0 start-0 m-3">
                    {count} Dishes Active
                  </span>
                </div>

                <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <h5 className="serif-font fw-bold text-dark mb-1">{cat.name}</h5>
                    <small className="text-muted text-uppercase d-block mb-2 font-monospace" style={{ fontSize: '0.75rem' }}>
                      Slug: {cat.slug}
                    </small>
                    <p className="small text-muted mb-3" style={{ fontSize: '0.82rem' }}>
                      {cat.description}
                    </p>
                  </div>

                  <div className="d-flex justify-content-end gap-2 pt-2 border-top mt-auto">
                    <button
                      onClick={() => openEdit(cat)}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id, cat.name)}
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
                  <FaLayerGroup className="text-gold" />
                  {editingCategory ? `Edit Category: ${editingCategory.name}` : 'Add New Category'}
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
                    <label className="form-label small fw-semibold">Category Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Seafood Delicacies"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Slug Identifier</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="e.g. seafood-delicacies"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Image URL *</label>
                    <input
                      type="url"
                      className="form-control"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Description</label>
                    <textarea
                      rows="2"
                      className="form-control"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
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
                    <FaSave /> Save Category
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
