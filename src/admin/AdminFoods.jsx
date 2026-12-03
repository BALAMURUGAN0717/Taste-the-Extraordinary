import React, { useState } from 'react';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch, 
  FaTimes, 
  FaSave, 
  FaUtensils, 
  FaCheck, 
  FaFire 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';

export default function AdminFoods() {
  const { foods, categories, addFood, updateFood, deleteFood } = useRestaurant();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'biriyani',
    subCategory: 'non-veg-food',
    price: 350,
    originalPrice: 420,
    isVeg: false,
    isBestseller: false,
    isSpecial: false,
    isChefChoice: false,
    prepTime: '20-25 mins',
    calories: '550 kcal',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    description: '',
    ingredientsStr: 'Fresh Spices, Pure Ghee, Aged Rice'
  });

  const [formError, setFormError] = useState('');

  const openAddModal = () => {
    setEditingFood(null);
    setFormData({
      name: '',
      category: 'biriyani',
      subCategory: 'non-veg-food',
      price: 350,
      originalPrice: 420,
      isVeg: false,
      isBestseller: false,
      isSpecial: false,
      isChefChoice: false,
      prepTime: '20-25 mins',
      calories: '550 kcal',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
      description: 'Slow-cooked in royal brass handi with stone-ground Chettinad spices.',
      ingredientsStr: 'Fresh Spices, Pure Ghee, Aged Basmati Rice'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (food) => {
    setEditingFood(food);
    setFormData({
      name: food.name,
      category: food.category,
      subCategory: food.subCategory || (food.isVeg ? 'veg-food' : 'non-veg-food'),
      price: food.price,
      originalPrice: food.originalPrice || food.price,
      isVeg: food.isVeg,
      isBestseller: !!food.isBestseller,
      isSpecial: !!food.isSpecial,
      isChefChoice: !!food.isChefChoice,
      prepTime: food.prepTime || '20-25 mins',
      calories: food.calories || '500 kcal',
      image: food.image,
      description: food.description,
      ingredientsStr: food.ingredients ? food.ingredients.join(', ') : ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveFood = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.image.trim()) {
      setFormError('Please fill in dish name, price, and image URL.');
      return;
    }

    const ingredients = formData.ingredientsStr
      ? formData.ingredientsStr.split(',').map(i => i.trim()).filter(Boolean)
      : [];

    const payload = {
      ...formData,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice || formData.price),
      ingredients
    };

    if (editingFood) {
      updateFood(editingFood.id, payload);
    } else {
      addFood(payload);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to remove "${name}" from the menu?`)) {
      deleteFood(id);
    }
  };

  // Filter foods
  const filteredFoods = foods.filter(food => {
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
    const matchesDiet = dietFilter === 'all' || (dietFilter === 'veg' ? food.isVeg : !food.isVeg);
    const matchesSearch = searchTerm.trim() === '' || 
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesDiet && matchesSearch;
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Culinary Food Management</h2>
          <p className="text-muted small m-0 mt-1">Add, update prices, discounts, and culinary statuses of all menu items.</p>
        </div>
        <button onClick={openAddModal} className="btn btn-royal mt-3 mt-md-0 d-flex align-items-center gap-2">
          <FaPlus /> Add New Royal Dish
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control bg-light border-start-0"
                placeholder="Search food by title or category..."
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
              {categories.map(c => (
                <option key={c.id} value={c.slug}>{c.name}</option>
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
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
            </select>
          </div>
        </div>
      </div>

      {/* Foods Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="table-light small text-uppercase text-muted">
              <tr>
                <th style={{ minWidth: '220px' }}>Dish Details</th>
                <th>Category</th>
                <th>Diet</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Rating</th>
                <th>Badges</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFoods.map(food => (
                <tr key={food.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="rounded-3 object-fit-cover shadow-sm"
                        style={{ width: '48px', height: '48px' }}
                      />
                      <div>
                        <strong className="text-dark small d-block">{food.name}</strong>
                        <small className="text-muted text-truncate d-block" style={{ maxWidth: '200px' }}>
                          {food.prepTime} • {food.calories || '500 kcal'}
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="badge bg-light text-secondary border text-capitalize">
                      {food.category.replace('-', ' ')}
                    </span>
                  </td>

                  <td>
                    <VegBadge isVeg={food.isVeg} showText={true} />
                  </td>

                  <td>
                    <strong className="text-dark">₹{food.price}</strong>
                    {food.originalPrice > food.price && (
                      <small className="text-muted text-decoration-line-through d-block">
                        ₹{food.originalPrice}
                      </small>
                    )}
                  </td>

                  <td>
                    {food.discountPercent > 0 ? (
                      <span className="badge bg-danger">{food.discountPercent}% OFF</span>
                    ) : (
                      <span className="text-muted small">—</span>
                    )}
                  </td>

                  <td>
                    <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={11} />
                  </td>

                  <td>
                    <div className="d-flex flex-wrap gap-1">
                      {food.isBestseller && <span className="badge-bestseller">Bestseller</span>}
                      {food.isSpecial && <span className="badge bg-info-subtle text-info border">Special</span>}
                    </div>
                  </td>

                  <td className="text-end">
                    <div className="btn-group btn-group-sm">
                      <button
                        onClick={() => openEditModal(food)}
                        className="btn btn-outline-secondary"
                        title="Edit dish"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(food.id, food.name)}
                        className="btn btn-outline-danger"
                        title="Delete dish"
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

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div 
          className="modal fade show d-block" 
          tabIndex="-1" 
          style={{ backgroundColor: 'rgba(17, 18, 21, 0.75)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-charcoal text-white px-4 py-3">
                <h5 className="modal-title serif-font fw-bold m-0 d-flex align-items-center gap-2">
                  <FaUtensils className="text-gold" />
                  {editingFood ? `Edit "${editingFood.name}"` : 'Add New Royal Dish'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsModalOpen(false)}
                />
              </div>

              <form onSubmit={handleSaveFood}>
                <div className="modal-body p-4">
                  {formError && (
                    <div className="alert alert-danger py-2 px-3 small mb-3">{formError}</div>
                  )}

                  <div className="row g-3">
                    <div className="col-md-8">
                      <label className="form-label small fw-semibold">Dish Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="e.g. Malabar Prawns Roast"
                        required
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Category *</label>
                      <select
                        name="category"
                        className="form-select"
                        value={formData.category}
                        onChange={handleFormChange}
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.slug}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Discounted Price (₹) *</label>
                      <input
                        type="number"
                        name="price"
                        className="form-control"
                        value={formData.price}
                        onChange={handleFormChange}
                        min="1"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Original Price (₹)</label>
                      <input
                        type="number"
                        name="originalPrice"
                        className="form-control"
                        value={formData.originalPrice}
                        onChange={handleFormChange}
                        min="1"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Image URL *</label>
                      <input
                        type="url"
                        name="image"
                        className="form-control"
                        value={formData.image}
                        onChange={handleFormChange}
                        placeholder="https://images.unsplash.com/..."
                        required
                      />
                      {formData.image && (
                        <div className="mt-2 p-2 bg-light rounded border d-flex align-items-center gap-2">
                          <img
                            src={formData.image}
                            alt="Preview"
                            style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }}
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80'; }}
                          />
                          <small className="text-muted">Live Image Preview</small>
                        </div>
                      )}
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Description *</label>
                      <textarea
                        rows="2"
                        name="description"
                        className="form-control"
                        value={formData.description}
                        onChange={handleFormChange}
                        placeholder="Describe culinary preparation, flavor profile..."
                      ></textarea>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Preparation Time</label>
                      <input
                        type="text"
                        name="prepTime"
                        className="form-control"
                        value={formData.prepTime}
                        onChange={handleFormChange}
                        placeholder="e.g. 20-25 mins"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Key Ingredients (comma separated)</label>
                      <input
                        type="text"
                        name="ingredientsStr"
                        className="form-control"
                        value={formData.ingredientsStr}
                        onChange={handleFormChange}
                        placeholder="e.g. Prawns, Curry Leaves, Ghee"
                      />
                    </div>

                    <div className="col-12 pt-2 border-top">
                      <div className="row g-2">
                        <div className="col-sm-6 col-md-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isVeg"
                              id="isVegCheck"
                              checked={formData.isVeg}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="isVegCheck">
                              Pure Vegetarian
                            </label>
                          </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isBestseller"
                              id="isBestsellerCheck"
                              checked={formData.isBestseller}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="isBestsellerCheck">
                              Mark Bestseller
                            </label>
                          </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isSpecial"
                              id="isSpecialCheck"
                              checked={formData.isSpecial}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="isSpecialCheck">
                              Today's Special
                            </label>
                          </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="isChefChoice"
                              id="isChefChoiceCheck"
                              checked={formData.isChefChoice}
                              onChange={handleFormChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="isChefChoiceCheck">
                              Chef's Choice
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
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
                    <FaSave /> {editingFood ? 'Save Dish Updates' : 'Add Dish to Menu'}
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
