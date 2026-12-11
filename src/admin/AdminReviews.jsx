import React, { useState } from 'react';
import { FaTrash, FaSearch } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import RatingStars from '../components/RatingStars';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminReviews() {
  const { reviews, foods, deleteReview } = useRestaurant();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = reviews.filter((rev) => {
    const q = searchTerm.toLowerCase();
    const food = foods.find((f) => f.id === rev.foodId);
    return (
      rev.customerName.toLowerCase().includes(q) ||
      rev.comment.toLowerCase().includes(q) ||
      (food && food.name.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Guest Feedback</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Tasting Reviews</h2>
        </div>
        <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mono-code mt-2 mt-md-0">
          {reviews.length} Reviews
        </span>
      </div>

      <div className="es-admin-panel p-3 mb-4">
        <div className="input-group" style={{ maxWidth: '420px' }}>
          <span className="input-group-text bg-alabaster border-end-0 border-es">
            <FaSearch className="text-stone" />
          </span>
          <input
            type="text"
            className="form-control bg-alabaster border-start-0 border-es"
            placeholder="Search reviews by dish or guest..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="es-admin-panel p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="bg-linen small text-uppercase text-stone">
              <tr>
                <th className="ps-4">Dish</th>
                <th>Guest</th>
                <th>Rating</th>
                <th>Notes</th>
                <th>Date</th>
                <th className="text-end pe-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rev) => {
                const food = foods.find((f) => f.id === rev.foodId);
                return (
                  <tr key={rev.id}>
                    <td className="ps-4">
                      <div className="d-flex align-items-center gap-2">
                        {food && (
                          <SafeImage
                            src={food.image}
                            alt={food.name}
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        )}
                        <div>
                          <strong className="text-dark small d-block">{food ? food.name : 'Dish'}</strong>
                          <small className="text-stone text-capitalize">
                            {food ? food.category.replace('-', ' ') : 'General'}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong className="text-dark small d-block">{rev.customerName}</strong>
                      {rev.verifiedPurchase && <span className="badge bg-sage-soft">✓ Verified</span>}
                    </td>
                    <td>
                      <RatingStars rating={rev.rating} reviewCount={null} size={12} />
                    </td>
                    <td>
                      <p className="small text-dark mb-0" style={{ maxWidth: '340px' }}>
                        "{rev.comment}"
                      </p>
                    </td>
                    <td className="small text-stone mono-code">{rev.date}</td>
                    <td className="text-end pe-4">
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(rev)}
                        className="btn btn-sm btn-outline-danger"
                        aria-label="Delete review"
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

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Review?"
        message={`Remove review written by ${deleteTarget?.customerName}? Dish average rating will recalculate automatically.`}
        confirmLabel="Delete Review"
        onConfirm={() => {
          deleteReview(deleteTarget.id);
          showToast({ title: 'Review Removed', message: 'Dish rating updated.', type: 'info' });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
