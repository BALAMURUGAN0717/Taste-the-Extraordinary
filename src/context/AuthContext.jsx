import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/formatters';

const AuthContext = createContext();

const INITIAL_USERS = [
  {
    id: 'user-101',
    name: 'Aarav Menon',
    email: 'aarav.menon@embersaffron.in',
    password: 'feast2026',
    mobile: '+91 98401 23456',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    address: 'Residence 4B, Banyan Courtyard, Anna Nagar West',
    city: 'Chennai',
    pincode: '600040',
    addresses: [
      {
        id: 'addr-1',
        label: 'Home',
        street: 'Residence 4B, Banyan Courtyard, Anna Nagar West',
        city: 'Chennai',
        pincode: '600040',
        isDefault: true
      },
      {
        id: 'addr-2',
        label: 'Studio',
        street: 'Floor 3, Crest Pavilion, Khader Nawaz Khan Road',
        city: 'Chennai',
        pincode: '600006',
        isDefault: false
      }
    ],
    role: 'customer',
    joinedAt: '2026-06-14'
  }
];

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

export function AuthProvider({ children }) {
  const [usersDb, setUsersDb] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.USERS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.SESSION, null);
  });

  const isAuthenticated = Boolean(currentUser);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.USERS, usersDb);
  }, [usersDb]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SESSION, currentUser);
  }, [currentUser]);

  const login = (email, password) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return { success: false, message: 'Please enter both email and password.' };
    }

    const matched = usersDb.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!matched) {
      return {
        success: false,
        message: 'No account found with that email. Try the pre-filled demo account or register.'
      };
    }

    if (matched.password !== password) {
      return { success: false, message: 'Incorrect password. Please verify and try again.' };
    }

    const safeUser = sanitizeUser(matched);
    setCurrentUser(safeUser);
    return { success: true, message: `Welcome back, ${safeUser.name}!`, user: safeUser };
  };

  const loginAsDemoPatron = () => {
    const demo = usersDb[0] || INITIAL_USERS[0];
    const safeUser = sanitizeUser(demo);
    setCurrentUser(safeUser);
    return { success: true, message: `Signed in as ${safeUser.name}`, user: safeUser };
  };

  const register = (userData) => {
    const normalizedEmail = (userData.email || '').trim().toLowerCase();
    if (!userData.name || !normalizedEmail || !userData.password) {
      return { success: false, message: 'Please complete all required registration fields.' };
    }

    const exists = usersDb.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { success: false, message: 'An account with this email already exists. Please sign in.' };
    }

    const primaryAddress = {
      id: `addr-${Date.now()}`,
      label: 'Home',
      street: userData.address || '15, Banyan Avenue',
      city: userData.city || 'Chennai',
      pincode: userData.pincode || '600040',
      isDefault: true
    };

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name.trim(),
      email: normalizedEmail,
      password: userData.password,
      mobile: userData.mobile || '+91 98400 00000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=240&auto=format&fit=crop&q=80',
      address: primaryAddress.street,
      city: primaryAddress.city,
      pincode: primaryAddress.pincode,
      addresses: [primaryAddress],
      role: 'customer',
      joinedAt: new Date().toISOString().split('T')[0]
    };

    setUsersDb((prev) => [...prev, newUser]);
    const safeUser = sanitizeUser(newUser);
    setCurrentUser(safeUser);
    return { success: true, message: 'Account created! Welcome to Ember & Saffron.', user: safeUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedFields) => {
    if (!currentUser) return { success: false, message: 'Not signed in.' };

    const merged = { ...currentUser, ...updatedFields };
    setCurrentUser(merged);
    setUsersDb((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updatedFields } : u))
    );
    return { success: true, message: 'Profile changes saved successfully.' };
  };

  const addAddress = (addrData) => {
    if (!currentUser) return;
    const newAddr = {
      id: `addr-${Date.now()}`,
      label: addrData.label || 'Other',
      street: addrData.street,
      city: addrData.city,
      pincode: addrData.pincode,
      isDefault: Boolean(addrData.isDefault)
    };

    const existing = currentUser.addresses || [];
    const updatedAddresses = newAddr.isDefault
      ? [...existing.map((a) => ({ ...a, isDefault: false })), newAddr]
      : [...existing, newAddr];

    const extra = newAddr.isDefault
      ? { address: newAddr.street, city: newAddr.city, pincode: newAddr.pincode }
      : {};

    updateProfile({ addresses: updatedAddresses, ...extra });
  };

  const removeAddress = (addrId) => {
    if (!currentUser) return;
    const filtered = (currentUser.addresses || []).filter((a) => a.id !== addrId);
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0].isDefault = true;
    }
    updateProfile({ addresses: filtered });
  };

  const setDefaultAddress = (addrId) => {
    if (!currentUser) return;
    const updated = (currentUser.addresses || []).map((a) => ({
      ...a,
      isDefault: a.id === addrId
    }));
    const chosen = updated.find((a) => a.id === addrId);
    updateProfile({
      addresses: updated,
      ...(chosen ? { address: chosen.street, city: chosen.city, pincode: chosen.pincode } : {})
    });
  };

  const changePassword = (currentPassword, newPassword) => {
    if (!currentUser) return { success: false, message: 'Please sign in first.' };
    const storedUser = usersDb.find((u) => u.id === currentUser.id);
    if (storedUser && currentPassword && storedUser.password !== currentPassword) {
      return { success: false, message: 'Current password is incorrect.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters.' };
    }
    setUsersDb((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, password: newPassword } : u))
    );
    return { success: true, message: 'Password updated successfully.' };
  };

  const resetPasswordDemo = (email, newPass = 'feast2026') => {
    const normalized = (email || '').trim().toLowerCase();
    const exists = usersDb.some((u) => u.email.toLowerCase() === normalized);
    if (!exists) {
      return {
        success: true,
        message: `Demo reset prepared for ${email}. You can sign in using the demo account aarav.menon@embersaffron.in.`
      };
    }
    setUsersDb((prev) =>
      prev.map((u) => (u.email.toLowerCase() === normalized ? { ...u, password: newPass } : u))
    );
    return {
      success: true,
      message: `Password for ${email} has been reset for this demo session to "${newPass}".`
    };
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        usersCount: usersDb.length,
        isAuthenticated,
        login,
        loginAsDemoPatron,
        register,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        changePassword,
        resetPasswordDemo
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
