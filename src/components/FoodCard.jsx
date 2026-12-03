import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaEye, FaShoppingBag, FaPlus, FaMinus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import VegBadge from './VegBadge';
import RatingStars from './RatingStars';
import QuickViewModal from './QuickViewModal';

export default function FoodCard({ food }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [showQuickView, setShowQuickView] = useState(false);

  const inWishlist = isInWishlist(food.id);
  const cartItem = cartItems.find(item => item.id === food.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  return (
    <>
      <div className="food-card h-100 shadow-sm">
        {/* Image & Overlay Badges */}
        <div className="food-card-img-wrapper">
          <Link to={`/food/${food.id}`}>
            <img
              src={food.image}
              alt={food.name}
              className="food-card-img"
              loading="lazy"
            />
          </Link>

          {/* Badges on Top Left */}
          <div className="food-card-badges">
            {food.isBestseller && (
              <span className="badge-bestseller">Bestseller</span>
            )}
            {food.discountPercent > 0 && (
              <span className="badge-discount">{food.discountPercent}% OFF</span>
            )}
          </div>

          {/* Wishlist Button Top Right */}
          <button
            onClick={() => toggleWishlist(food)}
            className={`food-wishlist-btn ${inWishlist ? 'active' : ''}`}
            aria-label="Wishlist"
            title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            {inWishlist ? <FaHeart className="text-danger" /> : <FaRegHeart />}
          </button>

          {/* Quick View Button on Hover Bottom Center of Image */}
          <button
            onClick={() => setShowQuickView(true)}
            className="btn btn-sm btn-dark bg-opacity-75 text-white position-absolute bottom-0 start-50 translate-middle-x mb-2 px-3 rounded-pill shadow-sm d-flex align-items-center gap-1 opacity-90"
            style={{ fontSize: '0.78rem', backdropFilter: 'blur(4px)' }}
          >
            <FaEye /> Quick View
          </button>
        </div>

        {/* Card Body */}
        <div className="card-body p-3 d-flex flex-column justify-content-between flex-grow-1">
          <div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <VegBadge isVeg={food.isVeg} />
                <span className="small text-muted text-capitalize" style={{ fontSize: '0.75rem' }}>
                  {food.category.replace('-', ' ')}
                </span>
              </div>
              <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={12} />
            </div>

            <Link
              to={`/food/${food.id}`}
              className="text-decoration-none text-dark d-block"
            >
              <h5 className="card-title fw-bold serif-font mb-1 text-truncate" title={food.name}>
                {food.name}
              </h5>
            </Link>

            <p className="card-text text-muted small mb-3" style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '38px',
              fontSize: '0.82rem'
            }}>
              {food.description}
            </p>
          </div>

          {/* Price and Cart Control */}
          <div className="pt-2 border-top d-flex align-items-center justify-content-between mt-auto">
            <div>
              <div className="d-flex align-items-baseline gap-2">
                <span className="fw-bold fs-5 text-dark">₹{food.price}</span>
                {food.originalPrice > food.price && (
                  <span className="text-muted small text-decoration-line-through">
                    ₹{food.originalPrice}
                  </span>
                )}
              </div>
              {food.prepTime && (
                <small className="text-muted d-block" style={{ fontSize: '0.7rem' }}>
                  ⏱ {food.prepTime}
                </small>
              )}
            </div>

            <div>
              {inCartQty === 0 ? (
                <button
                  onClick={() => addToCart(food, 1)}
                  className="btn btn-sm btn-royal px-3 py-2 rounded-2 d-flex align-items-center gap-1 shadow-sm"
                  title="Add to Cart"
                >
                  <FaShoppingBag style={{ fontSize: '12px' }} />
                  <span>ADD</span>
                </button>
              ) : (
                <div className="d-flex align-items-center bg-light border border-warning rounded-2 p-1">
                  <button
                    onClick={() => updateQuantity(food.id, inCartQty - 1)}
                    className="btn btn-sm p-1 text-dark border-0"
                    title="Decrease"
                  >
                    <FaMinus style={{ fontSize: '10px' }} />
                  </button>
                  <span className="px-2 fw-bold text-dark small">{inCartQty}</span>
                  <button
                    onClick={() => updateQuantity(food.id, inCartQty + 1)}
                    className="btn btn-sm p-1 text-dark border-0"
                    title="Increase"
                  >
                    <FaPlus style={{ fontSize: '10px' }} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <QuickViewModal
          food={food}
          onClose={() => setShowQuickView(false)}
        />
      )}
    </>
  );
}
