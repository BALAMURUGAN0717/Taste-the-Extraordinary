import React from 'react';
import { Link } from 'react-router-dom';
import { FaAward, FaFire, FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import SafeImage from '../components/SafeImage';

export default function About() {
  const chefs = [
    {
      name: 'Chef Thangavelu Chettiar',
      title: 'Custodian of Copper-Handi & Chettinad Craft',
      experience: '34 Years Culinary Tenure',
      bio: 'Master of whole-spice dry roasting and slow-charcoal dum sealing using traditional cold-pressed oils.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=450&auto=format&fit=crop&q=80'
    },
    {
      name: 'Chef Rajeshwari Raman',
      title: 'Executive Culinary Director',
      experience: '21 Years Regional Gastronomy',
      bio: 'Leads stone-milled heirloom fermentations, farm-to-hearth vegetable tasting plates, and seasonal desserts.',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=450&auto=format&fit=crop&q=80'
    },
    {
      name: 'Chef Farhan Qureshi',
      title: 'Head of Open-Fire Tandoor & Wood Hearth',
      experience: '18 Years Wood-Fired & Awadhi Craft',
      bio: 'Blends Lucknowi slow-simmered gravies with 48-hour naturally leavened sourdough hearth techniques.',
      image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=450&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="py-5">
      <div className="container">
        {/* Story Split */}
        <div className="row align-items-center g-5 mb-5 pb-5 border-bottom border-es">
          <div className="col-lg-6">
            <span className="es-eyebrow mb-2">Our Culinary Heritage</span>
            <h1 className="display-4 fw-bold editorial-serif mt-1 mb-4">
              Where Open Ember Meets Artisanal Spice
            </h1>
            <p className="lead text-dark mb-3" style={{ fontSize: '1.08rem', lineHeight: '1.8' }}>
              Founded as an architectural tribute to live-fire cooking, <strong>Ember &amp; Saffron</strong>{' '}
              unites slow-steamed South &amp; North Indian copper-handi classics with modern wood-fired
              craft under one discerning roof.
            </p>
            <p className="text-stone mb-4" style={{ lineHeight: '1.8' }}>
              Every spice blend is roasted whole and milled in small batches each morning. We source
              aged Dehradun basmati, single-estate Anamalai peppercorns, pasture-raised meats, and A2
              cultured ghee—delivering uncompromising warmth whether you dine at our hearth counter or at home.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/menu" className="btn btn-ember">
                Explore the Menu <FaArrowRight size={12} />
              </Link>
              <Link to="/contact" className="btn btn-outline-dark">
                <FaCalendarAlt className="me-1" /> Reserve a Table
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="position-relative p-2 rounded-4 bg-white border border-es shadow-md">
              <SafeImage
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80"
                alt="Ember and Saffron Culinary Atelier"
                className="rounded-4 w-100 object-fit-cover"
                style={{ height: '420px' }}
              />
              <div
                className="position-absolute bottom-0 start-0 m-4 p-3 rounded-3 bg-obsidian text-white shadow-lg"
                style={{ maxWidth: '270px' }}
              >
                <div className="d-flex align-items-center gap-2 mb-1">
                  <FaFire className="text-saffron" />
                  <strong className="mono-code small">CHENNAI FLAGSHIP</strong>
                </div>
                <small className="text-white-50 d-block">
                  Open daily for lunch, dinner tasting flights, and express thermal delivery.
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="row g-4 mb-5 pb-5 border-bottom border-es">
          <div className="col-md-6">
            <div className="es-card p-4 p-lg-5 h-100">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-circle bg-terracotta-soft mb-3"
                style={{ width: '52px', height: '52px' }}
              >
                <FaAward size={22} />
              </div>
              <h3 className="editorial-serif fw-bold mb-3">Our Culinary Mission</h3>
              <p className="text-stone m-0" style={{ lineHeight: '1.8' }}>
                To honor slow, ingredient-first cooking in an era of rushed convenience—combining
                time-tested handi techniques, clean sourcing, and precision thermal packaging so every
                home delivery tastes like it just left the hearth.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-4 p-lg-5 bg-obsidian text-white rounded-4 shadow-md h-100">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-circle bg-brass-soft mb-3"
                style={{ width: '52px', height: '52px' }}
              >
                <FaFire size={22} />
              </div>
              <h3 className="editorial-serif fw-bold mb-3 text-white">Our Kitchen Vision</h3>
              <p className="text-white-50 m-0" style={{ lineHeight: '1.8' }}>
                To craft South India's most trusted contemporary culinary destination—where regional
                heritage, transparent nutrition, and effortless digital hospitality elevate everyday dining.
              </p>
            </div>
          </div>
        </div>

        {/* Culinary Architects */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '620px' }}>
          <span className="es-eyebrow mb-1">Kitchen Leadership</span>
          <h2 className="display-6 fw-bold editorial-serif mt-1">Meet Our Culinary Architects</h2>
          <p className="text-stone">
            The seasoned chefs guiding every ember, mortar, and sourdough batch.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {chefs.map((chef, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="es-card h-100 overflow-hidden">
                <SafeImage
                  src={chef.image}
                  alt={chef.name}
                  className="w-100 object-fit-cover"
                  style={{ height: '280px' }}
                />
                <div className="p-4 text-center">
                  <h4 className="editorial-serif fw-bold mb-1">{chef.name}</h4>
                  <span className="text-terracotta fw-semibold small d-block mb-2">{chef.title}</span>
                  <span className="badge bg-linen text-stone small mb-3">{chef.experience}</span>
                  <p className="text-stone small m-0" style={{ lineHeight: '1.7' }}>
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
