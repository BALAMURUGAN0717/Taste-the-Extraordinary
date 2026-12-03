import React, { useState } from 'react';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaLock, 
  FaCheckCircle, 
  FaSave, 
  FaKey 
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function UserProfile() {
  const { currentUser, updateProfile, changePassword } = useAuth();

  // Profile Form State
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

  // Password Form State
  const [passData, setPassData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });

  const [passMsg, setPassMsg] = useState('');
  const [passErr, setPassErr] = useState('');

  const handleProfileChange = (e) => {
    setProfileData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');

    if (!profileData.name.trim() || !profileData.email.trim()) {
      setProfileErr('Name and Email are required.');
      return;
    }

    const res = updateProfile(profileData);
    if (res.success) {
      setProfileMsg('Your profile was updated successfully!');
      setTimeout(() => setProfileMsg(''), 4000);
    } else {
      setProfileErr(res.message);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassMsg('');
    setPassErr('');

    if (!passData.newPassword || passData.newPassword.length < 6) {
      setPassErr('New password must be at least 6 characters long.');
      return;
    }
    if (passData.newPassword !== passData.confirmNewPassword) {
      setPassErr('Passwords do not match.');
      return;
    }

    const res = changePassword(passData.currentPassword, passData.newPassword);
    if (res.success) {
      setPassMsg('Your password was updated successfully!');
      setPassData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setTimeout(() => setPassMsg(''), 4000);
    } else {
      setPassErr(res.message);
    }
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="max-w-xl mb-4">
          <span className="text-gold fw-semibold text-uppercase small tracking-wider">Patron Portal</span>
          <h1 className="display-6 fw-bold serif-font mt-1">Profile & Account Settings</h1>
          <p className="text-muted small">Update your delivery address and security preferences.</p>
        </div>

        <div className="row g-4">
          {/* Left: Edit Profile */}
          <div className="col-lg-7">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border">
              <h4 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2">
                <FaUser className="text-gold" /> Personal & Delivery Information
              </h4>

              {profileMsg && (
                <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                  <FaCheckCircle /> {profileMsg}
                </div>
              )}
              {profileErr && (
                <div className="alert alert-danger py-2 px-3 small mb-3">{profileErr}</div>
              )}

              <form onSubmit={handleProfileSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={profileData.name}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={profileData.email}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Mobile Number</label>
                    <input
                      type="text"
                      name="mobile"
                      className="form-control"
                      value={profileData.mobile}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      value={profileData.city}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">Default Delivery Address</label>
                    <textarea
                      rows="2"
                      name="address"
                      className="form-control"
                      value={profileData.address}
                      onChange={handleProfileChange}
                    ></textarea>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      className="form-control"
                      value={profileData.pincode}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="col-12 pt-3">
                    <button type="submit" className="btn btn-royal py-2 px-4 d-inline-flex align-items-center gap-2">
                      <FaSave /> Save Profile Changes
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Change Password */}
          <div className="col-lg-5">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border">
              <h4 className="serif-font fw-bold mb-3 pb-2 border-bottom d-flex align-items-center gap-2">
                <FaLock className="text-gold" /> Change Password
              </h4>

              {passMsg && (
                <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                  <FaCheckCircle /> {passMsg}
                </div>
              )}
              {passErr && (
                <div className="alert alert-danger py-2 px-3 small mb-3">{passErr}</div>
              )}

              <form onSubmit={handlePasswordSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Current Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="••••••••"
                    value={passData.currentPassword}
                    onChange={(e) => setPassData(p => ({ ...p, currentPassword: e.target.value }))}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">New Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Min 6 characters"
                    value={passData.newPassword}
                    onChange={(e) => setPassData(p => ({ ...p, newPassword: e.target.value }))}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Confirm new password"
                    value={passData.confirmNewPassword}
                    onChange={(e) => setPassData(p => ({ ...p, confirmNewPassword: e.target.value }))}
                  />
                </div>

                <button type="submit" className="btn btn-dark w-100 py-2 d-flex align-items-center justify-content-center gap-2">
                  <FaKey /> Update Password
                </button>
              </form>

              <div className="p-3 bg-light rounded-3 mt-4 text-muted small border">
                <strong>Patron Account Info:</strong>
                <p className="m-0 mt-1" style={{ fontSize: '0.75rem' }}>
                  Your account stores your dining history and delivers exclusive festival banquet discount codes directly to your inbox.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
