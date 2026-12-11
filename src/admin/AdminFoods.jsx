import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaSave, FaUtensils } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';

const PRESET_IMAGES = [
  {
    label: 'Biriyani Handi',
    url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Masala Dosa',
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Tandoor Platter',
    url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Sourdough Pizza',
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Dessert Tart',
    url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80'
  }
];

export default function AdminFoods() {
  const { foods, categories, addFood, updateFood, deleteFood } = useRestaurant();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'biriyani',
    price: 350,
    originalPrice: 420,
    isVeg: false,
    isBestseller: false,
    isSpecial: false,
    isChefChoice: false,
    spiceLevel: 'Medium',
    prepTime: '20-25 mins',
    calories: '550 kcal',
    serves: '1-2 Guests',
    image: PRESET_IMAGES[0].url,
    description: '',
    ingredientsStr: 'Fresh Spices, A2 Cultured Ghee, Aged Grains'
  });

  const [formError, setFormError] = useState('');

  const openAddModal = () => {
    setEditingFood(null);
    setFormData({
      name: '',
      category: 'biriyani',
      price: 350,
      originalPrice: 420,
      isVeg: false,
      isBestseller: false,
      isSpecial: false,
      isChefChoice: false,
      spiceLevel: 'Medium',
      prepTime: '20-25 mins',
      calories: '550 kcal',
      serves: '1-2 Guests',
      image: PRESET_IMAGES[0].url,
      description: 'Slow-cooked in copper handis with whole roasted spices.',
      ingredientsStr: 'Fresh Spices, A2 Cultured Ghee, Aged Basmati Rice'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (food) => {
    setEditingFood(food);
    setFormData({
      name: food.name,
      category: food.category,
      price: food.price,
      originalPrice: food.originalPrice || food.price,
      isVeg: food.isVeg,
      isBestseller: Boolean(food.isBestseller),
      isSpecial: Boolean(food.isSpecial),
      isChefChoice: Boolean(food.isChefChoice),
      spiceLevel: food.spiceLevel || 'Medium',
      prepTime: food.prepTime || '20-25 mins',
      calories: food.calories || '500 kcal',
      serves: food.serves || '1-2 Guests',
      image: food.image,
      description: food.description,
      ingredientsStr: food.ingredients ? food.ingredients.join(', ') : ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveFood = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.image.trim()) {
      setFormError('Please provide a dish name, price, and image URL.');
      return;
    }

    const ingredients = formData.ingredientsStr
      ? formData.ingredientsStr.split(',').map((i) => i.trim()).filter(Boolean)
      : [];

    const payload = {
      ...formData,
      name: formData.name.trim(),
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice || formData.price),
      ingredients
    };

    if (editingFood) {
      updateFood(editingFood.id, payload);
      showToast({ title: 'Dish Updated', message: payload.name, type: 'success' });
    } else {
      addFood(payload);
      showToast({ title: 'Dish Added', message: `${payload.name} published to menu.`, type: 'success' });
    }
    setIsModalOpen(false);
  };

  const filteredFoods = foods.filter((food) => {
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
    const matchesDiet = dietFilter === 'all' || (dietFilter === 'veg' ? food.isVeg : !food.isVeg);
    const matchesSearch =
      searchTerm.trim() === '' ||
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesDiet && matchesSearch;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Menu Catalog</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Dishes Management</h2>
        </div>
        <button type="button" onClick={openAddModal} className="btn btn-ember mt-3 mt-md-0">
          <FaPlus /> Add New Dish
        </button>
      </div>

      {/* Filters */}
      <div className="es-admin-panel p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-alabaster border-end-0 border-es">
                <FaSearch className="text-stone" />
              </span>
              <input
                type="text"
                className="form-control bg-alabaster border-start-0 border-es"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories ({foods.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value)}
            >
              <option value="all">All Diet Types</option>
              <option value="veg">Pure Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="es-admin-panel p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="bg-linen small text-uppercase text-stone">
              <tr>
                <th className="ps-4" style={{ minWidth: '230px' }}>Dish</th>
                <th>Category</th>
                <th>Diet &amp; Spice</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Rating</th>
                <th>Highlights</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFoods.map((food) => (
                <tr key={food.id}>
                  <td className="ps-4">
                    <div className="d-flex align-items-center gap-3">
                      <SafeImage
                        src={food.image}
                        alt={food.name}
                        className="rounded-3 object-fit-cover"
                        style={{ width: '48px', height: '48px' }}
                      />
                      <div>
                        <strong className="text-dark small d-block">{food.name}</strong>
                        <small className="text-stone text-truncate d-block" style={{ maxWidth: '200px' }}>
                          {food.prepTime} · {food.calories || '500 kcal'}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-linen text-stone text-capitalize">
                      {food.category.replace('-', ' ')}
                    </span>
                  </td>
                  <td>
                    <VegBadge isVeg={food.isVeg} showText={true} />
                    <small className="text-stone d-block">{food.spiceLevel || 'Medium'}</small>
                  </td>
                  <td>
                    <strong className="text-dark mono-code">₹{food.price}</strong>
                    {food.originalPrice > food.price && (
                      <small className="text-stone text-decoration-line-through d-block mono-code">
                        ₹{food.originalPrice}
                      </small>
                    )}
                  </td>
                  <td>
                    {food.discountPercent > 0 ? (
                      <span className="es-badge-discount">{food.discountPercent}% OFF</span>
                    ) : (
                      <span className="text-stone small">—</span>
                    )}
                  </td>
                  <td>
                    <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={11} />
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-1">
                      {food.isBestseller && <span className="es-badge-signature">Signature</span>}
                      {food.isSpecial && <span className="badge bg-brass-soft">Special</span>}
                    </div>
                  </td>
                  <td className="text-end pe-4">
                    <div className="btn-group btn-group-sm">
                      <button
                        type="button"
                        onClick={() => openEditModal(food)}
                        className="btn btn-outline-secondary"
                        aria-label={`Edit ${food.name}`}
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(food)}
                        className="btn btn-outline-danger"
                        aria-label={`Delete ${food.name}`}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          onClick={() => setIsModalOpen(false)}
          style={{ backgroundColor: 'rgba(23, 20, 18, 0.72)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-obsidian text-white px-4 py-3">
                <h5 className="modal-title editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaUtensils className="text-saffron" />
                  {editingFood ? `Edit "${editingFood.name}"` : 'Add New Dish'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsModalOpen(false)}
                />
              </div>

              <form onSubmit={handleSaveFood}>
                <div className="modal-body p-4">
                  {formError && <div className="alert alert-danger py-2 px-3 small mb-3">{formError}</div>}

                  <div className="row g-3">
                    <div className="col-md-8">
                      <label className="form-label small fw-semibold">Dish Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Cuisine *</label>
                      <select
                        name="category"
                        className="form-select"
                        value={formData.category}
                        onChange={handleFormChange}
                      >
                        {categories
                          .filter((c) => c.slug !== 'veg-food' && c.slug !== 'non-veg-food')
                          .map((c) => (
                            <option key={c.id} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Selling Price (₹) *</label>
                      <input
                        type="number"
                        name="price"
                        className="form-control mono-code"
                        value={formData.price}
                        onChange={handleFormChange}
                        min="1"
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Original Price (₹)</label>
                      <input
                        type="number"
                        name="originalPrice"
                        className="form-control mono-code"
                        value={formData.originalPrice}
                        onChange={handleFormChange}
                        min="1"
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Spice Calibration</label>
                      <select
                        name="spiceLevel"
                        className="form-select"
                        value={formData.spiceLevel}
                        onChange={handleFormChange}
                      >
                        <option value="Mild">Mild</option>
                        <option value="Medium">Medium</option>
                        <option value="Fiery">Fiery</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Photo URL * (or select quick preset)</label>
                      <input
                        type="url"
                        name="image"
                        className="form-control mb-2"
                        value={formData.image}
                        onChange={handleFormChange}
                        required
                      />
                      <div className="d-flex flex-wrap gap-1 mb-2">
                        {PRESET_IMAGES.map((preset) => (
                          <button
                            type="button"
                            key={preset.label}
                            onClick={() => setFormData((p) => ({ ...p, image: preset.url }))}
                            className="btn btn-sm btn-outline-secondary py-0 px-2"
                            style={{ fontSize: '0.72rem' }}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                      <div className="p-2 bg-alabaster rounded border border-es d-flex align-items-center gap-2">
                        <SafeImage
                          src={formData.image}
                          alt="Preview"
                          style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '6px' }}
                        />
                        <small className="text-stone">Live photograph preview</small>
                      </div>
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Description *</label>
                      <textarea
                        rows="2"
                        name="description"
                        className="form-control"
                        value={formData.description}
                        onChange={handleFormChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Prep Window</label>
                      <input
                        type="text"
                        name="prepTime"
                        className="form-control"
                        value={formData.prepTime}
                        onChange={handleFormChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Ingredients (comma separated)</label>
                      <input
                        type="text"
                        name="ingredientsStr"
                        className="form-control"
                        value={formData.ingredientsStr}
                        onChange={handleFormChange}
                      />
                    </div>

                    <div className="col-12 pt-2 border-top border-es">
                      <div className="row g-2">
                        <div className="col-sm-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isVeg"
                              id="adminVeg"
                              checked={formData.isVeg}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="adminVeg">
                              Pure Veg
                            </label>
                          </div>
                        </div>
                        <div className="col-sm-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isBestseller"
                              id="adminBest"
                              checked={formData.isBestseller}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="adminBest">
                              Signature
                            </label>
                          </div>
                        </div>
                        <div className="col-sm-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isSpecial"
                              id="adminSpec"
                              checked={formData.isSpecial}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="adminSpec">
                              Today's Special
                            </label>
                          </div>
                        </div>
                        <div className="col-sm-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isChefChoice"
                              id="adminChef"
                              checked={formData.isChefChoice}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="adminChef">
                              Chef Pick
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-footer bg-alabaster px-4 py-3">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-ember">
                    <FaSave /> {editingFood ? 'Update Dish' : 'Publish Dish'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Remove Dish?"
        message={`Are you sure you want to remove "${deleteTarget?.name}" from the menu?`}
        confirmLabel="Delete Dish"
        onConfirm={() => {
          deleteFood(deleteTarget.id);
          showToast({ title: 'Removed Dish', message: deleteTarget.name, type: 'info' });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
