import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../lib/api';
import { AdminUser } from '../types/portfolio';

interface AuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(isAdminRoute);
  const checkedRef = useRef(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<{ admin: AdminUser }>('/auth/me');
      setAdmin(res.admin);
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only probe /api/auth/me on /admin routes to avoid 401 console errors on public pages
    if (isAdminRoute && !checkedRef.current) {
      checkedRef.current = true;
      refresh();
    }
  }, [isAdminRoute, refresh]);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ admin: AdminUser }>('/auth/login', { email, password });
    setAdmin(res.admin);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
