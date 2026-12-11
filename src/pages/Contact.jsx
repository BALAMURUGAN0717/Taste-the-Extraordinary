import React, { useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
  FaPaperPlane,
  FaCalendarAlt,
  FaUsers
} from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail, isValidPhone } from '../utils/validators';

export default function Contact() {
  const { addReservation } = useRestaurant();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('reservation'); // 'reservation' | 'inquiry'

  // Table Reservation Form
  const [resForm, setResForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.mobile || '',
    date: '2026-12-15',
    timeSlot: '07:30 PM',
    guests: '4',
    zone: 'Open Hearth Counter',
    notes: ''
  });
  const [resErrors, setResErrors] = useState({});
  const [resConfirmed, setResConfirmed] = useState(null);

  // General Inquiry Form
  const [inqForm, setInqForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.mobile || '',
    subject: 'Private Dining & Events',
    message: ''
  });
  const [inqErrors, setInqErrors] = useState({});
  const [inqSubmitted, setInqSubmitted] = useState(false);

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!resForm.name.trim()) errs.name = 'Guest name is required.';
    if (!isValidEmail(resForm.email)) errs.email = 'Valid email is required.';
    if (!isValidPhone(resForm.phone)) errs.phone = 'Valid 10-digit phone number is required.';
    if (!resForm.date) errs.date = 'Select a dining date.';

    if (Object.keys(errs).length > 0) {
      setResErrors(errs);
      return;
    }

    const created = addReservation({
      type: 'Table Reservation',
      name: resForm.name.trim(),
      email: resForm.email.trim(),
      phone: resForm.phone.trim(),
      date: resForm.date,
      timeSlot: resForm.timeSlot,
      guests: Number(resForm.guests),
      zone: resForm.zone,
      notes: resForm.notes.trim()
    });

    setResConfirmed(created);
    setResErrors({});
    showToast({
      title: 'Table Reserved',
      message: `${created.id} confirmed for ${resForm.guests} guests on ${resForm.date}.`,
      type: 'success'
    });
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!inqForm.name.trim()) errs.name = 'Please enter your name.';
    if (!isValidEmail(inqForm.email)) errs.email = 'Valid email is required.';
    if (!inqForm.message.trim()) errs.message = 'Please provide your message.';

    if (Object.keys(errs).length > 0) {
      setInqErrors(errs);
      return;
    }

    addReservation({
      type: 'Concierge Inquiry',
      name: inqForm.name.trim(),
      email: inqForm.email.trim(),
      phone: inqForm.phone.trim() || '—',
      subject: inqForm.subject,
      notes: inqForm.message.trim(),
      status: 'Open'
    });

    setInqSubmitted(true);
    setInqErrors({});
    setInqForm((prev) => ({ ...prev, message: '' }));
    showToast({
      title: 'Inquiry Sent',
      message: 'Our hospitality concierge has logged your message.',
      type: 'success'
    });
    setTimeout(() => setInqSubmitted(false), 5000);
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
          <span className="es-eyebrow mb-1">Hospitality &amp; Tables</span>
          <h1 className="display-5 fw-bold editorial-serif mt-1">Reservations &amp; Concierge</h1>
          <p className="text-stone">
            Book an evening at our Open Hearth Counter or send a private dining inquiry directly to our dining room desk.
          </p>
        </div>

        <div className="row g-5">
          {/* Left Coordinates Card */}
          <div className="col-lg-5">
            <div className="bg-obsidian text-white p-4 p-md-5 rounded-4 shadow-md h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="badge bg-brass-soft text-uppercase px-3 py-1 mb-3">Dining Rooms</span>
                <h3 className="editorial-serif fw-bold text-white mb-4">Ember &amp; Saffron Locations</h3>

                <div className="d-flex flex-column gap-4 text-white-50">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-umber text-saffron flex-shrink-0">
                      <FaMapMarkerAlt size={18} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Chennai Houses</strong>
                      <span className="small d-block mb-1">
                        <strong>Anna Nagar Flagship:</strong> 42, 2nd Avenue, Anna Nagar West, Chennai – 600040
                      </span>
                      <span className="small d-block">
                        <strong>Nungambakkam Atelier:</strong> 18, Khader Nawaz Khan Rd, Chennai – 600006
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-umber text-saffron flex-shrink-0">
                      <FaPhoneAlt size={18} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Direct Desk</strong>
                      <span className="small d-block">+91 98401 23456 (Table Desk)</span>
                      <span className="small d-block">+91 44 2626 7890 (Events &amp; Catering)</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-umber text-saffron flex-shrink-0">
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Email</strong>
                      <span className="small d-block">concierge@embersaffron.in</span>
                      <span className="small d-block">events@embersaffron.in</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 rounded-circle bg-umber text-saffron flex-shrink-0">
                      <FaClock size={18} />
                    </div>
                    <div>
                      <strong className="text-white d-block mb-1">Service Hours</strong>
                      <span className="small d-block">Monday – Sunday: 11:30 AM – 11:30 PM</span>
                      <span className="small d-block text-saffron">Complimentary valet parking available.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-top border-secondary border-opacity-50 small text-white-50">
                All table bookings &amp; inquiries sync directly to your Patron Dashboard and Admin Studio.
              </div>
            </div>
          </div>

          {/* Right Form Switcher */}
          <div className="col-lg-7">
            <div className="es-card p-4 p-md-5 h-100">
              <div className="d-flex gap-2 mb-4 pb-3 border-bottom border-es">
                <button
                  type="button"
                  onClick={() => setActiveTab('reservation')}
                  className={`btn btn-sm flex-fill py-2 ${
                    activeTab === 'reservation' ? 'btn-ember' : 'btn-outline-secondary'
                  }`}
                >
                  <FaCalendarAlt className="me-1" /> Book a Dine-In Table
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiry')}
                  className={`btn btn-sm flex-fill py-2 ${
                    activeTab === 'inquiry' ? 'btn-ember' : 'btn-outline-secondary'
                  }`}
                >
                  <FaPaperPlane className="me-1" /> Send General Inquiry
                </button>
              </div>

              {activeTab === 'reservation' ? (
                <>
                  <h3 className="editorial-serif fw-bold mb-1">Reserve Your Table</h3>
                  <p className="text-stone small mb-4">
                    Select your preferred dining zone, date, and evening seating slot.
                  </p>

                  {resConfirmed && (
                    <div className="alert alert-success d-flex align-items-start gap-2 mb-4">
                      <FaCheckCircle className="mt-1 flex-shrink-0" />
                      <div className="small">
                        <strong>Reservation Confirmed ({resConfirmed.id})</strong>
                        <div>
                          Table for {resConfirmed.guests} in <strong>{resConfirmed.zone}</strong> on{' '}
                          {resConfirmed.date} at {resConfirmed.timeSlot}.
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleReservationSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Guest Name *</label>
                        <input
                          type="text"
                          className={`form-control ${resErrors.name ? 'is-invalid' : ''}`}
                          value={resForm.name}
                          onChange={(e) => {
                            setResForm({ ...resForm, name: e.target.value });
                            setResErrors({ ...resErrors, name: '' });
                          }}
                          placeholder="Full name"
                        />
                        {resErrors.name && <div className="invalid-feedback">{resErrors.name}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Phone Number *</label>
                        <input
                          type="tel"
                          className={`form-control ${resErrors.phone ? 'is-invalid' : ''}`}
                          value={resForm.phone}
                          onChange={(e) => {
                            setResForm({ ...resForm, phone: e.target.value });
                            setResErrors({ ...resErrors, phone: '' });
                          }}
                          placeholder="+91 98400 00000"
                        />
                        {resErrors.phone && <div className="invalid-feedback">{resErrors.phone}</div>}
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">Email Address *</label>
                        <input
                          type="email"
                          className={`form-control ${resErrors.email ? 'is-invalid' : ''}`}
                          value={resForm.email}
                          onChange={(e) => {
                            setResForm({ ...resForm, email: e.target.value });
                            setResErrors({ ...resErrors, email: '' });
                          }}
                          placeholder="guest@example.com"
                        />
                        {resErrors.email && <div className="invalid-feedback">{resErrors.email}</div>}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Date *</label>
                        <input
                          type="date"
                          className={`form-control ${resErrors.date ? 'is-invalid' : ''}`}
                          value={resForm.date}
                          onChange={(e) => setResForm({ ...resForm, date: e.target.value })}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Time Slot</label>
                        <select
                          className="form-select"
                          value={resForm.timeSlot}
                          onChange={(e) => setResForm({ ...resForm, timeSlot: e.target.value })}
                        >
                          <option>12:30 PM</option>
                          <option>01:30 PM</option>
                          <option>07:00 PM</option>
                          <option>07:30 PM</option>
                          <option>08:30 PM</option>
                          <option>09:30 PM</option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">
                          <FaUsers className="me-1 text-terracotta" /> Party Size
                        </label>
                        <select
                          className="form-select"
                          value={resForm.guests}
                          onChange={(e) => setResForm({ ...resForm, guests: e.target.value })}
                        >
                          {[2, 4, 6, 8, 10, 12].map((n) => (
                            <option key={n} value={n}>
                              {n} Guests
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">Dining Zone</label>
                        <div className="d-flex flex-wrap gap-2">
                          {['Open Hearth Counter', 'Courtyard Terrace', "Private Chef's Salon"].map((zone) => (
                            <button
                              type="button"
                              key={zone}
                              onClick={() => setResForm({ ...resForm, zone })}
                              className={`btn btn-sm ${
                                resForm.zone === zone ? 'btn-obsidian' : 'btn-outline-secondary'
                              }`}
                            >
                              {zone}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">Occasion / Dietary Notes</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          placeholder="e.g. Birthday dessert, nut allergy, high chair..."
                          value={resForm.notes}
                          onChange={(e) => setResForm({ ...resForm, notes: e.target.value })}
                        />
                      </div>

                      <div className="col-12 pt-2">
                        <button type="submit" className="btn btn-ember py-3 px-4">
                          <FaCalendarAlt /> Confirm Table Reservation
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <h3 className="editorial-serif fw-bold mb-1">Concierge Message</h3>
                  <p className="text-stone small mb-4">
                    Share catering requests, celebration menus, or dining feedback.
                  </p>

                  {inqSubmitted && (
                    <div className="alert alert-success d-flex align-items-center gap-2 mb-4">
                      <FaCheckCircle />
                      <span className="small">
                        <strong>Inquiry Logged!</strong> Our dining manager will respond within 2 hours.
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleInquirySubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Full Name *</label>
                        <input
                          type="text"
                          className={`form-control ${inqErrors.name ? 'is-invalid' : ''}`}
                          value={inqForm.name}
                          onChange={(e) => {
                            setInqForm({ ...inqForm, name: e.target.value });
                            setInqErrors({ ...inqErrors, name: '' });
                          }}
                        />
                        {inqErrors.name && <div className="invalid-feedback">{inqErrors.name}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Email Address *</label>
                        <input
                          type="email"
                          className={`form-control ${inqErrors.email ? 'is-invalid' : ''}`}
                          value={inqForm.email}
                          onChange={(e) => {
                            setInqForm({ ...inqForm, email: e.target.value });
                            setInqErrors({ ...inqErrors, email: '' });
                          }}
                        />
                        {inqErrors.email && <div className="invalid-feedback">{inqErrors.email}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Phone (Optional)</label>
                        <input
                          type="tel"
                          className="form-control"
                          value={inqForm.phone}
                          onChange={(e) => setInqForm({ ...inqForm, phone: e.target.value })}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Subject</label>
                        <select
                          className="form-select"
                          value={inqForm.subject}
                          onChange={(e) => setInqForm({ ...inqForm, subject: e.target.value })}
                        >
                          <option>Private Dining &amp; Events</option>
                          <option>Corporate Catering</option>
                          <option>Allergens &amp; Nutrition</option>
                          <option>Dining Feedback</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">Message *</label>
                        <textarea
                          rows="4"
                          className={`form-control ${inqErrors.message ? 'is-invalid' : ''}`}
                          placeholder="Tell us about your event or inquiry..."
                          value={inqForm.message}
                          onChange={(e) => {
                            setInqForm({ ...inqForm, message: e.target.value });
                            setInqErrors({ ...inqErrors, message: '' });
                          }}
                        />
                        {inqErrors.message && <div className="invalid-feedback">{inqErrors.message}</div>}
                      </div>

                      <div className="col-12 pt-2">
                        <button type="submit" className="btn btn-ember py-3 px-4">
                          <FaPaperPlane /> Send Inquiry
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
