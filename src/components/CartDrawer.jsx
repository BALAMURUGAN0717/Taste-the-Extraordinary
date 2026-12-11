import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimes, FaTrash, FaPlus, FaMinus, FaShoppingBag, FaArrowRight, FaMotorcycle } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import VegBadge from './VegBadge';
import SafeImage from './SafeImage';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartCount,
    subtotal,
    deliveryFee,
    discountAmount,
    totalAmount,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
    addToCart
  } = useCart();

  const { foods } = useRestaurant();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCartDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartDrawerOpen, closeCartDrawer]);

  if (!isCartDrawerOpen) return null;

  // Smart pairing upsells not yet in cart
  const cartIds = new Set(cartItems.map((i) => i.id));
  const pairings = foods
    .filter((f) => (f.category === 'beverages' || f.category === 'desserts') && !cartIds.has(f.id))
    .slice(0, 2);

  return (
    <div className="es-drawer-backdrop" onClick={closeCartDrawer} role="dialog" aria-label="Shopping Bag Drawer">
      <div className="es-drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="p-4 border-bottom border-es bg-alabaster d-flex align-items-center justify-content-between">
          <div>
            <h4 className="editorial-serif fw-bold m-0">Your Dining Bag ({cartCount})</h4>
            <small className="text-stone">Freshly prepared upon confirmation</small>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            className="btn btn-sm btn-outline-secondary rounded-circle p-2"
            aria-label="Close bag"
          >
            <FaTimes />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cartItems.length > 0 && (
          <div className="px-4 py-2 bg-linen border-bottom border-es">
            <div className="d-flex align-items-center gap-2 small mb-1">
              <FaMotorcycle className="text-terracotta" />
              {subtotal >= 500 ? (
                <span className="text-sage fw-bold">Complimentary express delivery unlocked!</span>
              ) : (
                <span className="text-dark">
                  Add <strong>₹{(500 - subtotal).toFixed(0)}</strong> more for free delivery
                </span>
              )}
            </div>
            <div className="progress" style={{ height: '5px' }}>
              <div
                className="progress-bar"
                style={{
                  width: `${Math.min(100, (subtotal / 500) * 100)}%`,
                  backgroundColor: subtotal >= 500 ? 'var(--es-sage)' : 'var(--es-terracotta)'
                }}
              />
            </div>
          </div>
        )}

        {/* Items Body */}
        <div className="flex-grow-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <div className="d-inline-flex p-4 rounded-circle bg-linen text-stone mb-3">
                <FaShoppingBag size={28} />
              </div>
              <h5 className="editorial-serif fw-bold mb-2">Your bag is currently empty</h5>
              <p className="text-stone small mb-4">
                Explore our wood-fired sourdoughs, copper-handi biriyanis, and seasonal coolers.
              </p>
              <Link to="/menu" onClick={closeCartDrawer} className="btn btn-ember btn-sm px-4">
                Explore Menu
              </Link>
            </div>
          ) : (
            <>
              <div className="d-flex flex-column gap-3 mb-4">
                {cartItems.map((item) => {
                  const key = item.cartKey || item.id;
                  return (
                    <div key={key} className="p-3 rounded-3 border border-es bg-alabaster d-flex gap-3">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="rounded-2 object-fit-cover flex-shrink-0"
                        style={{ width: '60px', height: '60px' }}
                      />
                      <div className="flex-grow-1 min-w-0">
                        <div className="d-flex justify-content-between align-items-start gap-2">
                          <div className="d-flex align-items-center gap-1 min-w-0">
                            <VegBadge isVeg={item.isVeg} />
                            <strong className="small text-dark text-truncate">{item.name}</strong>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(key)}
                            className="btn btn-link btn-sm text-danger p-0 border-0"
                            aria-label="Remove item"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>

                        {(item.portionSize || item.spiceLevel) && (
                          <small className="text-stone d-block mb-1" style={{ fontSize: '0.72rem' }}>
                            {item.portionSize || 'Regular'} · {item.spiceLevel || 'Medium'} Spice
                          </small>
                        )}

                        <div className="d-flex align-items-center justify-content-between mt-2">
                          <div className="d-inline-flex align-items-center border border-es rounded bg-white px-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(key, item.quantity - 1)}
                              className="btn btn-sm p-1 border-0 text-dark"
                            >
                              <FaMinus size={9} />
                            </button>
                            <span className="px-2 small fw-bold mono-code">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(key, item.quantity + 1)}
                              className="btn btn-sm p-1 border-0 text-dark"
                            >
                              <FaPlus size={9} />
                            </button>
                          </div>
                          <span className="fw-bold small text-dark mono-code">
                            ₹{(item.price * item.quantity).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pairing Suggestions */}
              {pairings.length > 0 && (
                <div className="pt-3 border-top border-es">
                  <span className="text-stone small fw-bold text-uppercase d-block mb-2" style={{ fontSize: '0.7rem' }}>
                    Complete Your Table
                  </span>
                  <div className="d-flex flex-column gap-2">
                    {pairings.map((p) => (
                      <div
                        key={p.id}
                        className="p-2 rounded-3 border border-es bg-white d-flex align-items-center justify-content-between gap-2"
                      >
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          <SafeImage
                            src={p.image}
                            alt={p.name}
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                          <div className="min-w-0">
                            <strong className="small d-block text-truncate">{p.name}</strong>
                            <small className="text-stone mono-code">₹{p.price}</small>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(p, 1)}
                          className="btn btn-sm btn-ember-outline py-1 px-2 flex-shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Totals */}
        {cartItems.length > 0 && (
          <div className="p-4 border-top border-es bg-alabaster">
            <div className="d-flex justify-content-between small text-stone mb-1">
              <span>Subtotal</span>
              <span className="mono-code text-dark">₹{subtotal.toFixed(2)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="d-flex justify-content-between small text-sage mb-1">
                <span>Promo Savings</span>
                <span className="mono-code fw-bold">-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="d-flex justify-content-between small text-stone mb-2">
              <span>Delivery</span>
              <span className="mono-code">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="d-flex justify-content-between fw-bold fs-5 text-dark mb-3 pt-2 border-top border-es">
              <span>Estimated Total</span>
              <span className="mono-code">₹{totalAmount.toFixed(2)}</span>
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                onClick={() => {
                  closeCartDrawer();
                  navigate('/cart');
                }}
                className="btn btn-outline-dark flex-fill"
              >
                Full Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  closeCartDrawer();
                  navigate('/checkout');
                }}
                className="btn btn-ember flex-fill"
              >
                Checkout <FaArrowRight size={12} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
