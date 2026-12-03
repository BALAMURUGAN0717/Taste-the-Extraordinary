import React from 'react';
import { Link } from 'react-router-dom';
import { FaCrown, FaAward, FaHeartbeat, FaUtensils, FaStar, FaArrowRight } from 'react-icons/fa';

export default function About() {
  const chefs = [
    {
      name: "Chef Thangavelu Chettiar",
      title: "Grand Culinary Custodian",
      experience: "35+ Years in Chettinad & Dum Cuisine",
      bio: "Bearer of 5 generations of spice blending secrets. Master of slow dum cooking in sealed copper handis.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80"
    },
    {
      name: "Chef Rajeshwari Raman",
      title: "Executive Master of Flavors",
      experience: "20+ Years in Traditional Banquets",
      bio: "Crafts artisanal masala pastes using ancestral stone mortars. Oversees all vegetarian royal delicacies.",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&auto=format&fit=crop&q=80"
    },
    {
      name: "Chef Farhan Qureshi",
      title: "Head of Awadhi & Tandoori Kitchen",
      experience: "18+ Years in Royal Awadhi Gastronomy",
      bio: "Descendant of Lucknow court culinary lineages, specialist in melt-in-mouth kebabs and Mughlai gravies.",
      image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="py-5">
      <div className="container">
        {/* Story Section */}
        <div className="row align-items-center g-5 mb-5 pb-5 border-bottom">
          <div className="col-lg-6">
            <span className="text-gold fw-semibold text-uppercase small tracking-wider">Five Generations of Gastronomy</span>
            <h1 className="display-4 fw-bold serif-font mt-2 mb-4">
              The Legend of Virundhu House
            </h1>
            <p className="lead text-dark mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              Founded on the cherished South Indian tradition of <em>Virundhombal</em> (sacred, lavish hospitality), Royal Feast by Virundhu House preserves the grand banquet feasts once served in royal durbars and palace courtyards.
            </p>
            <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
              We believe food is not merely sustenance—it is a regal celebration. From aged Dehradun basmati rice and Seeraga samba grains to hand-ground black pepper from the Anamalai hills and pure cultured A2 cow ghee, our kitchen honors ancestral methods without compromise.
            </p>
            <div className="d-flex gap-3">
              <Link to="/menu" className="btn btn-royal">
                Explore The Menu <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-outline-dark">
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="position-relative">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"
                alt="Virundhu House Kitchen"
                className="rounded-4 shadow-lg w-100 object-fit-cover"
                style={{ height: '420px' }}
              />
              <div 
                className="position-absolute bottom-0 start-0 m-4 p-3 rounded-3 bg-dark text-white border border-warning shadow-lg"
                style={{ maxWidth: '260px' }}
              >
                <div className="d-flex align-items-center gap-2 mb-1">
                  <FaCrown className="text-gold fs-5" />
                  <strong className="brand-font">ESTD. 1978</strong>
                </div>
                <small className="text-white-50 d-block">Over 4 Decades of Unrivaled Hospitality & Heritage Flavors.</small>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="row g-4 mb-5 pb-5 border-bottom">
          <div className="col-md-6">
            <div className="p-4 p-lg-5 bg-white rounded-4 shadow-sm border h-100">
              <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                <FaAward size={24} />
              </div>
              <h3 className="serif-font fw-bold mb-3">Our Sacred Mission</h3>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                To serve every patron with the reverence of royal guests, presenting authentic Indian dishes crafted solely from wholesome ingredients, stone-ground masalas, and genuine artisanal ghee—delivered swiftly with imperial perfection.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-4 p-lg-5 bg-charcoal text-white rounded-4 shadow-sm border border-warning border-opacity-25 h-100">
              <div className="d-inline-flex p-3 rounded-circle bg-gold text-dark mb-3">
                <FaCrown size={24} />
              </div>
              <h3 className="serif-font fw-bold mb-3 text-white">Our Regal Vision</h3>
              <p className="text-white-50" style={{ lineHeight: '1.8' }}>
                To stand as the global benchmark of royal Indian cuisine, bringing heritage hospitality into contemporary homes through seamless technology, sustainable eco-packaging, and unwavering culinary craftsmanship.
              </p>
            </div>
          </div>
        </div>

        {/* Master Chefs */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Masters of the Craft</span>
          <h2 className="display-6 fw-bold serif-font mt-1">Our Culinary Architects</h2>
          <p className="text-muted">Meet the seasoned master chefs who lead our copper handi kitchens every sunrise.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {chefs.map((chef, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 rounded-4 overflow-hidden shadow-sm bg-white">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-100 object-fit-cover"
                  style={{ height: '280px' }}
                />
                <div className="card-body p-4 text-center">
                  <h5 className="fw-bold serif-font mb-1">{chef.name}</h5>
                  <span className="text-gold fw-semibold small d-block mb-2">{chef.title}</span>
                  <span className="badge bg-light text-secondary border small mb-3">{chef.experience}</span>
                  <p className="text-muted small m-0" style={{ lineHeight: '1.7' }}>
                    {chef.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
