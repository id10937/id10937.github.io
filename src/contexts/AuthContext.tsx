import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { mockUser } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setUserRole: (role: UserRole) => void;
}

const AUTH_STORAGE_KEY = 'fundx_auth_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to get stored user from localStorage
const getStoredUser = (): User | null => {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error reading auth from localStorage:', e);
  }
  return null;
};

// Helper to save user to localStorage
const saveUser = (user: User | null) => {
  try {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch (e) {
    console.error('Error saving auth to localStorage:', e);
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getStoredUser());

  // Persist user changes to localStorage
  useEffect(() => {
    saveUser(user);
  }, [user]);

  const login = async (email: string, password: string, role: UserRole) => {
    // Simulate login - in production, this would call an API
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser = { ...mockUser, email, role };
    setUser(newUser);
  };

  const signup = async (email: string, password: string, name: string, role: UserRole) => {
    // Simulate signup
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role,
      verified: false,
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const setUserRole = (role: UserRole) => {
    if (user) {
      setUser({ ...user, role });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      setUserRole,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
