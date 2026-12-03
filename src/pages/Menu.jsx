import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaTimes, 
  FaSortAmountDown, 
  FaStar, 
  FaUndo 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';
import VegBadge from '../components/VegBadge';

export default function Menu() {
  const { foods, categories } = useRestaurant();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const categoryParam = searchParams.get('category') || 'all';
  const dietParam = searchParams.get('diet') || 'all';
  const filterParam = searchParams.get('filter') || 'all';

  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [dietFilter, setDietFilter] = useState(dietParam); // 'all', 'veg', 'non-veg'
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popularity'); // 'popularity', 'price-asc', 'price-desc', 'rating', 'newest'
  const [maxPrice, setMaxPrice] = useState(800);
  const [minRating, setMinRating] = useState(0);
  const [bestsellerOnly, setBestsellerOnly] = useState(filterParam === 'bestseller');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state if URL query params change
  React.useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category'));
    }
    if (searchParams.get('filter') === 'bestseller') {
      setBestsellerOnly(true);
    }
  }, [searchParams]);

  // Reset filters
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setDietFilter('all');
    setSearchTerm('');
    setSortBy('popularity');
    setMaxPrice(800);
    setMinRating(0);
    setBestsellerOnly(false);
    setSearchParams({});
  };

  // Filtered and sorted foods
  const filteredFoods = useMemo(() => {
    return foods.filter(food => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'veg-food' && !food.isVeg) return false;
        if (selectedCategory === 'non-veg-food' && food.isVeg) return false;
        if (food.category !== selectedCategory && food.subCategory !== selectedCategory) return false;
      }

      // Diet filter (Veg / Non-veg)
      if (dietFilter === 'veg' && !food.isVeg) return false;
      if (dietFilter === 'non-veg' && food.isVeg) return false;

      // Price filter
      if (food.price > maxPrice) return false;

      // Rating filter
      if (minRating > 0 && food.rating < minRating) return false;

      // Bestseller filter
      if (bestsellerOnly && !food.isBestseller) return false;

      // Search term
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesName = food.name.toLowerCase().includes(query);
        const matchesDesc = food.description.toLowerCase().includes(query);
        const matchesCategory = food.category.toLowerCase().includes(query);
        const matchesIng = food.ingredients && food.ingredients.some(i => i.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesIng) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      // default: popularity (reviewsCount * rating)
      return (b.reviewsCount * b.rating) - (a.reviewsCount * a.rating);
    });
  }, [foods, selectedCategory, dietFilter, maxPrice, minRating, bestsellerOnly, searchTerm, sortBy]);

  return (
    <div className="py-5">
      <div className="container">
        {/* Page Banner / Header */}
        <div className="text-center max-w-2xl mx-auto mb-4">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">The Grand Selection</span>
          <h1 className="display-5 fw-bold serif-font mt-1">Royal Feast Food Menu</h1>
          <p className="text-muted small">Handcrafted with regal recipes, premium meats, artisanal dairy, and fresh garden herbs.</p>
        </div>

        {/* Top Filter Bar (Search + Quick Diet Tabs + Sort) */}
        <div className="bg-white p-3 rounded-4 shadow-sm border mb-4">
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-lg-5 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control bg-light border-start-0"
                  placeholder="Search by dish name, spice, or cuisine..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    className="btn btn-light border-start-0 text-muted" 
                    onClick={() => setSearchTerm('')}
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
            </div>

            {/* Diet Filter Buttons */}
            <div className="col-lg-4 col-md-6 d-flex align-items-center gap-2">
              <button
                onClick={() => setDietFilter('all')}
                className={`btn btn-sm flex-fill ${dietFilter === 'all' ? 'btn-dark' : 'btn-outline-secondary'}`}
              >
                All Foods
              </button>
              <button
                onClick={() => setDietFilter('veg')}
                className={`btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-1 ${
                  dietFilter === 'veg' ? 'btn-success text-white' : 'btn-outline-success'
                }`}
              >
                <VegBadge isVeg={true} /> Pure Veg
              </button>
              <button
                onClick={() => setDietFilter('non-veg')}
                className={`btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-1 ${
                  dietFilter === 'non-veg' ? 'btn-danger text-white' : 'btn-outline-danger'
                }`}
              >
                <VegBadge isVeg={false} /> Non-Veg
              </button>
            </div>

            {/* Sort & Mobile Filter Toggle */}
            <div className="col-lg-3 col-12 d-flex align-items-center justify-content-between justify-content-lg-end gap-2">
              <button
                className="btn btn-outline-dark d-lg-none d-flex align-items-center gap-2"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              >
                <FaFilter /> Filters
              </button>

              <div className="d-flex align-items-center gap-2 flex-grow-1 flex-lg-grow-0">
                <FaSortAmountDown className="text-muted d-none d-sm-block" />
                <select
                  className="form-select form-select-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ minWidth: '150px' }}
                >
                  <option value="popularity">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated (Stars)</option>
                  <option value="newest">Newest Additions</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area: Sidebar Filters + Products Grid */}
        <div className="row g-4">
          {/* Left Sidebar Filter (Desktop + Mobile Responsive) */}
          <div className={`col-lg-3 ${mobileFilterOpen ? 'd-block' : 'd-none d-lg-block'}`}>
            <div className="bg-white p-4 rounded-4 shadow-sm border sticky-top" style={{ top: '90px' }}>
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                <h5 className="serif-font fw-bold m-0 d-flex align-items-center gap-2">
                  <FaFilter className="text-gold" /> Filter Menu
                </h5>
                <button
                  onClick={handleResetFilters}
                  className="btn btn-sm btn-link text-decoration-none text-muted p-0 small d-flex align-items-center gap-1"
                >
                  <FaUndo size={11} /> Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-4">
                <label className="fw-semibold text-dark small text-uppercase mb-2 d-block">
                  Cuisines & Categories
                </label>
                <div className="d-flex flex-column gap-1" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                      selectedCategory === 'all' ? 'bg-gold fw-bold text-dark' : 'text-muted'
                    }`}
                  >
                    All Categories ({foods.length})
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`btn btn-sm text-start py-1 px-2 rounded-2 ${
                        selectedCategory === cat.slug ? 'bg-gold fw-bold text-dark' : 'text-muted'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="fw-semibold text-dark small text-uppercase">
                    Max Price
                  </label>
                  <span className="fw-bold text-dark">₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  className="form-range"
                  min="100"
                  max="1000"
                  step="20"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
                <div className="d-flex justify-content-between text-muted small">
                  <span>₹100</span>
                  <span>₹1000</span>
                </div>
              </div>

              {/* Minimum Rating */}
              <div className="mb-4">
                <label className="fw-semibold text-dark small text-uppercase mb-2 d-block">
                  Customer Rating
                </label>
                <div className="d-flex flex-column gap-1">
                  {[0, 4.5, 4.0, 3.5].map(rating => (
                    <label key={rating} className="d-flex align-items-center gap-2 cursor-pointer small text-muted">
                      <input
                        type="radio"
                        name="minRating"
                        checked={minRating === rating}
                        onChange={() => setMinRating(rating)}
                      />
                      {rating === 0 ? (
                        'All Ratings'
                      ) : (
                        <span className="d-flex align-items-center gap-1">
                          {rating} <FaStar className="text-warning" size={12} /> & Above
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Bestseller Toggle */}
              <div className="pt-2 border-top">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input cursor-pointer"
                    type="checkbox"
                    id="bestsellerSwitch"
                    checked={bestsellerOnly}
                    onChange={(e) => setBestsellerOnly(e.target.checked)}
                  />
                  <label className="form-check-label small fw-semibold cursor-pointer" htmlFor="bestsellerSwitch">
                    Bestsellers Only
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="col-lg-9">
            {/* Results count bar */}
            <div className="d-flex align-items-center justify-content-between mb-3 text-muted small">
              <span>Showing <strong>{filteredFoods.length}</strong> royal delicacies</span>
              {(selectedCategory !== 'all' || dietFilter !== 'all' || searchTerm || bestsellerOnly || minRating > 0) && (
                <button onClick={handleResetFilters} className="btn btn-sm btn-link p-0 text-decoration-none text-danger">
                  Clear active filters
                </button>
              )}
            </div>

            {filteredFoods.length === 0 ? (
              <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-4">
                <h4 className="serif-font fw-bold text-muted mb-2">No delicacies found</h4>
                <p className="text-muted small mb-3">
                  We could not find any dishes matching your current filter criteria.
                </p>
                <button onClick={handleResetFilters} className="btn btn-royal btn-sm">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {filteredFoods.map(food => (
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
