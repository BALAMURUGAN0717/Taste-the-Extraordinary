import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaUtensils, FaArrowRight, FaSearch } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';

export default function Categories() {
  const { categories, foods } = useRestaurant();
  const [searchParams] = useSearchParams();
  const initialSelected = searchParams.get('select') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialSelected);
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate live item count for each category
  const getCategoryCount = (slug) => {
    if (slug === 'veg-food') {
      return foods.filter(f => f.isVeg).length;
    }
    if (slug === 'non-veg-food') {
      return foods.filter(f => !f.isVeg).length;
    }
    return foods.filter(f => f.category === slug || f.subCategory === slug).length;
  };

  // Filter foods by selected category
  const filteredFoods = foods.filter(food => {
    const matchesCategory = selectedCategory === 'all'
      ? true
      : selectedCategory === 'veg-food'
        ? food.isVeg
        : selectedCategory === 'non-veg-food'
          ? !food.isVeg
          : food.category === selectedCategory || food.subCategory === selectedCategory;

    const matchesSearch = searchTerm.trim() === ''
      ? true
      : food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const activeCategoryObj = categories.find(c => c.slug === selectedCategory);

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Culinary Kingdoms</span>
          <h1 className="display-5 fw-bold serif-font mt-1">Food Cuisines & Categories</h1>
          <p className="text-muted">Explore our curated gastronomy collections from traditional slow-cooked dum biriyanis to artisanal stone-oven pizzas.</p>
        </div>

        {/* Categories Grid (Top Navigation Cards) */}
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3 mb-5">
          {/* "All" button card */}
          <div className="col">
            <div
              onClick={() => setSelectedCategory('all')}
              className={`category-card cursor-pointer ${selectedCategory === 'all' ? 'border-warning shadow bg-light' : ''}`}
              style={{ cursor: 'pointer' }}
            >
              <div 
                className="category-img-box d-flex align-items-center justify-content-center bg-dark text-gold"
                style={{ fontSize: '1.8rem' }}
              >
                <FaUtensils />
              </div>
              <h6 className="fw-bold mb-1 serif-font">All Cuisines</h6>
              <small className="text-muted">{foods.length} Dishes</small>
            </div>
          </div>

          {categories.map((cat) => {
            const count = getCategoryCount(cat.slug);
            const isSelected = selectedCategory === cat.slug;
            return (
              <div key={cat.id} className="col">
                <div
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`category-card cursor-pointer ${isSelected ? 'border-warning shadow bg-light' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="category-img-box">
                    <img src={cat.image} alt={cat.name} className="category-img" loading="lazy" />
                  </div>
                  <h6 className="fw-bold mb-1 serif-font text-truncate w-100">{cat.name}</h6>
                  <small className="text-muted">{count} Dishes</small>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Category Header & Search */}
        <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <div className="d-flex align-items-center gap-2">
                <h3 className="serif-font fw-bold m-0 text-capitalize">
                  {selectedCategory === 'all' ? 'All Curated Delicacies' : activeCategoryObj?.name || selectedCategory.replace('-', ' ')}
                </h3>
                <span className="badge bg-gold text-dark fw-bold">
                  {filteredFoods.length} Items Available
                </span>
              </div>
              {activeCategoryObj && (
                <p className="text-muted small m-0 mt-1">{activeCategoryObj.description}</p>
              )}
            </div>

            {/* Quick search inside category */}
            <div className="input-group" style={{ maxWidth: '300px' }}>
              <span className="input-group-text bg-light border-end-0">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control bg-light border-start-0"
                placeholder="Search in this category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Category Food List */}
        {filteredFoods.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
            <h5 className="serif-font fw-bold text-muted">No dishes found in this category</h5>
            <p className="text-muted small">Try searching another dish or reset to view all items.</p>
            <button onClick={() => { setSelectedCategory('all'); setSearchTerm(''); }} className="btn btn-sm btn-royal mt-2">
              Show All Foods
            </button>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredFoods.map(food => (
              <div key={food.id} className="col">
                <FoodCard food={food} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
