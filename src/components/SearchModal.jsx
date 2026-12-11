import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaTimes, FaFireAlt } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from './VegBadge';
import SafeImage from './SafeImage';

export default function SearchModal({ isOpen, onClose }) {
  const { foods } = useRestaurant();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const query = searchTerm.trim().toLowerCase();
  const results =
    query === ''
      ? []
      : foods
          .filter(
            (item) =>
              item.name.toLowerCase().includes(query) ||
              item.category.toLowerCase().includes(query) ||
              item.description.toLowerCase().includes(query) ||
              (item.ingredients && item.ingredients.some((ing) => ing.toLowerCase().includes(query)))
          )
          .slice(0, 8);

  const popularSearches = [
    'Mutton Dum Biriyani',
    'Murgh Makhani',
    'Ghee & Podi Dosa',
    'Truffle Pizza',
    'Jigarthanda',
    'Paneer'
  ];

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(23, 20, 18, 0.72)', backdropFilter: 'blur(6px)', zIndex: 1065 }}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-white shadow-lg border-0 overflow-hidden rounded-4">
          <div className="modal-header border-bottom border-es px-4 py-3 bg-alabaster d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <FaSearch className="text-terracotta" />
              <h5 className="modal-title m-0 fw-bold editorial-serif">
                Search Ember &amp; Saffron Kitchen
              </h5>
            </div>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close" />
          </div>

          <div className="modal-body p-4">
            <div className="input-group input-group-lg mb-3 shadow-xs border border-es rounded-3 overflow-hidden">
              <span className="input-group-text bg-white border-0 text-stone ps-3">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control border-0 ps-2"
                placeholder="Search dishes, heritage spices, or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              {searchTerm && (
                <button
                  type="button"
                  className="btn btn-link text-stone border-0 pe-3"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="mb-4">
              <div className="small text-stone mb-2 d-flex align-items-center gap-1">
                <FaFireAlt className="text-terracotta" /> Popular Searches:
              </div>
              <div className="d-flex flex-wrap gap-2">
                {popularSearches.map((term, i) => (
                  <button
                    type="button"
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

            {query !== '' && (
              <div>
                <h6 className="fw-bold mb-3 text-uppercase small text-stone">
                  Matching Dishes ({results.length})
                </h6>
                {results.length === 0 ? (
                  <div className="text-center py-4 text-stone">
                    <p className="mb-1">
                      No dishes matched "<strong>{searchTerm}</strong>".
                    </p>
                    <small>Try Biriyani, Dosa, Truffle, Paneer, or Noodles.</small>
                  </div>
                ) : (
                  <div className="list-group list-group-flush border border-es rounded-3 overflow-hidden">
                    {results.map((item) => (
                      <Link
                        key={item.id}
                        to={`/food/${item.id}`}
                        onClick={onClose}
                        className="list-group-item list-group-item-action d-flex align-items-center justify-content-between p-3"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }}
                          />
                          <div>
                            <div className="d-flex align-items-center gap-2">
                              <VegBadge isVeg={item.isVeg} />
                              <h6 className="mb-0 fw-bold">{item.name}</h6>
                            </div>
                            <small className="text-stone d-block text-capitalize">
                              {item.category.replace('-', ' ')} • {item.prepTime}
                            </small>
                          </div>
                        </div>
                        <div className="text-end">
                          <span className="fw-bold text-dark fs-6 mono-code">₹{item.price}</span>
                          {item.originalPrice > item.price && (
                            <small className="text-stone text-decoration-line-through d-block mono-code">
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

          <div className="modal-footer bg-alabaster px-4 py-2 justify-content-between border-top border-es">
            <small className="text-stone">Press ESC or click outside to dismiss</small>
            <Link to="/menu" onClick={onClose} className="btn btn-sm btn-ember">
              Browse Full Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
