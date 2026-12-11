import React, { useState } from 'react';
import {
  FaUser,
  FaLock,
  FaCheckCircle,
  FaSave,
  FaKey,
  FaMapMarkerAlt,
  FaPlus,
  FaTrash
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/validators';

export default function UserProfile() {
  const {
    currentUser,
    updateProfile,
    changePassword,
    addAddress,
    removeAddress,
    setDefaultAddress
  } = useAuth();
  const { showToast } = useToast();

  const [profileData, setProfileData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    mobile: currentUser?.mobile || '',
    address: currentUser?.address || '',
    city: currentUser?.city || '',
    pincode: currentUser?.pincode || ''
  });
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');

  const [newAddr, setNewAddr] = useState({
    label: 'Work',
    street: '',
    city: 'Chennai',
    pincode: '600006',
    isDefault: false
  });
  const [showAddrForm, setShowAddrForm] = useState(false);

  const [passData, setPassData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });
  const [passMsg, setPassMsg] = useState('');
  const [passErr, setPassErr] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');

    if (!profileData.name.trim() || !isValidEmail(profileData.email)) {
      setProfileErr('Please enter a valid name and email address.');
      return;
    }

    const res = updateProfile(profileData);
    if (res.success) {
      setProfileMsg(res.message);
      showToast({ title: 'Profile Saved', message: res.message, type: 'success' });
    } else {
      setProfileErr(res.message);
    }
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddr.street.trim() || !newAddr.city.trim()) return;
    addAddress(newAddr);
    setNewAddr({ label: 'Work', street: '', city: 'Chennai', pincode: '600006', isDefault: false });
    setShowAddrForm(false);
    showToast({ title: 'Address Added', message: 'Saved to your delivery book.', type: 'success' });
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassMsg('');
    setPassErr('');

    if (!passData.newPassword || passData.newPassword.length < 6) {
      setPassErr('New password must be at least 6 characters.');
      return;
    }
    if (passData.newPassword !== passData.confirmNewPassword) {
      setPassErr('New passwords do not match.');
      return;
    }

    const res = changePassword(passData.currentPassword, passData.newPassword);
    if (res.success) {
      setPassMsg(res.message);
      setPassData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      showToast({ title: 'Password Updated', message: res.message, type: 'success' });
    } else {
      setPassErr(res.message);
    }
  };

  const addresses = currentUser?.addresses || [];

  return (
    <div className="py-5">
      <div className="container">
        <div className="mb-4">
          <span className="es-eyebrow mb-1">Patron Settings</span>
          <h1 className="editorial-serif display-6 fw-bold mt-1">Profile, Addresses &amp; Security</h1>
        </div>

        <div className="row g-4">
          {/* Left: Personal Info & Saved Addresses */}
          <div className="col-lg-7">
            <div className="es-card p-4 p-md-5 mb-4">
              <h4 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es d-flex align-items-center gap-2">
                <FaUser className="text-terracotta" size={16} /> Personal Details
              </h4>

              {profileMsg && (
                <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                  <FaCheckCircle /> {profileMsg}
                </div>
              )}
              {profileErr && <div className="alert alert-danger py-2 px-3 small mb-3">{profileErr}</div>}

              <form onSubmit={handleProfileSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Mobile Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.mobile}
                      onChange={(e) => setProfileData({ ...profileData, mobile: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label small fw-semibold">Primary Street Address</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Pincode</label>
                    <input
                      type="text"
                      className="form-control mono-code"
                      value={profileData.pincode}
                      onChange={(e) => setProfileData({ ...profileData, pincode: e.target.value })}
                    />
                  </div>
                  <div className="col-12 pt-2">
                    <button type="submit" className="btn btn-ember px-4">
                      <FaSave /> Save Profile
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Saved Address Book */}
            <div className="es-card p-4 p-md-5">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-es">
                <h4 className="editorial-serif fw-bold m-0 d-flex align-items-center gap-2">
                  <FaMapMarkerAlt className="text-terracotta" size={16} /> Saved Delivery Book
                </h4>
                <button
                  type="button"
                  onClick={() => setShowAddrForm(!showAddrForm)}
                  className="btn btn-sm btn-outline-dark"
                >
                  <FaPlus size={11} /> Add Address
                </button>
              </div>

              {showAddrForm && (
                <form onSubmit={handleAddAddress} className="p-3 bg-alabaster border border-es rounded-3 mb-3">
                  <div className="row g-2">
                    <div className="col-sm-4">
                      <select
                        className="form-select form-select-sm"
                        value={newAddr.label}
                        onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                      >
                        <option>Home</option>
                        <option>Work</option>
                        <option>Studio</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Street, apartment, landmark..."
                        value={newAddr.street}
                        onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-sm-5">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="City"
                        value={newAddr.city}
                        onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-sm-4">
                      <input
                        type="text"
                        className="form-control form-control-sm mono-code"
                        placeholder="Pincode"
                        value={newAddr.pincode}
                        onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-sm-3">
                      <button type="submit" className="btn btn-sm btn-ember w-100">
                        Save
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="d-flex flex-column gap-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-3 bg-alabaster rounded-3 border border-es d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2"
                  >
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <strong className="small text-dark">{addr.label}</strong>
                        {addr.isDefault && <span className="badge bg-sage-soft small">Default</span>}
                      </div>
                      <small className="text-stone d-block">
                        {addr.street}, {addr.city} – {addr.pincode}
                      </small>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="btn btn-sm btn-outline-secondary py-1"
                        >
                          Set Default
                        </button>
                      )}
                      {addresses.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="btn btn-sm btn-outline-danger py-1"
                          aria-label="Remove address"
                        >
                          <FaTrash size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Security */}
          <div className="col-lg-5">
            <div className="es-card p-4 p-md-5">
              <h4 className="editorial-serif fw-bold mb-3 pb-2 border-bottom border-es d-flex align-items-center gap-2">
                <FaLock className="text-terracotta" size={16} /> Security &amp; Password
              </h4>

              {passMsg && (
                <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                  <FaCheckCircle /> {passMsg}
                </div>
              )}
              {passErr && <div className="alert alert-danger py-2 px-3 small mb-3">{passErr}</div>}

              <form onSubmit={handlePasswordSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Current Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="••••••••"
                    value={passData.currentPassword}
                    onChange={(e) => setPassData({ ...passData, currentPassword: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">New Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Minimum 6 characters"
                    value={passData.newPassword}
                    onChange={(e) => setPassData({ ...passData, newPassword: e.target.value })}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-semibold">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Repeat new password"
                    value={passData.confirmNewPassword}
                    onChange={(e) => setPassData({ ...passData, confirmNewPassword: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-obsidian w-100 py-2">
                  <FaKey /> Update Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
