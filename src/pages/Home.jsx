import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaUtensils,
  FaFire,
  FaStar,
  FaAward,
  FaMotorcycle,
  FaSeedling,
  FaCheckCircle,
  FaCopy,
  FaCalendarAlt
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import FoodCard from '../components/FoodCard';
import SafeImage from '../components/SafeImage';

export default function Home() {
  const { foods, categories, coupons, getCategoryItemCount } = useRestaurant();
  const { showToast } = useToast();

  const [copiedCode, setCopiedCode] = useState('');
  const [activeTab, setActiveTab] = useState('signatures');

  const bestSellers = foods.filter((f) => f.isBestseller);
  const todaySpecials = foods.filter((f) => f.isSpecial).slice(0, 4);
  const chefChoices = foods.filter((f) => f.isChefChoice).slice(0, 4);
  const comboOffers = foods.filter((f) => f.isCombo || f.price >= 475).slice(0, 3);
  const popularCategories = categories.slice(0, 6);

  const tabbedDishes = (() => {
    if (activeTab === 'veg') return foods.filter((f) => f.isVeg).slice(0, 6);
    if (activeTab === 'biriyani')
      return foods.filter((f) => f.category === 'biriyani' || f.category === 'north-indian').slice(0, 6);
    if (activeTab === 'artisan')
      return foods.filter((f) => ['pizza', 'burgers', 'chinese', 'fried-rice'].includes(f.category)).slice(0, 6);
    if (activeTab === 'sweet')
      return foods.filter((f) => f.category === 'desserts' || f.category === 'beverages').slice(0, 6);
    return bestSellers.slice(0, 6);
  })();

  const handleCopyCoupon = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast({
      title: 'Promo Code Copied',
      message: `Use ${code} at checkout to unlock savings.`,
      type: 'success'
    });
    setTimeout(() => setCopiedCode(''), 2500);
  };

  const testimonials = [
    {
      name: 'Dr. K. Narayanan',
      role: 'Culinary Columnist',
      text: 'The Copper-Handi Mutton Dum Biriyani achieves rare balance—fragrant long-grain basmati and deeply spiced tender cuts with zero heaviness.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80'
    },
    {
      name: 'Shruti Sundar',
      role: 'Architect & Diner',
      text: 'Ordering the Madurai Kari Dosa and Almond-Gum Jigarthanda has become our Friday ritual. Thermal-sealed containers arrive crisp and aromatic.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80'
    },
    {
      name: 'Vikramaditya Rao',
      role: 'Creative Director',
      text: 'Having both 48-hour sourdough truffle pizzas and authentic Chettinad roasts at this caliber under one kitchen roof is extraordinary.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="pb-5">
      {/* 1. FULL-BLEED DARK ARCHITECTURAL HERO (Alternative Elevated Old Layout) */}
      <section
        className="position-relative py-5 py-lg-6 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(rgba(23, 20, 18, 0.88), rgba(23, 20, 18, 0.82)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80') center/cover no-repeat",
          minHeight: '84vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-umber border border-warning border-opacity-50 mb-3">
                <FaFire className="text-terracotta" />
                <span
                  className="small text-saffron fw-semibold text-uppercase"
                  style={{ letterSpacing: '0.14em' }}
                >
                  Ember &amp; Saffron · Artisanal Hearth
                </span>
              </div>

              <h1 className="display-3 fw-bold editorial-serif mb-3 text-white lh-sm">
                Taste the <br />
                <span className="text-saffron fst-italic">Extraordinary.</span>
              </h1>

              <p
                className="lead text-white-50 mb-4 pe-lg-4"
                style={{ fontSize: '1.14rem', lineHeight: '1.8' }}
              >
                Slow-steamed copper-handi dum biriyanis, stone-crushed Chettinad spices, 48-hour
                oak-fired sourdough pies, and house coolers crafted fresh over live embers for your
                table.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link to="/menu" className="btn btn-lg btn-ember px-4">
                  Order Now <FaArrowRight size={14} />
                </Link>
                <Link to="/categories" className="btn btn-lg btn-brass px-4">
                  <FaUtensils size={14} /> Explore Menu
                </Link>
                <Link
                  to="/contact"
                  className="btn btn-lg btn-outline-light px-4"
                >
                  <FaCalendarAlt size={14} /> Book a Table
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="d-flex flex-wrap gap-4 pt-3 border-top border-secondary border-opacity-50 text-white-50 small">
                <div className="d-flex align-items-center gap-2">
                  <FaStar className="text-saffron fs-5" />
                  <span>
                    <strong className="text-white">4.9 / 5.0</strong> (12k+ Reviews)
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaMotorcycle className="text-saffron fs-5" />
                  <span>
                    <strong className="text-white">30 Mins</strong> Thermal Delivery
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaAward className="text-saffron fs-5" />
                  <span>
                    <strong className="text-white">100%</strong> Pure A2 Ghee
                  </span>
                </div>
              </div>
            </div>

            {/* Right Framed Signature Dish Card (Classic Framed Preview) */}
            <div className="col-lg-5 d-none d-lg-block">
              <div
                className="position-relative p-2 rounded-4 shadow-lg"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(227, 178, 97, 0.35)'
                }}
              >
                <SafeImage
                  src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80"
                  alt="Copper-Handi Mutton Dum Biriyani"
                  className="rounded-4 w-100 object-fit-cover"
                  style={{ height: '420px' }}
                  loading="eager"
                />
                <Link
                  to="/food/food-1"
                  className="position-absolute bottom-0 start-0 m-4 p-3 rounded-3 bg-obsidian bg-opacity-90 border border-warning border-opacity-50 shadow-lg text-white text-decoration-none"
                  style={{ backdropFilter: 'blur(6px)', maxWidth: '295px' }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-1">
                    <span className="badge bg-terracotta-soft text-uppercase">Signature Plate</span>
                    <span className="text-saffron fw-bold mono-code">₹459</span>
                  </div>
                  <h5 className="editorial-serif fw-bold text-white mb-1">
                    Copper-Handi Mutton Dum Biriyani
                  </h5>
                  <p className="small text-white-50 m-0 text-truncate">
                    Slow-steamed with aged basmati &amp; saffron.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIAL OFFERS BANNER */}
      <section className="py-4 bg-obsidian text-white border-top border-bottom border-secondary border-opacity-25">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-lg-4 text-center text-lg-start">
              <span className="badge bg-terracotta-soft text-uppercase px-3 py-1 mb-1">
                Table Privileges
              </span>
              <h5 className="editorial-serif text-white m-0 fs-4">Active Kitchen Promo Codes</h5>
              <small className="text-white-50">Tap any code below to copy for checkout</small>
            </div>
            <div className="col-lg-8">
              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-end">
                {coupons
                  .filter((c) => c.isActive)
                  .map((coupon) => (
                    <button
                      type="button"
                      key={coupon.id}
                      onClick={() => handleCopyCoupon(coupon.code)}
                      className="btn btn-sm bg-umber text-white border border-secondary border-opacity-50 px-3 py-2 rounded-3 d-inline-flex align-items-center gap-3"
                      title="Click to copy promo code"
                    >
                      <div className="text-start">
                        <span className="text-saffron fw-bold mono-code d-block lh-1">
                          {coupon.code}
                        </span>
                        <small className="text-white-50" style={{ fontSize: '0.7rem' }}>
                          {coupon.discountPercent
                            ? `${coupon.discountPercent}% OFF`
                            : `Flat ₹${coupon.discountFlat} OFF`}
                        </small>
                      </div>
                      {copiedCode === coupon.code ? (
                        <FaCheckCircle className="text-success" />
                      ) : (
                        <FaCopy className="text-white-50" size={12} />
                      )}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR CATEGORIES */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="es-eyebrow mb-1">Cuisine Showcase</span>
              <h2 className="editorial-serif fw-bold display-6 mt-1 mb-0">Popular Categories</h2>
            </div>
            <Link
              to="/categories"
              className="text-decoration-none text-terracotta fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1"
            >
              View All {categories.length} Categories <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-2 row-cols-sm-3 row-cols-lg-6 g-3">
            {popularCategories.map((cat) => (
              <div key={cat.id} className="col">
                <Link to={`/menu?category=${cat.slug}`} className="es-category-tile">
                  <div className="es-category-thumb">
                    <SafeImage src={cat.image} alt={cat.name} />
                  </div>
                  <h6 className="editorial-serif fw-bold mb-1 fs-5 text-truncate w-100">
                    {cat.name}
                  </h6>
                  <small className="text-stone">{getCategoryItemCount(cat.slug)} Dishes</small>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST SELLING DISHES (With Live Interactive Filter Tabs) */}
      <section className="py-5 bg-white border-top border-bottom border-es">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
            <div>
              <span className="es-eyebrow mb-1">Guest Favorites</span>
              <h2 className="editorial-serif fw-bold display-6 mt-1 mb-0">Best Selling Dishes</h2>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {[
                { key: 'signatures', label: 'All Signatures' },
                { key: 'veg', label: 'Pure Veg' },
                { key: 'biriyani', label: 'Biriyani & Curries' },
                { key: 'artisan', label: 'Sourdough & Wok' },
                { key: 'sweet', label: 'Desserts & Coolers' }
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                    activeTab === tab.key ? 'btn-obsidian' : 'btn-outline-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {tabbedDishes.map((food) => (
              <div key={food.id} className="col">
                <FoodCard food={food} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4 pt-2">
            <Link to="/menu?filter=bestseller" className="btn btn-ember-outline px-4">
              Explore All Bestsellers <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TODAY'S HEARTH SPECIALS */}
      <section className="py-5">
        <div className="container">
          <div className="p-4 p-lg-5 rounded-4 bg-obsidian text-white shadow-lg border border-warning border-opacity-25">
            <div className="row align-items-center g-4">
              <div className="col-lg-4">
                <span className="badge bg-brass-soft text-uppercase px-3 py-1 mb-2">
                  Daily Curations
                </span>
                <h2 className="editorial-serif display-6 fw-bold text-white mb-3">
                  Today's Hearth Specials
                </h2>
                <p className="text-white-50 mb-4">
                  Every morning our chefs roast whole spices and handpick coastal catches for
                  limited-run signature plates.
                </p>
                <Link to="/menu?filter=special" className="btn btn-ember">
                  Order Today's Specials <FaArrowRight size={13} />
                </Link>
              </div>

              <div className="col-lg-8">
                <div className="row row-cols-1 row-cols-md-2 g-3">
                  {todaySpecials.map((food) => (
                    <div key={food.id} className="col">
                      <Link
                        to={`/food/${food.id}`}
                        className="p-3 rounded-3 bg-white text-dark text-decoration-none d-flex gap-3 align-items-center shadow-sm h-100"
                      >
                        <SafeImage
                          src={food.image}
                          alt={food.name}
                          className="rounded-3 object-fit-cover flex-shrink-0"
                          style={{ width: '84px', height: '84px' }}
                        />
                        <div className="flex-grow-1 min-w-0">
                          <h6 className="editorial-serif fw-bold fs-5 mb-1 text-truncate">
                            {food.name}
                          </h6>
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <span className="fw-bold text-dark mono-code">₹{food.price}</span>
                            {food.originalPrice > food.price && (
                              <span className="small text-stone text-decoration-line-through mono-code">
                                ₹{food.originalPrice}
                              </span>
                            )}
                          </div>
                          <span className="text-terracotta small fw-semibold">View Dish →</span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CHEF'S RECOMMENDATIONS */}
      <section className="py-5 bg-white border-top border-bottom border-es">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="es-eyebrow mb-1">Culinary Artistry</span>
              <h2 className="editorial-serif fw-bold display-6 mt-1 mb-0">Chef's Recommendations</h2>
            </div>
            <Link
              to="/menu?filter=chef"
              className="text-decoration-none text-terracotta fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1"
            >
              View Chef's Choices <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {chefChoices.map((food) => (
              <div key={food.id} className="col">
                <FoodCard food={food} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMBO OFFERS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '620px' }}>
            <span className="es-eyebrow mb-1">Curated Gatherings</span>
            <h2 className="editorial-serif fw-bold display-6 mt-1">Feast Boxes &amp; Combos</h2>
            <p className="text-stone small">
              Generously portioned meal bundles pairing signature biriyanis, smoked starters, and house sweets.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {comboOffers.map((combo) => (
              <div key={combo.id} className="col-lg-4 col-md-6">
                <div className="es-card h-100 overflow-hidden d-flex flex-column">
                  <div className="position-relative" style={{ height: '220px' }}>
                    <SafeImage src={combo.image} alt={combo.name} className="w-100 h-100 object-fit-cover" />
                    <span className="es-badge-discount position-absolute top-0 start-0 m-3">
                      {combo.isCombo ? 'Curated Feast Box' : 'Chef Signature'}
                    </span>
                  </div>
                  <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                    <div>
                      <h4 className="editorial-serif fw-bold mb-2">{combo.name}</h4>
                      <p className="text-stone small mb-3">{combo.description}</p>
                      {combo.ingredients && (
                        <div className="bg-alabaster border border-es p-2 px-3 rounded-3 mb-3 small text-stone">
                          <strong className="text-dark">Includes:</strong> {combo.ingredients.slice(0, 4).join(' · ')}
                        </div>
                      )}
                    </div>
                    <div className="d-flex align-items-center justify-content-between pt-3 border-top border-es mt-auto">
                      <div>
                        <span className="fs-4 fw-bold text-dark mono-code">₹{combo.price}</span>
                        {combo.originalPrice > combo.price && (
                          <span className="ms-2 text-stone text-decoration-line-through small mono-code">
                            ₹{combo.originalPrice}
                          </span>
                        )}
                      </div>
                      <Link to={`/food/${combo.id}`} className="btn btn-sm btn-ember px-3">
                        Order Combo
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DARK OBSIDIAN CRAFTSMANSHIP HIGHLIGHTS (Matching Classic Dark Section Rhythm) */}
      <section className="py-5 bg-obsidian text-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-saffron fw-bold text-uppercase small tracking-wide">
              The Ember &amp; Saffron Standard
            </span>
            <h2 className="editorial-serif display-6 fw-bold mt-1 text-white">
              Why Diners Choose Ember &amp; Saffron
            </h2>
          </div>

          <div className="row g-4">
            {[
              {
                icon: FaFire,
                title: 'Open-Flame Hearth',
                text: 'Copper handis sealed with dough and 48-hour sourdoughs blistered over white-oak embers.'
              },
              {
                icon: FaSeedling,
                title: '100% Pure A2 Ghee',
                text: 'Zero artificial colorings, zero MSG, and cold-pressed gingelly oils with stone-ground spices.'
              },
              {
                icon: FaMotorcycle,
                title: 'Thermal Aroma-Seal',
                text: 'Multi-chamber insulated containers keep dosas crisp and biriyanis steaming warm on arrival.'
              },
              {
                icon: FaAward,
                title: 'Five-Star Consistency',
                text: 'Crafted fresh to order by heritage culinary masters with over 12,400 verified diner reviews.'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="col-md-6 col-lg-3">
                  <div className="p-4 rounded-4 h-100 bg-umber border border-secondary border-opacity-25 text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{
                        width: '54px',
                        height: '54px',
                        backgroundColor: 'var(--es-terracotta)',
                        color: '#ffffff'
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h5 className="editorial-serif fw-bold text-white mb-2">{item.title}</h5>
                    <p className="small text-white-50 m-0">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="es-eyebrow mb-1">Guest Impressions</span>
            <h2 className="editorial-serif fw-bold display-6 mt-1">What Our Guests Say</h2>
          </div>

          <div className="row g-4">
            {testimonials.map((test, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="es-card h-100 p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex gap-1 text-brass mb-3">
                      {[...Array(test.rating)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <p className="text-stone small fst-italic mb-4" style={{ lineHeight: '1.75' }}>
                      "{test.text}"
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-3 pt-3 border-top border-es">
                    <SafeImage
                      src={test.avatar}
                      alt={test.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: '46px', height: '46px' }}
                    />
                    <div>
                      <h6 className="fw-bold mb-0 editorial-serif fs-5">{test.name}</h6>
                      <small className="text-stone">{test.role}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
