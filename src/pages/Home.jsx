import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowRight, 
  FaUtensils, 
  FaFire, 
  FaCrown, 
  FaStar, 
  FaAward, 
  FaMotorcycle, 
  FaHeartbeat, 
  FaCheckCircle, 
  FaCopy 
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';

export default function Home() {
  const { foods, categories, coupons } = useRestaurant();
  const [copiedCode, setCopiedCode] = useState('');

  // Slices for each curated section
  const bestSellers = foods.filter(f => f.isBestseller).slice(0, 6);
  const todaySpecials = foods.filter(f => f.isSpecial).slice(0, 4);
  const chefRecommendations = foods.filter(f => f.isChefChoice).slice(0, 4);
  const comboOffers = foods.filter(f => f.isCombo || f.category === 'combo' || f.price > 450).slice(0, 3);
  const popularCategories = categories.slice(0, 8);

  const handleCopyCoupon = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 3000);
  };

  const testimonials = [
    {
      name: "Dr. K. Narayanan",
      role: "Heritage Food Critic",
      text: "Virundhu House delivers the most authentic Seeraga Samba and Awadhi Dum Biriyani in the city. The aromas remind me of royal Chettinad banquets. Absolute perfection!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
    },
    {
      name: "Shruti Sundar",
      role: "Gourmet Enthusiast",
      text: "The Madurai Kari Dosa and Jigarthanda combination is unbeatable! Packaging is royal, food arrives piping hot within 30 minutes, and the flavors are deeply comforting.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80"
    },
    {
      name: "Rajesh Kannan",
      role: "Corporate Executive",
      text: "We ordered the Royal Feast Non-Veg Combo for our family weekend dinner. Every single person was captivated by the rich taste and pure ghee richness. 10/10!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="home-page pb-5">
      {/* 1. HERO SECTION */}
      <section 
        className="position-relative py-5 py-lg-6 text-white overflow-hidden"
        style={{
          background: `linear-gradient(rgba(17, 18, 21, 0.88), rgba(17, 18, 21, 0.82)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&auto=format&fit=crop&q=80') center/cover no-repeat`,
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-dark bg-opacity-75 border border-warning mb-3">
                <FaCrown className="text-gold" />
                <span className="small text-gold fw-semibold tracking-wider text-uppercase" style={{ letterSpacing: '0.12em' }}>
                  Royal Dining Reimagined
                </span>
              </div>

              <h1 className="display-3 fw-bold serif-font mb-3 text-white lh-sm">
                Taste the <br />
                <span className="text-gold">Extraordinary.</span>
              </h1>

              <p className="lead text-white-50 mb-4 pe-lg-4" style={{ fontSize: '1.18rem', lineHeight: '1.8' }}>
                Immerse yourself in authentic royal culinary traditions. Slow-cooked copper handi dum biriyanis, fragrant Chettinad spices, succulent tandoor delicacies, and artisanal masterworks made fresh for your feast.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link to="/menu" className="btn btn-lg btn-royal">
                  Order Now <FaArrowRight />
                </Link>
                <Link to="/categories" className="btn btn-lg btn-royal-outline">
                  <FaUtensils /> Explore Menu
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="d-flex flex-wrap gap-4 pt-3 border-top border-secondary border-opacity-25 text-white-50 small">
                <div className="d-flex align-items-center gap-2">
                  <FaStar className="text-gold fs-5" />
                  <span><strong>4.9 / 5.0</strong> (12k+ Reviews)</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaMotorcycle className="text-gold fs-5" />
                  <span><strong>35 Mins</strong> Average Delivery</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaAward className="text-gold fs-5" />
                  <span><strong>100%</strong> Pure Cultured Ghee</span>
                </div>
              </div>
            </div>

            {/* Hero Featured Plate Preview */}
            <div className="col-lg-5 d-none d-lg-block">
              <div className="position-relative p-2 rounded-4" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(200, 157, 86, 0.3)' }}>
                <img
                  src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80"
                  alt="Virundhu Mutton Biriyani"
                  className="rounded-4 w-100 shadow-lg object-fit-cover"
                  style={{ height: '420px' }}
                />
                <div 
                  className="position-absolute bottom-0 start-0 m-4 p-3 rounded-3 bg-dark bg-opacity-90 border border-warning shadow-lg text-white"
                  style={{ backdropFilter: 'blur(6px)', maxWidth: '280px' }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-1">
                    <span className="badge-bestseller">Signature Dish</span>
                    <span className="text-gold fw-bold">₹449</span>
                  </div>
                  <h6 className="fw-bold mb-1 serif-font">Virundhu Mutton Dum Biriyani</h6>
                  <p className="small text-white-50 m-0 text-truncate">Slow-cooked in sealed brass handis.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIAL FOOD OFFERS BANNER */}
      <section className="py-4 bg-charcoal border-bottom border-secondary border-opacity-25">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-lg-4 text-center text-lg-start">
              <span className="badge bg-danger text-uppercase px-3 py-1 mb-1">Limited Royal Offer</span>
              <h5 className="serif-font text-white m-0">Grand Feast Savings</h5>
              <small className="text-white-50">Click any coupon below to copy code and apply at checkout!</small>
            </div>
            <div className="col-lg-8">
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-end">
                {coupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    onClick={() => handleCopyCoupon(coupon.code)}
                    className="p-2 px-3 rounded-3 border border-secondary border-opacity-50 bg-black bg-opacity-40 d-flex align-items-center gap-3 cursor-pointer text-white"
                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                    title="Click to copy code"
                  >
                    <div>
                      <span className="text-gold fw-bold brand-font d-block">{coupon.code}</span>
                      <small className="text-white-50" style={{ fontSize: '0.72rem' }}>
                        {coupon.discountPercent ? `${coupon.discountPercent}% OFF` : `Flat ₹${coupon.discountFlat} OFF`}
                      </small>
                    </div>
                    <button className="btn btn-sm btn-outline-warning p-1 px-2 border-0" aria-label="Copy code">
                      {copiedCode === coupon.code ? <FaCheckCircle className="text-success" /> : <FaCopy />}
                    </button>
                  </div>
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
              <span className="text-gold fw-semibold text-uppercase small tracking-wider">Cuisine Showcase</span>
              <h2 className="serif-font fw-bold mt-1 mb-0">Popular Categories</h2>
            </div>
            <Link to="/categories" className="text-decoration-none text-gold fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1">
              View All 13 Categories <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-2 row-cols-md-4 row-cols-lg-8 g-3">
            {popularCategories.map((cat) => (
              <div key={cat.id} className="col">
                <Link to={`/menu?category=${cat.slug}`} className="category-card">
                  <div className="category-img-box">
                    <img src={cat.image} alt={cat.name} className="category-img" loading="lazy" />
                  </div>
                  <h6 className="fw-bold mb-1 serif-font text-truncate w-100">{cat.name}</h6>
                  <small className="text-muted">{cat.itemCount || 6}+ Dishes</small>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST SELLING DISHES */}
      <section className="py-5 bg-white border-top border-bottom border-light">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <div className="d-flex align-items-center gap-2">
                <FaFire className="text-danger" />
                <span className="text-danger fw-semibold text-uppercase small tracking-wider">Customer Favorites</span>
              </div>
              <h2 className="serif-font fw-bold mt-1 mb-0">Best Selling Dishes</h2>
            </div>
            <Link to="/menu?filter=bestseller" className="text-decoration-none text-gold fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1">
              Explore All Bestsellers <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {bestSellers.map((food) => (
              <div key={food.id} className="col">
                <FoodCard food={food} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TODAY'S SPECIAL */}
      <section className="py-5">
        <div className="container">
          <div className="p-4 p-lg-5 rounded-4 bg-charcoal text-white position-relative overflow-hidden shadow-lg border border-warning border-opacity-25">
            <div className="row align-items-center g-4">
              <div className="col-lg-4">
                <span className="badge bg-gold text-dark fw-bold text-uppercase px-3 py-1 mb-2">Daily Curations</span>
                <h2 className="serif-font fw-bold text-white mb-3">Today's Royal Specials</h2>
                <p className="text-white-50 mb-4">
                  Every morning, our master chefs handpick the freshest coastal seafood and farm ingredients to craft limited special offerings.
                </p>
                <Link to="/menu?filter=special" className="btn btn-royal">
                  Order Today's Specials <FaArrowRight />
                </Link>
              </div>

              <div className="col-lg-8">
                <div className="row row-cols-1 row-cols-md-2 g-3">
                  {todaySpecials.map((food) => (
                    <div key={food.id} className="col">
                      <div className="p-3 rounded-3 bg-white text-dark d-flex gap-3 align-items-center shadow-sm">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="rounded-3 object-fit-cover"
                          style={{ width: '85px', height: '85px' }}
                        />
                        <div className="flex-grow-1 overflow-hidden">
                          <h6 className="fw-bold serif-font mb-1 text-truncate">{food.name}</h6>
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <span className="fw-bold text-dark">₹{food.price}</span>
                            {food.originalPrice > food.price && (
                              <span className="small text-muted text-decoration-line-through">₹{food.originalPrice}</span>
                            )}
                          </div>
                          <Link to={`/food/${food.id}`} className="text-gold small fw-semibold text-decoration-none">
                            View Dish →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CHEF'S RECOMMENDATIONS */}
      <section className="py-5 bg-white border-top border-bottom border-light">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="text-gold fw-semibold text-uppercase small tracking-wider">Culinary Artistry</span>
              <h2 className="serif-font fw-bold mt-1 mb-0">Chef's Recommendations</h2>
            </div>
            <Link to="/menu?filter=chef" className="text-decoration-none text-gold fw-semibold mt-2 mt-md-0 d-inline-flex align-items-center gap-1">
              View Chef's Choices <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {chefRecommendations.map((food) => (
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
          <div className="text-center max-w-xl mx-auto mb-5">
            <span className="text-gold fw-semibold text-uppercase small tracking-wider">Grand Banquets at Home</span>
            <h2 className="serif-font fw-bold mt-1">Royal Combo Offers</h2>
            <p className="text-muted small">Generously curated meal combos packed with signature biriyanis, starters, gravies, and desserts.</p>
          </div>

          <div className="row g-4 justify-content-center">
            {comboOffers.map((combo) => (
              <div key={combo.id} className="col-lg-4 col-md-6">
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden d-flex flex-column">
                  <div className="position-relative" style={{ height: '220px' }}>
                    <img src={combo.image} alt={combo.name} className="w-100 h-100 object-fit-cover" />
                    <span className="badge bg-danger position-absolute top-0 start-0 m-3 px-3 py-1 shadow-sm">
                      Mega Combo
                    </span>
                  </div>
                  <div className="card-body p-4 d-flex flex-column justify-content-between flex-grow-1 bg-white">
                    <div>
                      <h5 className="fw-bold serif-font mb-2">{combo.name}</h5>
                      <p className="text-muted small mb-3">{combo.description}</p>
                      {combo.ingredients && (
                        <div className="bg-light p-2 rounded-2 mb-3 small text-secondary">
                          <strong>Includes:</strong> {combo.ingredients.join(', ')}
                        </div>
                      )}
                    </div>
                    <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto">
                      <div>
                        <span className="fs-4 fw-bold text-dark">₹{combo.price}</span>
                        {combo.originalPrice > combo.price && (
                          <span className="ms-2 text-muted text-decoration-line-through small">₹{combo.originalPrice}</span>
                        )}
                      </div>
                      <Link to={`/food/${combo.id}`} className="btn btn-sm btn-royal px-3">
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

      {/* 8. RESTAURANT HIGHLIGHTS */}
      <section className="py-5 bg-charcoal text-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-gold fw-semibold text-uppercase small tracking-wider">The Virundhu Standard</span>
            <h2 className="serif-font fw-bold mt-1 text-white">Why Connoisseurs Choose Royal Feast</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-3 h-100 bg-white bg-opacity-10 border border-secondary border-opacity-25 text-center">
                <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                  <FaCrown size={24} />
                </div>
                <h5 className="serif-font fw-bold mb-2">Heritage Royal Recipes</h5>
                <p className="small text-white-50 m-0">Five generations of secret masala blends, authentic stone-ground spices, and slow charcoal dum cooking.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-3 h-100 bg-white bg-opacity-10 border border-secondary border-opacity-25 text-center">
                <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                  <FaHeartbeat size={24} />
                </div>
                <h5 className="serif-font fw-bold mb-2">100% Pure Cultured Ghee</h5>
                <p className="small text-white-50 m-0">Zero palm oil, zero artificial colors, and zero MSG. Only pure A2 cow ghee and cold-pressed sesame oil.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-3 h-100 bg-white bg-opacity-10 border border-secondary border-opacity-25 text-center">
                <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                  <FaMotorcycle size={24} />
                </div>
                <h5 className="serif-font fw-bold mb-2">Express Insulated Delivery</h5>
                <p className="small text-white-50 m-0">Delivered in multi-layer steam-locked thermal containers so your food arrives aromatic and piping hot.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-3 h-100 bg-white bg-opacity-10 border border-secondary border-opacity-25 text-center">
                <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                  <FaAward size={24} />
                </div>
                <h5 className="serif-font fw-bold mb-2">Five-Star Culinary Excellence</h5>
                <p className="small text-white-50 m-0">Voted best South Indian & Awadhi cuisine destination with over 15,000 delighted banquet guests.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-gold fw-semibold text-uppercase small tracking-wider">Patron Impressions</span>
            <h2 className="serif-font fw-bold mt-1">What Our Guests Say</h2>
          </div>

          <div className="row g-4">
            {testimonials.map((test, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card h-100 p-4 border-0 shadow-sm rounded-4 bg-white d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex gap-1 text-warning mb-3">
                      {[...Array(test.rating)].map((_, i) => (
                        <FaStar key={i} size={15} />
                      ))}
                    </div>
                    <p className="text-muted small fst-italic mb-4" style={{ lineHeight: '1.7' }}>
                      "{test.text}"
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-3 pt-3 border-top">
                    <img
                      src={test.avatar}
                      alt={test.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: '48px', height: '48px' }}
                    />
                    <div>
                      <h6 className="fw-bold mb-0 serif-font">{test.name}</h6>
                      <small className="text-muted">{test.role}</small>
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
