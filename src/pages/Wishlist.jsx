import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaTrash, FaShoppingBag, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useWishlist } from '../context/WishlistContext';
import VegBadge from '../components/VegBadge';
import RatingStars from '../components/RatingStars';

export default function Wishlist() {
  const { wishlistItems, wishlistCount, removeFromWishlist, moveToCart, clearWishlist } = useWishlist();

  if (wishlistCount === 0) {
    return (
      <div className="py-5">
        <div className="container py-5 text-center">
          <div className="max-w-md mx-auto bg-white p-5 rounded-4 shadow-sm border" style={{ maxWidth: '520px' }}>
            <div 
              className="d-inline-flex p-4 rounded-circle bg-light text-muted mb-4 border"
              style={{ fontSize: '3rem' }}
            >
              <FaHeart className="text-danger opacity-50" />
            </div>
            <h3 className="serif-font fw-bold mb-2">Your Wishlist is Empty</h3>
            <p className="text-muted small mb-4">
              Save your cherished delicacies here to order them whenever the royal banquet calls.
            </p>
            <Link to="/menu" className="btn btn-royal px-4 py-2">
              Explore Our Grand Menu <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h1 className="serif-font display-6 fw-bold m-0">Your Desired Delicacies</h1>
            <p className="text-muted small m-0 mt-1">
              You have saved <strong>{wishlistCount}</strong> gourmet dishes to your personal wishlist.
            </p>
          </div>
          <div className="d-flex align-items-center gap-2 mt-3 mt-md-0">
            <button
              onClick={clearWishlist}
              className="btn btn-sm btn-outline-danger"
            >
              Clear Wishlist
            </button>
            <Link to="/menu" className="btn btn-sm btn-royal">
              Continue Browsing
            </Link>
          </div>
        </div>

        {/* Wishlist Items Grid */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {wishlistItems.map((food) => (
            <div key={food.id} className="col">
              <div className="card h-100 border rounded-4 overflow-hidden shadow-sm bg-white d-flex flex-column">
                <div className="position-relative" style={{ height: '200px' }}>
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-100 h-100 object-fit-cover"
                  />
                  <button
                    onClick={() => removeFromWishlist(food.id)}
                    className="btn btn-sm btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm text-danger p-2"
                    title="Remove from wishlist"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>

                <div className="card-body p-3 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-1">
                      <VegBadge isVeg={food.isVeg} />
                      <RatingStars rating={food.rating} reviewCount={food.reviewsCount} size={11} />
                    </div>

                    <Link to={`/food/${food.id}`} className="text-decoration-none text-dark">
                      <h6 className="fw-bold serif-font mb-1 text-truncate" title={food.name}>
                        {food.name}
                      </h6>
                    </Link>

                    <p className="text-muted small mb-2 text-truncate">
                      {food.description}
                    </p>

                    <div className="d-flex align-items-baseline gap-2 mb-3">
                      <span className="fw-bold text-dark fs-5">₹{food.price}</span>
                      {food.originalPrice > food.price && (
                        <span className="text-muted small text-decoration-line-through">
                          ₹{food.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-top mt-auto">
                    <button
                      onClick={() => moveToCart(food)}
                      className="btn btn-sm btn-royal w-100 d-flex align-items-center justify-content-center gap-2"
                    >
                      <FaShoppingBag /> Move to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
