import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FaSearch,
  FaFilter,
  FaTimes,
  FaSortAmountDown,
  FaStar,
  FaUndo,
  FaFire
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';
import VegBadge from '../components/VegBadge';

export default function Menu() {
  const { foods, categories, getCategoryItemCount } = useRestaurant();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [dietFilter, setDietFilter] = useState(searchParams.get('diet') || 'all');
  const [collectionFilter, setCollectionFilter] = useState(searchParams.get('filter') || 'all');
  const [spiceFilter, setSpiceFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [maxPrice, setMaxPrice] = useState(900);
  const [minRating, setMinRating] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Correctly synchronize ALL query parameters on navigation
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setDietFilter(searchParams.get('diet') || 'all');
    setCollectionFilter(searchParams.get('filter') || 'all');
  }, [searchParams]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setDietFilter('all');
    setCollectionFilter('all');
    setSpiceFilter('all');
    setSearchTerm('');
    setSortBy('popularity');
    setMaxPrice(900);
    setMinRating(0);
    setSearchParams({});
  };

  const filteredFoods = useMemo(() => {
    return foods
      .filter((food) => {
        if (selectedCategory !== 'all') {
          if (selectedCategory === 'veg-food' && !food.isVeg) return false;
          if (selectedCategory === 'non-veg-food' && food.isVeg) return false;
          if (
            selectedCategory !== 'veg-food' &&
            selectedCategory !== 'non-veg-food' &&
            food.category !== selectedCategory &&
            food.subCategory !== selectedCategory
          ) {
            return false;
          }
        }

        if (dietFilter === 'veg' && !food.isVeg) return false;
        if (dietFilter === 'non-veg' && food.isVeg) return false;

        if (collectionFilter === 'bestseller' && !food.isBestseller) return false;
        if (collectionFilter === 'special' && !food.isSpecial) return false;
        if (collectionFilter === 'chef' && !food.isChefChoice) return false;

        if (spiceFilter !== 'all' && food.spiceLevel !== spiceFilter) return false;

        if (food.price > maxPrice) return false;
        if (minRating > 0 && food.rating < minRating) return false;

        if (searchTerm.trim() !== '') {
          const query = searchTerm.toLowerCase();
          const matchesName = food.name.toLowerCase().includes(query);
          const matchesDesc = food.description.toLowerCase().includes(query);
          const matchesCategory = food.category.toLowerCase().includes(query);
          const matchesIng =
            food.ingredients && food.ingredients.some((i) => i.toLowerCase().includes(query));
          if (!matchesName && !matchesDesc && !matchesCategory && !matchesIng) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return b.id.localeCompare(a.id);
        return (b.reviewsCount + 1) * b.rating - (a.reviewsCount + 1) * a.rating;
      });
  }, [
    foods,
    selectedCategory,
    dietFilter,
    collectionFilter,
    spiceFilter,
    maxPrice,
    minRating,
    searchTerm,
    sortBy
  ]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    dietFilter !== 'all' ||
    collectionFilter !== 'all' ||
    spiceFilter !== 'all' ||
    searchTerm !== '' ||
    minRating > 0 ||
    maxPrice < 900;

  return (
    <div className="py-5">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '640px' }}>
          <span className="es-eyebrow mb-1">Curated Kitchen Menu</span>
          <h1 className="display-5 fw-bold editorial-serif mt-1">Ember &amp; Saffron Menu</h1>
          <p className="text-stone small">
            Filter by cuisine, spice intensity, dietary preference, or rating to build your ideal table.
          </p>
        </div>

        {/* Top Filter Control Bar */}
        <div className="es-card p-3 mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-alabaster border-end-0 border-es">
                  <FaSearch className="text-stone" />
                </span>
                <input
                  type="text"
                  className="form-control bg-alabaster border-start-0 border-es"
                  placeholder="Search dish, spice, or ingredient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="btn btn-light border-start-0 text-stone"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
            </div>

            <div className="col-lg-4 col-md-6 d-flex align-items-center gap-2">
              <button
                type="button"
                onClick={() => setDietFilter('all')}
                className={`btn btn-sm flex-fill ${dietFilter === 'all' ? 'btn-obsidian' : 'btn-outline-secondary'}`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('veg')}
                className={`btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-1 ${
                  dietFilter === 'veg' ? 'btn-success text-white' : 'btn-outline-success'
                }`}
              >
                <VegBadge isVeg={true} /> Pure Veg
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('non-veg')}
                className={`btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-1 ${
                  dietFilter === 'non-veg' ? 'btn-danger text-white' : 'btn-outline-danger'
                }`}
              >
                <VegBadge isVeg={false} /> Non-Veg
              </button>
            </div>

            <div className="col-lg-3 col-12 d-flex align-items-center justify-content-between justify-content-lg-end gap-2">
              <button
                type="button"
                className="btn btn-outline-dark btn-sm d-lg-none d-flex align-items-center gap-2"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              >
                <FaFilter /> Filters
              </button>

              <div className="d-flex align-items-center gap-2 flex-grow-1 flex-lg-grow-0">
                <FaSortAmountDown className="text-stone d-none d-sm-block" />
                <select
                  className="form-select form-select-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ minWidth: '165px' }}
                >
                  <option value="popularity">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest Creations</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Sidebar Filters */}
          <aside className={`col-lg-3 ${mobileFilterOpen ? 'd-block' : 'd-none d-lg-block'}`}>
            <div className="es-card p-4 sticky-top" style={{ top: '100px' }}>
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom border-es">
                <h5 className="editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaFilter className="text-terracotta" size={14} /> Refine Menu
                </h5>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn btn-sm btn-link text-decoration-none text-stone p-0 small d-flex align-items-center gap-1"
                >
                  <FaUndo size={10} /> Reset
                </button>
              </div>

              {/* Collection Filter */}
              <div className="mb-4">
                <label className="fw-bold text-dark small text-uppercase mb-2 d-block">
                  Curated Collections
                </label>
                <div className="d-flex flex-wrap gap-1">
                  {[
                    { id: 'all', label: 'Everything' },
                    { id: 'bestseller', label: 'Signature' },
                    { id: 'special', label: "Today's Special" },
                    { id: 'chef', label: "Chef's Picks" }
                  ].map((col) => (
                    <button
                      type="button"
                      key={col.id}
                      onClick={() => setCollectionFilter(col.id)}
                      className={`btn btn-sm rounded-pill px-2 py-1 ${
                        collectionFilter === col.id ? 'btn-ember' : 'btn-outline-secondary'
                      }`}
                      style={{ fontSize: '0.75rem' }}
                    >
                      {col.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cuisine Categories */}
              <div className="mb-4">
                <label className="fw-bold text-dark small text-uppercase mb-2 d-block">
                  Cuisines
                </label>
                <div className="d-flex flex-column gap-1" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                      selectedCategory === 'all' ? 'bg-terracotta-soft fw-bold' : 'text-stone'
                    }`}
                  >
                    All Cuisines ({foods.length})
                  </button>
                  {categories.map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`btn btn-sm text-start py-1 px-2 rounded-2 d-flex justify-content-between ${
                        selectedCategory === cat.slug ? 'bg-terracotta-soft fw-bold' : 'text-stone'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="small opacity-75">{getCategoryItemCount(cat.slug)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice Intensity Filter */}
              <div className="mb-4">
                <label className="fw-bold text-dark small text-uppercase mb-2 d-block">
                  <FaFire className="text-terracotta me-1" /> Spice Level
                </label>
                <div className="d-flex gap-1">
                  {['all', 'Mild', 'Medium', 'Fiery'].map((lvl) => (
                    <button
                      type="button"
                      key={lvl}
                      onClick={() => setSpiceFilter(lvl)}
                      className={`btn btn-sm flex-fill ${
                        spiceFilter === lvl ? 'btn-obsidian' : 'btn-outline-secondary'
                      }`}
                      style={{ fontSize: '0.74rem' }}
                    >
                      {lvl === 'all' ? 'Any' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price Slider */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="fw-bold text-dark small text-uppercase">Max Price</label>
                  <span className="fw-bold text-dark mono-code">₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  className="form-range"
                  min="150"
                  max="900"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
                <div className="d-flex justify-content-between text-stone small mono-code">
                  <span>₹150</span>
                  <span>₹900</span>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="fw-bold text-dark small text-uppercase mb-2 d-block">
                  Minimum Rating
                </label>
                <div className="d-flex flex-column gap-1">
                  {[0, 4.8, 4.5, 4.0].map((rating) => (
                    <label
                      key={rating}
                      className="d-flex align-items-center gap-2 small text-stone"
                      style={{ cursor: 'pointer' }}
                    >
                      <input
                        type="radio"
                        name="minRating"
                        checked={minRating === rating}
                        onChange={() => setMinRating(rating)}
                      />
                      {rating === 0 ? (
                        'All Ratings'
                      ) : (
                        <span className="d-inline-flex align-items-center gap-1">
                          {rating} <FaStar className="text-brass" size={11} /> &amp; Above
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Food Results Grid */}
          <div className="col-lg-9">
            <div className="d-flex align-items-center justify-content-between mb-3 text-stone small">
              <span>
                Showing <strong>{filteredFoods.length}</strong> kitchen creations
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn btn-sm btn-link p-0 text-decoration-none text-terracotta fw-semibold"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {filteredFoods.length === 0 ? (
              <div className="es-card text-center py-5 p-4">
                <h4 className="editorial-serif fw-bold text-stone mb-2">No matching plates</h4>
                <p className="text-stone small mb-3">
                  Try widening your price ceiling or resetting cuisine filters.
                </p>
                <button type="button" onClick={handleResetFilters} className="btn btn-ember btn-sm">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {filteredFoods.map((food) => (
                  <div key={food.id} className="col">
                    <FoodCard food={food} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
