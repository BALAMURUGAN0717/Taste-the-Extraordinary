import React, { useState } from 'react';
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaCheckCircle, 
  FaPaperPlane, 
  FaUtensils 
} from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Dining Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required.';
    if (!formData.message.trim()) errs.message = 'Please provide your message.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Dining Inquiry',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Royal Hospitality Desk</span>
          <h1 className="display-5 fw-bold serif-font mt-1">Get in Touch</h1>
          <p className="text-muted">For table banquet reservations, corporate catering, or dining inquiries, our concierge is at your service.</p>
        </div>

        <div className="row g-5">
          {/* Contact Details Column */}
          <div className="col-lg-5">
            <div className="bg-charcoal text-white p-4 p-md-5 rounded-4 shadow-lg border border-warning border-opacity-25 h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="badge bg-gold text-dark fw-bold text-uppercase px-3 py-1 mb-3">Concierge Desk</span>
                <h3 className="serif-font fw-bold text-white mb-4">Royal Feast Headquarters</h3>

                <div className="d-flex flex-column gap-4 text-white-50">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-white bg-opacity-10 text-gold flex-shrink-0">
                      <FaMapMarkerAlt size={20} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Palace Locations</strong>
                      <span className="small d-block mb-1">
                        <strong>Anna Nagar Flagship:</strong> No. 42, 2nd Avenue, Anna Nagar West, Chennai - 600040
                      </span>
                      <span className="small d-block">
                        <strong>Alwarpet Grand:</strong> 18, TTK Road, Alwarpet, Chennai - 600018
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-white bg-opacity-10 text-gold flex-shrink-0">
                      <FaPhoneAlt size={20} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Direct Royal Hotline</strong>
                      <span className="small d-block">+91 98401 23456 (Table Reservations)</span>
                      <span className="small d-block">+91 44 2626 7890 (Customer Care)</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-white bg-opacity-10 text-gold flex-shrink-0">
                      <FaEnvelope size={20} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Electronic Mail</strong>
                      <span className="small d-block">concierge@virundhuhouse.com</span>
                      <span className="small d-block">events@royalfeast.in</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-white bg-opacity-10 text-gold flex-shrink-0">
                      <FaClock size={20} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Operating Hours</strong>
                      <span className="small d-block">Monday – Sunday: 11:30 AM – 11:30 PM</span>
                      <span className="small d-block text-gold">Kitchen operates continuously through lunch & dinner.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-top border-secondary border-opacity-50 text-white-50 small">
                ⭐️ Valet parking available at both locations.
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="col-lg-7">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border h-100">
              <h3 className="serif-font fw-bold mb-2">Send Us an Inquiry</h3>
              <p className="text-muted small mb-4">
                Fill in your details below and our dining manager will reach out within 2 hours.
              </p>

              {submitted && (
                <div className="alert alert-success d-flex align-items-center gap-2 mb-4 p-3 rounded-3">
                  <FaCheckCircle className="text-success fs-5" />
                  <div>
                    <strong>Message Delivered to Concierge!</strong>
                    <div className="small">We have registered your inquiry and our team will get back to you shortly.</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Your Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. S. Ramanathan"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="+91 98400 00000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Inquiry Subject</label>
                    <select
                      name="subject"
                      className="form-select"
                      value={formData.subject}
                      onChange={handleChange}
                    >
                      <option value="General Dining Inquiry">General Dining Inquiry</option>
                      <option value="Banquet & Party Booking">Banquet & Party Booking</option>
                      <option value="Corporate Catering">Corporate Catering</option>
                      <option value="Feedback & Suggestions">Feedback & Suggestions</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Your Message *</label>
                    <textarea
                      rows="4"
                      name="message"
                      className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                      placeholder="Please share guest count, preferred date, or any culinary preferences..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                    {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                  </div>

                  <div className="col-12 pt-2">
                    <button type="submit" className="btn btn-royal py-3 px-4 d-inline-flex align-items-center gap-2">
                      <FaPaperPlane /> Send Message to Concierge
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
