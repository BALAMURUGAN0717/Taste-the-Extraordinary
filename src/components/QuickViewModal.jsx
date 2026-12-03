import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimes, FaShoppingBag, FaHeart, FaRegHeart, FaClock, FaFireAlt, FaArrowRight } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import VegBadge from './VegBadge';
import RatingStars from './RatingStars';

export default function QuickViewModal({ food, onClose }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!food) return null;

  const inWishlist = isInWishlist(food.id);

  const handleAddToCart = () => {
    addToCart(food, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(food, quantity);
    onClose();
    navigate('/checkout');
  };

  return (
    <div 
      className="modal fade show d-block" 
      tabIndex="-1" 
      style={{ backgroundColor: 'rgba(17, 18, 21, 0.85)', backdropFilter: 'blur(5px)', zIndex: 1055 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 overflow-hidden shadow-lg bg-white">
          <div className="modal-body p-0 position-relative">
            {/* Close button */}
            <button
              onClick={onClose}
              className="btn btn-sm btn-light position-absolute top-0 end-0 m-3 rounded-circle shadow-sm z-3"
              style={{ width: '36px', height: '36px' }}
              aria-label="Close"
            >
              <FaTimes />
            </button>

            <div className="row g-0">
              {/* Product Image */}
              <div className="col-md-6 position-relative bg-light" style={{ minHeight: '340px' }}>
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ minHeight: '340px', maxHeight: '420px' }}
                />
                <div className="position-absolute top-0 start-0 m-3 d-flex flex-column gap-2">
                  {food.isBestseller && (
                    <span className="badge-bestseller">Bestseller</span>
                  )}
                  {food.discountPercent > 0 && (
                    <span className="badge-discount">{food.discountPercent}% OFF</span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="col-md-6 p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <VegBadge isVeg={food.isVeg} showText={true} />
                      <span className="badge bg-light text-muted border text-capitalize">
                        {food.category.replace('-', ' ')}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleWishlist(food)}
                      className="btn btn-sm btn-outline-danger rounded-circle p-2 border-0"
                      title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      {inWishlist ? <FaHeart className="fs-5 text-danger" /> : <FaRegHeart className="fs-5" />}
                    </button>
                  </div>

                  <h4 className="fw-bold serif-font mb-1">{food.name}</h4>

                  <div className="d-flex align-items-center gap-3 mb-3">
                    <RatingStars rating={food.rating} reviewCount={food.reviewsCount} />
                    <span className="text-muted small">|</span>
                    <span className="text-muted small d-flex align-items-center gap-1">
                      <FaClock className="text-gold" /> {food.prepTime || '20-25 mins'}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="d-flex align-items-baseline gap-2 mb-3">
                    <span className="fs-3 fw-bold text-dark">₹{food.price}</span>
                    {food.originalPrice > food.price && (
                      <span className="fs-6 text-muted text-decoration-line-through">
                        ₹{food.originalPrice}
                      </span>
                    )}
                    {food.discountPercent > 0 && (
                      <span className="badge bg-success-subtle text-success small fw-semibold">
                        Save ₹{food.originalPrice - food.price}
                      </span>
                    )}
                  </div>

                  <p className="text-muted small mb-3">
                    {food.description}
                  </p>

                  {/* Ingredients Preview */}
                  {food.ingredients && (
                    <div className="mb-3">
                      <small className="fw-semibold text-dark d-block mb-1">Key Ingredients:</small>
                      <div className="d-flex flex-wrap gap-1">
                        {food.ingredients.slice(0, 4).map((ing, idx) => (
                          <span key={idx} className="badge bg-light text-secondary border small">
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-3 border-top">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="small fw-semibold text-muted">Quantity:</span>
                    <div className="input-group input-group-sm" style={{ width: '110px' }}>
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        readOnly
                        className="form-control text-center fw-bold bg-white"
                        value={quantity}
                      />
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="d-flex gap-2 mb-2">
                    <button
                      onClick={handleAddToCart}
                      className="btn btn-royal flex-grow-1"
                    >
                      <FaShoppingBag />
                      {addedAnimation ? 'Added to Feast!' : 'Add to Cart'}
                    </button>
                    <button
                      onClick={handleBuyNow}
                      className="btn btn-dark"
                    >
                      Buy Now
                    </button>
                  </div>

                  <div className="text-center mt-2">
                    <Link
                      to={`/food/${food.id}`}
                      onClick={onClose}
                      className="text-decoration-none small text-gold fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      View Full Details & Customer Reviews <FaArrowRight style={{ fontSize: '11px' }} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
