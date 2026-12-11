import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaUtensils, FaSearch } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';
import SafeImage from '../components/SafeImage';

export default function Categories() {
  const { categories, foods, getCategoryItemCount } = useRestaurant();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSelected = searchParams.get('select') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialSelected);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const param = searchParams.get('select');
    if (param) setSelectedCategory(param);
  }, [searchParams]);

  const handleSelectCategory = (slug) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ select: slug });
    }
  };

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'veg-food'
          ? food.isVeg
          : selectedCategory === 'non-veg-food'
            ? !food.isVeg
            : food.category === selectedCategory || food.subCategory === selectedCategory;

    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      food.name.toLowerCase().includes(query) ||
      food.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
          <span className="es-eyebrow mb-2">Culinary Kingdoms</span>
          <h1 className="display-5 fw-bold editorial-serif mt-1">All 13 Kitchen Cuisines</h1>
          <p className="text-stone">
            Select any cuisine below to browse authentic copper-handi specialties, wood-fired pies,
            or artisanal coolers.
          </p>
        </div>

        {/* Categories Tile Grid */}
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3 mb-5">
          <div className="col">
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className={`es-category-tile w-100 ${selectedCategory === 'all' ? 'selected' : ''}`}
            >
              <div className="es-category-thumb d-flex align-items-center justify-content-center bg-obsidian text-saffron">
                <FaUtensils size={24} />
              </div>
              <h6 className="editorial-serif fw-bold mb-1 fs-5">All Cuisines</h6>
              <small className="text-stone">{foods.length} Dishes</small>
            </button>
          </div>

          {categories.map((cat) => {
            const count = getCategoryItemCount(cat.slug);
            const isSelected = selectedCategory === cat.slug;
            return (
              <div key={cat.id} className="col">
                <button
                  type="button"
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`es-category-tile w-100 ${isSelected ? 'selected' : ''}`}
                >
                  <div className="es-category-thumb">
                    <SafeImage src={cat.image} alt={cat.name} />
                  </div>
                  <h6 className="editorial-serif fw-bold mb-1 fs-5 text-truncate w-100">
                    {cat.name}
                  </h6>
                  <small className="text-stone">{count} Dishes</small>
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Category Banner & Filter */}
        <div className="es-card p-4 mb-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2">
                <h2 className="editorial-serif fw-bold m-0 text-capitalize">
                  {selectedCategory === 'all'
                    ? 'Complete Culinary Collection'
                    : activeCategoryObj?.name || selectedCategory.replace('-', ' ')}
                </h2>
                <span className="badge bg-brass-soft fw-bold">
                  {filteredFoods.length} Available
                </span>
              </div>
              {activeCategoryObj && (
                <p className="text-stone small m-0 mt-1">{activeCategoryObj.description}</p>
              )}
            </div>

            <div className="input-group" style={{ maxWidth: '310px' }}>
              <span className="input-group-text bg-alabaster border-end-0 border-es">
                <FaSearch className="text-stone" />
              </span>
              <input
                type="text"
                className="form-control bg-alabaster border-start-0 border-es"
                placeholder="Filter dishes in this cuisine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Dishes Grid */}
        {filteredFoods.length === 0 ? (
          <div className="es-card text-center py-5 p-4">
            <h4 className="editorial-serif fw-bold text-stone">No dishes matched this filter</h4>
            <p className="text-stone small">Try another search term or view all cuisines.</p>
            <button
              type="button"
              onClick={() => {
                handleSelectCategory('all');
                setSearchTerm('');
              }}
              className="btn btn-sm btn-ember mt-2"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredFoods.map((food) => (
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
