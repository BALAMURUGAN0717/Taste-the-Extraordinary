import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTag, FaCheck, FaCopy, FaCrown, FaUtensils, FaArrowRight } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';

export default function Offers() {
  const { coupons, foods } = useRestaurant();
  const [copiedCode, setCopiedCode] = useState('');

  const comboFoods = foods.filter(f => f.isCombo || f.discountPercent >= 16);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 3000);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Royal Banquet Privileges</span>
          <h1 className="display-5 fw-bold serif-font mt-1">Exclusive Offers & Coupons</h1>
          <p className="text-muted">Enjoy special dining discounts, weekend combo vouchers, and celebration privileges.</p>
        </div>

        {/* Coupons Grid */}
        <div className="row g-4 mb-5">
          {coupons.map((coupon) => (
            <div key={coupon.id} className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 rounded-4 shadow-sm bg-white overflow-hidden d-flex flex-column justify-content-between p-4 position-relative border-top border-4 border-warning">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-gold text-dark fw-bold brand-font fs-6 px-3 py-1">
                      {coupon.code}
                    </span>
                    <span className="badge bg-success-subtle text-success small">Active</span>
                  </div>

                  <h4 className="serif-font fw-bold text-dark mb-2">
                    {coupon.discountPercent ? `${coupon.discountPercent}% OFF` : `Flat ₹${coupon.discountFlat} OFF`}
                  </h4>

                  <p className="text-muted small mb-3">
                    {coupon.description}
                  </p>

                  <div className="p-2 rounded-2 bg-light small text-muted mb-3">
                    <span className="d-block">• Min Order: <strong>₹{coupon.minOrderAmount || 0}</strong></span>
                    {coupon.maxDiscount && (
                      <span className="d-block">• Max Discount: <strong>₹{coupon.maxDiscount}</strong></span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-top">
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-sm btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <FaCheck className="text-success" />
                        <span>Code Copied!</span>
                      </>
                    ) : (
                      <>
                        <FaCopy />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Discounted Delicacies */}
        <div className="mt-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
            <div>
              <span className="text-gold fw-semibold text-uppercase small tracking-wider">Discounted Feasts</span>
              <h3 className="serif-font fw-bold m-0 mt-1">Dishes with Royal Discounts</h3>
            </div>
            <Link to="/menu" className="text-decoration-none text-gold fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1">
              Browse Entire Menu <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {comboFoods.slice(0, 6).map(food => (
              <div key={food.id} className="col">
                <FoodCard food={food} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
