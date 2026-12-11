import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaTrash, FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';

export default function Wishlist() {
  const { wishlistItems, wishlistCount, removeFromWishlist, moveToCart, clearWishlist } =
    useWishlist();
  const { showToast } = useToast();
  const [confirmClear, setConfirmClear] = useState(false);

  if (wishlistCount === 0) {
    return (
      <div className="py-5">
        <div className="container py-5 text-center">
          <div className="mx-auto es-card p-5" style={{ maxWidth: '520px' }}>
            <div
              className="d-inline-flex p-4 rounded-circle bg-terracotta-soft mb-4"
              style={{ fontSize: '2.5rem' }}
            >
              <FaHeart />
            </div>
            <h2 className="editorial-serif fw-bold mb-2">Your Saved Plates List is Empty</h2>
            <p className="text-stone small mb-4">
              Tap the heart button on any dish to bookmark your favorites for future cravings.
            </p>
            <Link to="/menu" className="btn btn-ember px-4 py-2">
              Explore Menu <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <span className="es-eyebrow mb-1">Personal Bookmarks</span>
            <h1 className="editorial-serif display-6 fw-bold m-0">Saved Plates ({wishlistCount})</h1>
          </div>
          <div className="d-flex align-items-center gap-2 mt-3 mt-md-0">
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="btn btn-sm btn-outline-danger"
            >
              Clear All
            </button>
            <Link to="/menu" className="btn btn-sm btn-ember">
              Continue Browsing
            </Link>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {wishlistItems.map((food) => (
            <div key={food.id} className="col">
              <div className="es-dish-card h-100">
                <div className="position-relative bg-linen" style={{ height: '195px' }}>
                  <SafeImage src={food.image} alt={food.name} className="w-100 h-100 object-fit-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      removeFromWishlist(food.id);
                      showToast({ title: 'Removed', message: food.name, type: 'info' });
                    }}
                    className="btn btn-sm btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm text-danger p-2"
                    aria-label="Remove from wishlist"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>

                <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-1">
                      <VegBadge isVeg={food.isVeg} />
                      <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={11} />
                    </div>
                    <Link to={`/food/${food.id}`} className="text-decoration-none text-dark">
                      <h5 className="editorial-serif fw-bold mb-1 text-truncate" title={food.name}>
                        {food.name}
                      </h5>
                    </Link>
                    <p className="text-stone small mb-2 text-truncate">{food.description}</p>
                    <div className="d-flex align-items-baseline gap-2 mb-3">
                      <span className="fw-bold text-dark fs-5 mono-code">₹{food.price}</span>
                      {food.originalPrice > food.price && (
                        <span className="text-stone small text-decoration-line-through mono-code">
                          ₹{food.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      moveToCart(food);
                      showToast({
                        title: 'Moved to Bag',
                        message: food.name,
                        type: 'success',
                        actionLabel: 'View Bag',
                        actionPath: '/cart'
                      });
                    }}
                    className="btn btn-sm btn-ember w-100 mt-auto"
                  >
                    <FaShoppingBag size={12} /> Move to Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmClear}
        title="Clear Saved Wishlist?"
        message="This will remove all saved plates from your wishlist."
        confirmLabel="Clear Wishlist"
        onConfirm={() => {
          clearWishlist();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
}
