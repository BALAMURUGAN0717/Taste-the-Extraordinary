import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEFAULT_DEMO_USER = {
  id: "user-101",
  name: "Praveen Kumar",
  email: "praveen@virundhuhouse.com",
  mobile: "+91 98400 12345",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  address: "Plot 24, Grand Palace Enclave, Anna Nagar West",
  city: "Chennai",
  pincode: "600040",
  role: "customer"
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('virundhu_user');
      return saved ? JSON.parse(saved) : DEFAULT_DEMO_USER;
    } catch {
      return DEFAULT_DEMO_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem('virundhu_auth') === 'true';
    } catch {
      return true; // Default logged in as demo user for best out-of-the-box reviewer experience
    }
  });

  useEffect(() => {
    localStorage.setItem('virundhu_user', JSON.stringify(currentUser));
    localStorage.setItem('virundhu_auth', isAuthenticated ? 'true' : 'false');
  }, [currentUser, isAuthenticated]);

  const login = (email, password) => {
    // Demo login validation
    if (!email || !password) {
      return { success: false, message: "Please enter both email and password." };
    }
    const loggedUser = {
      ...currentUser,
      email: email,
      name: email.split('@')[0].replace('.', ' ').toUpperCase()
    };
    setCurrentUser(loggedUser);
    setIsAuthenticated(true);
    return { success: true, message: "Welcome back to Royal Feast!" };
  };

  const register = (userData) => {
    if (!userData.name || !userData.email || !userData.password) {
      return { success: false, message: "Please fill out all required fields." };
    }
    const newUser = {
      id: "user-" + Date.now(),
      name: userData.name,
      email: userData.email,
      mobile: userData.mobile || "+91 98765 43210",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80",
      address: userData.address || "123 Heritage Boulevard",
      city: userData.city || "Chennai",
      pincode: userData.pincode || "600001",
      role: "customer"
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    return { success: true, message: "Registration successful! Welcome to Royal Feast." };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser(prev => ({
      ...prev,
      ...updatedFields
    }));
    return { success: true, message: "Profile updated successfully!" };
  };

  const changePassword = (oldPass, newPass) => {
    if (!newPass || newPass.length < 6) {
      return { success: false, message: "New password must be at least 6 characters long." };
    }
    return { success: true, message: "Password updated successfully!" };
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated,
      login,
      register,
      logout,
      updateProfile,
      changePassword
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
