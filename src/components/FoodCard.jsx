import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaEye, FaShoppingBag, FaPlus, FaMinus, FaFire } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import VegBadge from './VegBadge';
import RatingStars from './RatingStars';
import SafeImage from './SafeImage';
import QuickViewModal from './QuickViewModal';

export default function FoodCard({ food }) {
  const { cartItems, addToCart, updateQuantity, getFoodQuantityInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [showQuickView, setShowQuickView] = useState(false);

  const inWishlist = isInWishlist(food.id);
  const totalInCart = getFoodQuantityInCart(food.id);
  const defaultKey = `${food.id}__Regular__${food.spiceLevel || 'Medium'}`;
  const defaultCartItem = cartItems.find((i) => (i.cartKey || i.id) === defaultKey || i.id === food.id);

  const handleQuickAdd = () => {
    addToCart(food, 1);
    showToast({
      title: 'Added to Table',
      message: food.name,
      type: 'success',
      actionLabel: 'View Cart',
      actionPath: '/cart'
    });
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(food);
    showToast({
      title: added ? 'Saved to Wishlist' : 'Removed from Wishlist',
      message: food.name,
      type: 'info'
    });
  };

  return (
    <>
      <article className="es-dish-card">
        {/* Dish Photograph & Overlay */}
        <div className="es-dish-media">
          <Link to={`/food/${food.id}`} className="d-block w-100 h-100">
            <SafeImage src={food.image} alt={food.name} className="es-dish-img" loading="lazy" />
          </Link>

          <div className="es-dish-overlay-top">
            <div className="d-flex flex-column gap-1 align-items-start">
              {food.isBestseller && <span className="es-badge-signature">Signature</span>}
              {food.discountPercent > 0 && (
                <span className="es-badge-discount">{food.discountPercent}% OFF</span>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggleWishlist}
              className={`es-wishlist-pill ${inWishlist ? 'active' : ''}`}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              title={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              {inWishlist ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
            </button>
          </div>

          <div className="es-quickview-bar">
            <button
              type="button"
              onClick={() => setShowQuickView(true)}
              className="btn btn-sm btn-obsidian rounded-pill px-3 py-1 shadow-sm"
              style={{ fontSize: '0.76rem' }}
            >
              <FaEye size={12} /> Quick View
            </button>
          </div>
        </div>

        {/* Dish Copy & Controls */}
        <div className="p-3 p-md-4 d-flex flex-column justify-content-between flex-grow-1">
          <div>
            <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
              <div className="d-flex align-items-center gap-2 min-w-0">
                <VegBadge isVeg={food.isVeg} />
                <span className="text-stone small text-capitalize text-truncate">
                  {food.category.replace('-', ' ')}
                </span>
              </div>
              <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={12} />
            </div>

            <Link to={`/food/${food.id}`} className="text-decoration-none text-dark d-block">
              <h5 className="editorial-serif fw-bold mb-1 fs-4 lh-sm text-truncate" title={food.name}>
                {food.name}
              </h5>
            </Link>

            <p
              className="text-stone small mb-3"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                minHeight: '40px',
                fontSize: '0.84rem'
              }}
            >
              {food.description}
            </p>
          </div>

          <div className="pt-3 border-top border-es d-flex align-items-center justify-content-between gap-2 mt-auto">
            <div>
              <div className="d-flex align-items-baseline gap-2">
                <span className="fw-bold fs-5 text-dark mono-code">₹{food.price}</span>
                {food.originalPrice > food.price && (
                  <span className="text-stone small text-decoration-line-through mono-code">
                    ₹{food.originalPrice}
                  </span>
                )}
              </div>
              <div className="d-flex align-items-center gap-2 text-stone" style={{ fontSize: '0.72rem' }}>
                <span>{food.prepTime || '20 mins'}</span>
                {food.spiceLevel && (
                  <span className="d-inline-flex align-items-center gap-1">
                    • <FaFire className={food.spiceLevel === 'Fiery' ? 'text-danger' : 'text-brass'} size={10} />{' '}
                    {food.spiceLevel}
                  </span>
                )}
              </div>
            </div>

            <div>
              {totalInCart === 0 ? (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="btn btn-sm btn-ember px-3 py-2"
                  title="Add dish to cart"
                >
                  <FaShoppingBag size={12} /> Add
                </button>
              ) : (
                <div className="d-inline-flex align-items-center border border-es rounded-2 bg-alabaster px-1 py-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        defaultCartItem?.cartKey || defaultCartItem?.id || food.id,
                        (defaultCartItem?.quantity || totalInCart) - 1
                      )
                    }
                    className="btn btn-sm p-1 text-dark border-0"
                    aria-label="Decrease quantity"
                  >
                    <FaMinus size={10} />
                  </button>
                  <span className="px-2 fw-bold text-dark small mono-code">{totalInCart}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        defaultCartItem?.cartKey || defaultCartItem?.id || food.id,
                        (defaultCartItem?.quantity || totalInCart) + 1
                      )
                    }
                    className="btn btn-sm p-1 text-dark border-0"
                    aria-label="Increase quantity"
                  >
                    <FaPlus size={10} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      {showQuickView && <QuickViewModal food={food} onClose={() => setShowQuickView(false)} />}
    </>
  );
}
