import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FaShoppingBag,
  FaHeart,
  FaRegHeart,
  FaClock,
  FaCheck,
  FaStar,
  FaArrowLeft,
  FaShieldAlt,
  FaUtensils,
  FaFire,
  FaUsers
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';
import FoodCard from '../components/FoodCard';
import SafeImage from '../components/SafeImage';

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { foods, reviews, addReview } = useRestaurant();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const food = foods.find((f) => f.id === id);

  const [quantity, setQuantity] = useState(1);
  const [portionSize, setPortionSize] = useState('Regular');
  const [spiceLevel, setSpiceLevel] = useState(food?.spiceLevel || 'Medium');
  const [addedToast, setAddedToast] = useState(false);

  const [reviewerName, setReviewerName] = useState(currentUser?.name || '');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setQuantity(1);
    setPortionSize('Regular');
    setSpiceLevel(food?.spiceLevel || 'Medium');
  }, [id, food?.spiceLevel]);

  if (!food) {
    return (
      <div className="container py-5 text-center">
        <h2 className="editorial-serif fw-bold">Dish Unavailable</h2>
        <p className="text-stone">This creation may have been rotated off today's seasonal menu.</p>
        <Link to="/menu" className="btn btn-ember">
          <FaArrowLeft /> Back to Menu
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(food.id);
  const itemReviews = reviews.filter((r) => r.foodId === food.id);
  const relatedFoods = foods
    .filter((f) => (f.category === food.category || f.category === 'beverages') && f.id !== food.id)
    .slice(0, 4);

  const unitPrice =
    portionSize === 'Sharing Handi' ? Math.round(Number(food.price) * 1.65) : Number(food.price);

  const handleAddToCart = () => {
    addToCart(food, quantity, {
      portionSize,
      spiceLevel,
      unitPrice
    });
    setAddedToast(true);
    showToast({
      title: 'Added to Bag',
      message: `${quantity}x ${food.name} (${portionSize}, ${spiceLevel})`,
      type: 'success',
      actionLabel: 'View Bag',
      actionPath: '/cart'
    });
    setTimeout(() => setAddedToast(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(food, quantity, {
      portionSize,
      spiceLevel,
      unitPrice
    });
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      setReviewError('Please enter your name and tasting notes.');
      return;
    }
    setReviewError('');

    addReview({
      foodId: food.id,
      userId: currentUser?.id || null,
      customerName: reviewerName.trim(),
      rating: Number(reviewerRating),
      comment: reviewComment.trim()
    });

    setReviewSuccess(true);
    setReviewComment('');
    showToast({
      title: 'Review Published',
      message: 'Thank you for sharing your tasting notes!',
      type: 'success'
    });
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="mb-4">
          <Link
            to="/menu"
            className="text-decoration-none text-stone small d-inline-flex align-items-center gap-1"
          >
            <FaArrowLeft size={11} /> Back to Menu
          </Link>
        </div>

        {/* Main Split Tasting Showcase */}
        <div className="es-card p-4 p-lg-5 mb-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div
                className="position-relative rounded-4 overflow-hidden bg-linen border border-es"
                style={{ minHeight: '380px', maxHeight: '480px' }}
              >
                <SafeImage
                  src={food.image}
                  alt={food.name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ minHeight: '380px', maxHeight: '480px' }}
                />
                <div className="position-absolute top-0 start-0 m-3 d-flex flex-column gap-2">
                  {food.isBestseller && <span className="es-badge-signature">Signature</span>}
                  {food.discountPercent > 0 && (
                    <span className="es-badge-discount">{food.discountPercent}% OFF</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleWishlist(food)}
                  className={`es-wishlist-pill position-absolute top-0 end-0 m-3 ${inWishlist ? 'active' : ''}`}
                  aria-label="Toggle wishlist"
                >
                  {inWishlist ? <FaHeart /> : <FaRegHeart />}
                </button>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <VegBadge isVeg={food.isVeg} showText={true} />
                <span className="text-stone small">•</span>
                <span className="badge bg-linen text-stone text-capitalize">
                  {food.category.replace('-', ' ')}
                </span>
                {food.calories && (
                  <span className="badge bg-linen text-stone">{food.calories}</span>
                )}
                {food.serves && (
                  <span className="badge bg-linen text-stone">
                    <FaUsers className="me-1" size={10} /> {food.serves}
                  </span>
                )}
              </div>

              <h1 className="editorial-serif display-5 fw-bold mb-2 text-dark">{food.name}</h1>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <RatingStars rating={food.rating} reviewCount={itemReviews.length} size={15} />
                <span className="text-stone small">|</span>
                <span className="text-stone small d-flex align-items-center gap-1">
                  <FaClock className="text-terracotta" /> {food.prepTime || '20-25 mins'}
                </span>
              </div>

              <div className="d-flex align-items-baseline gap-3 mb-4 p-3 bg-alabaster border border-es rounded-3">
                <span className="display-6 fw-bold text-dark mono-code">₹{unitPrice}</span>
                {portionSize === 'Regular' && food.originalPrice > food.price && (
                  <>
                    <span className="fs-5 text-stone text-decoration-line-through mono-code">
                      ₹{food.originalPrice}
                    </span>
                    <span className="badge bg-sage-soft small px-2 py-1">
                      Save ₹{food.originalPrice - food.price}
                    </span>
                  </>
                )}
              </div>

              <p className="text-stone mb-4" style={{ fontSize: '1rem', lineHeight: '1.75' }}>
                {food.description}
              </p>

              {/* Ingredients */}
              {food.ingredients && food.ingredients.length > 0 && (
                <div className="mb-4">
                  <h6 className="fw-bold small text-uppercase text-dark mb-2">Key Ingredients</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {food.ingredients.map((ing, idx) => (
                      <span
                        key={idx}
                        className="badge bg-alabaster text-dark border border-es px-3 py-2 small fw-normal"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Portion & Spice Customization */}
              <div className="row g-3 mb-4 pt-3 border-top border-es">
                <div className="col-sm-6">
                  <label className="small fw-bold text-dark d-block mb-1">Portion Size</label>
                  <div className="d-flex gap-2">
                    {['Regular', 'Sharing Handi'].map((size) => (
                      <button
                        type="button"
                        key={size}
                        onClick={() => setPortionSize(size)}
                        className={`btn btn-sm flex-fill ${
                          portionSize === size ? 'btn-obsidian' : 'btn-outline-secondary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-sm-6">
                  <label className="small fw-bold text-dark d-block mb-1">
                    <FaFire className="text-terracotta me-1" /> Spice Level
                  </label>
                  <div className="d-flex gap-1">
                    {['Mild', 'Medium', 'Fiery'].map((lvl) => (
                      <button
                        type="button"
                        key={lvl}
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

              {/* Quantity & CTA */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="small fw-semibold text-stone">Quantity</span>
                  <div className="input-group input-group-sm" style={{ width: '120px' }}>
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
                <span className="small text-stone">
                  Line Total: <strong className="text-dark mono-code">₹{unitPrice * quantity}</strong>
                </span>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <button type="button" onClick={handleAddToCart} className="btn btn-ember flex-grow-1 py-3">
                  <FaShoppingBag /> Add to Dining Bag
                </button>
                <button type="button" onClick={handleBuyNow} className="btn btn-obsidian flex-grow-1 py-3">
                  Buy Now
                </button>
              </div>

              {addedToast && (
                <div className="alert alert-success mt-3 py-2 px-3 small d-flex align-items-center gap-2">
                  <FaCheck />
                  <span>
                    Added <strong>{quantity}x {food.name}</strong> ({portionSize})
                  </span>
                  <Link to="/cart" className="fw-bold ms-auto text-dark">
                    View Bag →
                  </Link>
                </div>
              )}

              <div className="d-flex flex-wrap gap-3 mt-4 text-stone small border-top border-es pt-3">
                <span className="d-flex align-items-center gap-1">
                  <FaShieldAlt className="text-sage" /> Zero Artificial Colors
                </span>
                <span className="d-flex align-items-center gap-1">
                  <FaUtensils className="text-terracotta" /> Prepared Fresh to Order
                </span>
                <span className="d-flex align-items-center gap-1">
                  <FaClock className="text-brass" /> Thermal-Lock Packaging
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews & Tasting Form */}
        <div className="row g-4 mb-5">
          <div className="col-lg-7">
            <div className="es-card p-4 h-100">
              <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-es">
                <h4 className="editorial-serif fw-bold m-0">
                  Guest Tasting Notes ({itemReviews.length})
                </h4>
                <RatingStars rating={food.rating} reviewCount={null} size={15} />
              </div>

              {itemReviews.length === 0 ? (
                <div className="text-center py-4 text-stone">
                  <p className="mb-1">No reviews recorded for this plate yet.</p>
                  <small>Be the first guest to publish your tasting notes.</small>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {itemReviews.map((rev) => (
                    <div key={rev.id} className="p-3 bg-alabaster rounded-3 border border-es">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong className="text-dark">{rev.customerName}</strong>
                        <small className="text-stone mono-code">{rev.date}</small>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <RatingStars rating={rev.rating} showNumber={false} size={12} />
                        {rev.verifiedPurchase && (
                          <span className="badge bg-sage-soft" style={{ fontSize: '0.68rem' }}>
                            ✓ Verified Guest
                          </span>
                        )}
                      </div>
                      <p className="text-stone small m-0">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="es-card p-4 h-100">
              <h5 className="editorial-serif fw-bold mb-2">Write a Review</h5>
              <p className="text-stone small mb-3">
                Share flavor balance, spice warmth, and packaging notes with fellow diners.
              </p>

              <form onSubmit={handleReviewSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Rating</label>
                  <div className="d-flex align-items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewerRating(star)}
                        className="btn btn-sm p-1 border-0"
                        aria-label={`Rate ${star} stars`}
                      >
                        <FaStar
                          size={22}
                          className={star <= reviewerRating ? 'text-brass' : 'text-stone opacity-25'}
                        />
                      </button>
                    ))}
                    <span className="ms-2 fw-bold small text-dark">{reviewerRating} / 5</span>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Your Name *</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g. Aarav Menon"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Tasting Notes *</label>
                  <textarea
                    rows="3"
                    className="form-control form-control-sm"
                    placeholder="How were the aromas, seasoning, and warmth?"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  />
                </div>

                {reviewError && <div className="alert alert-danger py-1 px-2 small mb-3">{reviewError}</div>}
                {reviewSuccess && (
                  <div className="alert alert-success py-1 px-2 small mb-3">
                    Review added to this plate!
                  </div>
                )}

                <button type="submit" className="btn btn-sm btn-ember w-100 py-2">
                  Publish Tasting Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        {relatedFoods.length > 0 && (
          <div className="mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="editorial-serif fw-bold m-0">Pairs Well With</h3>
              <Link
                to={`/menu?category=${food.category}`}
                className="text-terracotta fw-semibold small text-decoration-none"
              >
                Explore More →
              </Link>
            </div>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
              {relatedFoods.map((related) => (
                <div key={related.id} className="col">
                  <FoodCard food={related} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
