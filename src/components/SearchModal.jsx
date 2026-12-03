import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaTimes, FaFireAlt } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from './VegBadge';

export default function SearchModal({ isOpen, onClose }) {
  const { foods } = useRestaurant();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const results = searchTerm.trim() === ''
    ? []
    : foods.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.ingredients && item.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase())))
      ).slice(0, 8);

  const popularSearches = ['Mutton Biriyani', 'Butter Chicken', 'Dosa', 'Tandoori', 'Jigarthanda', 'Paneer'];

  return (
    <div 
      className="modal fade show d-block" 
      tabIndex="-1" 
      style={{ backgroundColor: 'rgba(17, 18, 21, 0.85)', backdropFilter: 'blur(6px)', zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content bg-white shadow-lg border-0 overflow-hidden">
          <div className="modal-header border-bottom px-4 py-3 bg-light d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <FaSearch className="text-gold" />
              <h5 className="modal-title m-0 fw-bold serif-font">Search Royal Feast Delicacies</h5>
            </div>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
              aria-label="Close"
            />
          </div>

          <div className="modal-body p-4">
            <div className="input-group input-group-lg mb-3 shadow-sm border rounded overflow-hidden">
              <span className="input-group-text bg-white border-0 text-muted ps-3">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control border-0 ps-2"
                placeholder="Search dishes, ingredients, or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              {searchTerm && (
                <button 
                  className="btn btn-link text-muted border-0 pe-3" 
                  onClick={() => setSearchTerm('')}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Popular quick tags */}
            <div className="mb-4">
              <div className="small text-muted mb-2 d-flex align-items-center gap-1">
                <FaFireAlt className="text-danger" /> Trending Searches:
              </div>
              <div className="d-flex flex-wrap gap-2">
                {popularSearches.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => setSearchTerm(term)}
                    className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                    style={{ fontSize: '0.8rem' }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            {searchTerm.trim() !== '' && (
              <div>
                <h6 className="fw-bold mb-3 text-uppercase small text-muted">
                  Results ({results.length})
                </h6>
                {results.length === 0 ? (
                  <div className="text-center py-4 text-muted">
                    <p className="mb-1">No exquisite dishes found matching "<strong>{searchTerm}</strong>".</p>
                    <small>Try searching for Biriyani, Dosa, Chicken, or Pizza.</small>
                  </div>
                ) : (
                  <div className="list-group list-group-flush border rounded overflow-hidden">
                    {results.map(item => (
                      <Link
                        key={item.id}
                        to={`/food/${item.id}`}
                        onClick={onClose}
                        className="list-group-item list-group-item-action d-flex align-items-center justify-content-between p-3"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }}
                          />
                          <div>
                            <div className="d-flex align-items-center gap-2">
                              <VegBadge isVeg={item.isVeg} />
                              <h6 className="mb-0 fw-bold">{item.name}</h6>
                            </div>
                            <small className="text-muted d-block text-capitalize">
                              {item.category.replace('-', ' ')} • {item.prepTime}
                            </small>
                          </div>
                        </div>
                        <div className="text-end">
                          <span className="fw-bold text-dark fs-6">₹{item.price}</span>
                          {item.originalPrice > item.price && (
                            <small className="text-muted text-decoration-line-through d-block">
                              ₹{item.originalPrice}
                            </small>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="modal-footer bg-light px-4 py-2 justify-content-between">
            <small className="text-muted">Press ESC or click outside to dismiss</small>
            <Link to="/menu" onClick={onClose} className="btn btn-sm btn-royal">
              Browse All Foods
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
