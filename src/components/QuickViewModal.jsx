import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimes, FaShoppingBag, FaHeart, FaRegHeart, FaClock, FaArrowRight, FaFire } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import VegBadge from './VegBadge';
import RatingStars from './RatingStars';
import SafeImage from './SafeImage';

export default function QuickViewModal({ food, onClose }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [portionSize, setPortionSize] = useState('Regular');
  const [spiceLevel, setSpiceLevel] = useState(food?.spiceLevel || 'Medium');

  useEffect(() => {
    if (!food) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [food, onClose]);

  if (!food) return null;

  const inWishlist = isInWishlist(food.id);
  const computedPrice =
    portionSize === 'Sharing Handi' ? Math.round(Number(food.price) * 1.65) : Number(food.price);

  const handleAddToCart = () => {
    addToCart(food, quantity, {
      portionSize,
      spiceLevel,
      unitPrice: computedPrice
    });
    showToast({
      title: 'Added to Table',
      message: `${quantity}x ${food.name} (${portionSize}, ${spiceLevel})`,
      type: 'success',
      actionLabel: 'View Cart',
      actionPath: '/cart'
    });
    onClose();
  };

  const handleBuyNow = () => {
    addToCart(food, quantity, {
      portionSize,
      spiceLevel,
      unitPrice: computedPrice
    });
    onClose();
    navigate('/checkout');
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(23, 20, 18, 0.72)', backdropFilter: 'blur(5px)', zIndex: 1060 }}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 overflow-hidden shadow-lg bg-white rounded-4">
          <div className="modal-body p-0 position-relative">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm btn-light position-absolute top-0 end-0 m-3 rounded-circle shadow-sm z-3"
              style={{ width: '36px', height: '36px' }}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <div className="row g-0">
              <div className="col-md-5 position-relative bg-linen" style={{ minHeight: '320px' }}>
                <SafeImage
                  src={food.image}
                  alt={food.name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ minHeight: '320px', maxHeight: '460px' }}
                />
                <div className="position-absolute top-0 start-0 m-3 d-flex flex-column gap-1">
                  {food.isBestseller && <span className="es-badge-signature">Signature</span>}
                  {food.discountPercent > 0 && (
                    <span className="es-badge-discount">{food.discountPercent}% OFF</span>
                  )}
                </div>
              </div>

              <div className="col-md-7 p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <VegBadge isVeg={food.isVeg} showText={true} />
                      <span className="badge bg-linen text-stone text-capitalize">
                        {food.category.replace('-', ' ')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(food)}
                      className="btn btn-sm btn-link text-danger p-1 border-0"
                      title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      {inWishlist ? <FaHeart className="fs-5" /> : <FaRegHeart className="fs-5 text-stone" />}
                    </button>
                  </div>

                  <h3 className="editorial-serif fw-bold mb-1">{food.name}</h3>

                  <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                    <RatingStars rating={food.rating} reviewCount={food.reviewsCount} />
                    <span className="text-stone small d-flex align-items-center gap-1">
                      <FaClock className="text-terracotta" /> {food.prepTime || '20 mins'}
                    </span>
                  </div>

                  <div className="d-flex align-items-baseline gap-2 mb-3">
                    <span className="fs-3 fw-bold text-dark mono-code">₹{computedPrice}</span>
                    {portionSize === 'Regular' && food.originalPrice > food.price && (
                      <span className="fs-6 text-stone text-decoration-line-through mono-code">
                        ₹{food.originalPrice}
                      </span>
                    )}
                  </div>

                  <p className="text-stone small mb-3">{food.description}</p>

                  {/* Portion Selector */}
                  <div className="mb-3">
                    <label className="small fw-bold text-dark d-block mb-1">Portion Size</label>
                    <div className="d-flex gap-2">
                      {['Regular', 'Sharing Handi'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setPortionSize(size)}
                          className={`btn btn-sm flex-fill ${
                            portionSize === size ? 'btn-obsidian' : 'btn-outline-secondary'
                          }`}
                        >
                          {size} {size === 'Sharing Handi' ? '(2x)' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Spice Level Selector */}
                  <div className="mb-3">
                    <label className="small fw-bold text-dark d-block mb-1">
                      <FaFire className="text-terracotta me-1" /> Spice Calibration
                    </label>
                    <div className="d-flex gap-2">
                      {['Mild', 'Medium', 'Fiery'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setSpiceLevel(lvl)}
                          className={`btn btn-sm flex-fill ${
                            spiceLevel === lvl ? 'btn-ember' : 'btn-outline-secondary'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-top border-es">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="small fw-semibold text-stone">Quantity</span>
                    <div className="input-group input-group-sm" style={{ width: '115px' }}>
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        readOnly
                        className="form-control text-center fw-bold bg-white mono-code"
                        value={quantity}
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity(Math.min(20, quantity + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="d-flex gap-2 mb-2">
                    <button type="button" onClick={handleAddToCart} className="btn btn-ember flex-grow-1">
                      <FaShoppingBag /> Add · ₹{computedPrice * quantity}
                    </button>
                    <button type="button" onClick={handleBuyNow} className="btn btn-obsidian">
                      Buy Now
                    </button>
                  </div>

                  <div className="text-center mt-2">
                    <Link
                      to={`/food/${food.id}`}
                      onClick={onClose}
                      className="text-decoration-none small text-terracotta fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      Full Tasting Notes &amp; Reviews <FaArrowRight size={11} />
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
