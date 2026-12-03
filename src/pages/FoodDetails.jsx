import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FaShoppingBag, 
  FaHeart, 
  FaRegHeart, 
  FaClock, 
  FaFireAlt, 
  FaCheck, 
  FaStar, 
  FaArrowLeft, 
  FaShieldAlt, 
  FaUtensils 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';
import FoodCard from '../components/FoodCard';

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { foods, reviews, addReview } = useRestaurant();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  // Review Form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const food = foods.find(f => f.id === id);

  if (!food) {
    return (
      <div className="container py-5 text-center">
        <h2 className="serif-font fw-bold">Delicacy Not Found</h2>
        <p className="text-muted">The dish you are looking for may have been retired from the seasonal menu.</p>
        <Link to="/menu" className="btn btn-royal">
          <FaArrowLeft /> Back to Grand Menu
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(food.id);
  const itemReviews = reviews.filter(r => r.foodId === food.id);
  const relatedFoods = foods.filter(f => f.category === food.category && f.id !== food.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(food, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleBuyNow = () => {
    addToCart(food, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      setReviewError('Please enter your name and thoughts on the delicacy.');
      return;
    }
    setReviewError('');

    addReview({
      foodId: food.id,
      customerName: reviewerName.trim(),
      rating: Number(reviewerRating),
      comment: reviewComment.trim()
    });

    setReviewSuccess(true);
    setReviewerName('');
    setReviewComment('');
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Breadcrumb / Back button */}
        <div className="mb-4">
          <Link to="/menu" className="text-decoration-none text-muted small d-inline-flex align-items-center gap-1 hover-gold">
            <FaArrowLeft size={11} /> Back to Grand Menu
          </Link>
        </div>

        {/* Product Hero */}
        <div className="bg-white rounded-4 shadow-sm border p-4 p-lg-5 mb-5">
          <div className="row g-5 align-items-center">
            {/* Left Image Showcase */}
            <div className="col-lg-6">
              <div className="position-relative rounded-4 overflow-hidden shadow-sm" style={{ minHeight: '380px', maxHeight: '460px' }}>
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ minHeight: '380px', maxHeight: '460px' }}
                />
                <div className="position-absolute top-0 start-0 m-3 d-flex flex-column gap-2">
                  {food.isBestseller && (
                    <span className="badge-bestseller">Royal Bestseller</span>
                  )}
                  {food.discountPercent > 0 && (
                    <span className="badge-discount">{food.discountPercent}% OFF</span>
                  )}
                </div>
                <button
                  onClick={() => toggleWishlist(food)}
                  className={`food-wishlist-btn ${inWishlist ? 'active' : ''}`}
                  title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  {inWishlist ? <FaHeart className="text-danger" /> : <FaRegHeart />}
                </button>
              </div>
            </div>

            {/* Right Product Details */}
            <div className="col-lg-6">
              <div className="d-flex align-items-center gap-2 mb-2">
                <VegBadge isVeg={food.isVeg} showText={true} />
                <span className="text-muted small">•</span>
                <span className="badge bg-light text-secondary border text-capitalize">
                  {food.category.replace('-', ' ')}
                </span>
                {food.calories && (
                  <span className="badge bg-light text-secondary border">
                    🔥 {food.calories}
                  </span>
                )}
              </div>

              <h1 className="serif-font display-6 fw-bold mb-2 text-dark">{food.name}</h1>

              <div className="d-flex align-items-center gap-3 mb-3">
                <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={16} />
                <span className="text-muted small">|</span>
                <span className="text-muted small d-flex align-items-center gap-1">
                  <FaClock className="text-gold" /> Prep Time: {food.prepTime || '20-25 mins'}
                </span>
              </div>

              {/* Price Banner */}
              <div className="d-flex align-items-baseline gap-3 mb-4 p-3 bg-light rounded-3">
                <span className="display-6 fw-bold text-dark">₹{food.price}</span>
                {food.originalPrice > food.price && (
                  <span className="fs-5 text-muted text-decoration-line-through">
                    ₹{food.originalPrice}
                  </span>
                )}
                {food.discountPercent > 0 && (
                  <span className="badge bg-success text-white small px-2 py-1">
                    Save ₹{food.originalPrice - food.price} ({food.discountPercent}% OFF)
                  </span>
                )}
              </div>

              <p className="text-muted mb-4 lead" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
                {food.description}
              </p>

              {/* Ingredients */}
              {food.ingredients && food.ingredients.length > 0 && (
                <div className="mb-4">
                  <h6 className="fw-bold small text-uppercase text-dark mb-2">
                    Heritage Ingredients:
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {food.ingredients.map((ing, idx) => (
                      <span key={idx} className="badge bg-light text-dark border px-3 py-2 small fw-normal">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA */}
              <div className="pt-3 border-top">
                <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                  <div className="d-flex align-items-center gap-2">
                    <span className="small fw-semibold text-muted">Quantity:</span>
                    <div className="input-group input-group-sm" style={{ width: '120px' }}>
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

                  <span className="small text-muted">
                    Subtotal: <strong>₹{food.price * quantity}</strong>
                  </span>
                </div>

                <div className="d-flex flex-wrap gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="btn btn-royal flex-grow-1 py-3"
                  >
                    <FaShoppingBag /> Add to Royal Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="btn btn-dark flex-grow-1 py-3"
                  >
                    Buy Now
                  </button>
                </div>

                {addedToast && (
                  <div className="alert alert-success mt-3 py-2 px-3 small d-flex align-items-center gap-2">
                    <FaCheck className="text-success" />
                    <span>Added <strong>{quantity}x {food.name}</strong> to your royal cart!</span>
                    <Link to="/cart" className="fw-bold ms-auto text-dark">View Cart →</Link>
                  </div>
                )}

                {/* Assurance points */}
                <div className="d-flex flex-wrap gap-3 mt-4 text-muted small border-top pt-3">
                  <span className="d-flex align-items-center gap-1">
                    <FaShieldAlt className="text-gold" /> Clean & Hygienic Prep
                  </span>
                  <span className="d-flex align-items-center gap-1">
                    <FaUtensils className="text-gold" /> 100% Authentic Flavors
                  </span>
                  <span className="d-flex align-items-center gap-1">
                    <FaClock className="text-gold" /> Hot & Fresh Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="row g-4 mb-5">
          <div className="col-lg-7">
            <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
              <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
                <h4 className="serif-font fw-bold m-0">Customer Reviews ({itemReviews.length})</h4>
                <RatingStars rating={food.rating} reviewCount={null} size={16} />
              </div>

              {itemReviews.length === 0 ? (
                <div className="text-center py-4 text-muted">
                  <p>No customer reviews yet for this culinary masterpiece.</p>
                  <small>Be the first royal patron to share your dining experience!</small>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {itemReviews.map(rev => (
                    <div key={rev.id} className="p-3 bg-light rounded-3 border">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong className="text-dark">{rev.customerName}</strong>
                        <small className="text-muted">{rev.date}</small>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <RatingStars rating={rev.rating} showNumber={false} size={12} />
                        {rev.verifiedPurchase && (
                          <span className="badge bg-success-subtle text-success small" style={{ fontSize: '0.7rem' }}>
                            ✓ Verified Diner
                          </span>
                        )}
                      </div>
                      <p className="text-muted small m-0">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Add a Review Form */}
          <div className="col-lg-5">
            <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
              <h5 className="serif-font fw-bold mb-3">Share Your Review</h5>
              <p className="text-muted small mb-3">
                Rate this delicacy to guide fellow food lovers and help our chefs uphold royal excellence.
              </p>

              <form onSubmit={handleReviewSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Your Rating</label>
                  <div className="d-flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewerRating(star)}
                        className="btn btn-sm p-1 border-0 text-warning"
                      >
                        <FaStar size={24} className={star <= reviewerRating ? 'text-warning' : 'text-secondary opacity-25'} />
                      </button>
                    ))}
                    <span className="ms-2 fw-bold align-self-center text-dark">{reviewerRating} / 5 Stars</span>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Your Name *</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g. S. Radhakrishnan"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Your Review & Flavor Notes *</label>
                  <textarea
                    rows="3"
                    className="form-control form-control-sm"
                    placeholder="Describe aroma, spice balance, texture..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  ></textarea>
                </div>

                {reviewError && (
                  <div className="alert alert-danger py-1 px-2 small mb-3">{reviewError}</div>
                )}
                {reviewSuccess && (
                  <div className="alert alert-success py-1 px-2 small mb-3">
                    Thank you! Your royal review has been added.
                  </div>
                )}

                <button type="submit" className="btn btn-sm btn-royal w-100">
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        {relatedFoods.length > 0 && (
          <div className="mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="serif-font fw-bold m-0">You May Also Relish</h3>
              <Link to={`/menu?category=${food.category}`} className="text-gold fw-semibold small text-decoration-none">
                More in {food.category.replace('-', ' ')} →
              </Link>
            </div>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
              {relatedFoods.map(related => (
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
