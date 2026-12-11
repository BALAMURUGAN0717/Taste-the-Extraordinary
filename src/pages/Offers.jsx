import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaCopy, FaArrowRight } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import FoodCard from '../components/FoodCard';

export default function Offers() {
  const { coupons, foods } = useRestaurant();
  const { showToast } = useToast();
  const [copiedCode, setCopiedCode] = useState('');

  const discountedDishes = foods.filter((f) => f.isCombo || f.discountPercent >= 15);

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast({ title: 'Copied Voucher', message: `${code} ready for checkout`, type: 'success' });
    setTimeout(() => setCopiedCode(''), 2500);
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
          <span className="es-eyebrow mb-1">Kitchen Privileges</span>
          <h1 className="display-5 fw-bold editorial-serif mt-1">Offers &amp; Promo Vouchers</h1>
          <p className="text-stone">
            Apply any active voucher code in your dining bag for instant bill reductions.
          </p>
        </div>

        <div className="row g-4 mb-5">
          {coupons
            .filter((c) => c.isActive)
            .map((coupon) => (
              <div key={coupon.id} className="col-md-6 col-lg-3">
                <div className="es-card h-100 p-4 d-flex flex-column justify-content-between border-top border-4 border-danger">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="badge bg-obsidian text-saffron fw-bold mono-code fs-6 px-3 py-1">
                        {coupon.code}
                      </span>
                      <span className="badge bg-sage-soft small">Active</span>
                    </div>

                    <h3 className="editorial-serif fw-bold text-dark mb-2">
                      {coupon.discountPercent
                        ? `${coupon.discountPercent}% OFF`
                        : `Flat ₹${coupon.discountFlat} OFF`}
                    </h3>
                    <p className="text-stone small mb-3">{coupon.description}</p>

                    <div className="p-2 px-3 rounded-2 bg-alabaster border border-es small text-stone mb-3">
                      <span className="d-block">
                        Min Order: <strong className="mono-code text-dark">₹{coupon.minOrderAmount || 0}</strong>
                      </span>
                      {coupon.maxDiscount > 0 && (
                        <span className="d-block">
                          Max Cap: <strong className="mono-code text-dark">₹{coupon.maxDiscount}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-sm btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <FaCheck className="text-sage" /> Copied
                      </>
                    ) : (
                      <>
                        <FaCopy /> Copy Voucher Code
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
        </div>

        <div className="mt-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
            <div>
              <span className="es-eyebrow mb-1">Value Selections</span>
              <h2 className="editorial-serif fw-bold m-0 mt-1">Chef-Discounted Plates &amp; Combos</h2>
            </div>
            <Link
              to="/menu"
              className="text-decoration-none text-terracotta fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1"
            >
              View Full Menu <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {discountedDishes.slice(0, 6).map((food) => (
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
