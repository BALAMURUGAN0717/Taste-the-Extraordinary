import React, { useState } from 'react';
import { FaStar, FaTrash, FaSearch, FaCheckCircle } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import RatingStars from '../components/RatingStars';

export default function AdminReviews() {
  const { reviews, foods, deleteReview } = useRestaurant();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = reviews.filter(rev => {
    const q = searchTerm.toLowerCase();
    const food = foods.find(f => f.id === rev.foodId);
    return rev.customerName.toLowerCase().includes(q) ||
      rev.comment.toLowerCase().includes(q) ||
      (food && food.name.toLowerCase().includes(q));
  });

  const handleDelete = (id, author) => {
    if (window.confirm(`Delete review from ${author}?`)) {
      deleteReview(id);
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="serif-font fw-bold m-0 text-dark">Patron Reviews & Ratings</h2>
          <p className="text-muted small m-0 mt-1">Review feedback, verify diner comments, and moderate customer testimonials.</p>
        </div>
        <span className="badge bg-gold text-dark fs-6 px-3 py-2 fw-semibold">
          {reviews.length} Verified Reviews
        </span>
      </div>

      <div className="admin-card p-3 mb-4">
        <div className="input-group" style={{ maxWidth: '400px' }}>
          <span className="input-group-text bg-light border-end-0">
            <FaSearch className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0"
            placeholder="Search reviews by dish or customer name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-card p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="table-light small text-uppercase text-muted">
              <tr>
                <th>Delicacy</th>
                <th>Customer</th>
                <th>Rating</th>
                <th>Feedback Notes</th>
                <th>Date</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(rev => {
                const food = foods.find(f => f.id === rev.foodId);
                return (
                  <tr key={rev.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        {food && (
                          <img
                            src={food.image}
                            alt={food.name}
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        )}
                        <div>
                          <strong className="text-dark small d-block">{food ? food.name : 'Royal Special'}</strong>
                          <small className="text-muted text-capitalize">{food ? food.category.replace('-', ' ') : 'General'}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong className="text-dark small d-block">{rev.customerName}</strong>
                      {rev.verifiedPurchase && (
                        <span className="badge bg-success-subtle text-success small">✓ Verified Diner</span>
                      )}
                    </td>

                    <td>
                      <RatingStars rating={rev.rating} reviewCount={null} size={12} />
                    </td>

                    <td>
                      <p className="small text-dark mb-0" style={{ maxWidth: '340px' }}>
                        "{rev.comment}"
                      </p>
                    </td>

                    <td className="small text-muted">
                      {rev.date}
                    </td>

                    <td className="text-end">
                      <button
                        onClick={() => handleDelete(rev.id, rev.customerName)}
                        className="btn btn-sm btn-outline-danger"
                        title="Delete review"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
