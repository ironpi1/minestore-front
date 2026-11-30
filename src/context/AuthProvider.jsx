import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { clearStoredAuth, getStoredAuth, saveAuth } from '../utils/storage';
import { decodeToken } from '../utils/jwt';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getStoredAuth);

  const login = useCallback((authData) => {
    const savedSession = saveAuth(authData);
    setSession(savedSession);
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setSession(null);
  }, []);

  useEffect(() => {
    const exp = decodeToken(session?.token)?.exp;
    if (typeof exp !== 'number' || !Number.isFinite(exp)) return undefined;

    const expiresAt = exp * 1000;
    let timeoutId;
    const expireSession = () => {
      const remaining = expiresAt - Date.now();
      if (remaining <= 0) {
        logout();
        return;
      }
      timeoutId = window.setTimeout(expireSession, Math.min(remaining, 2147483647));
    };

    expireSession();
    return () => window.clearTimeout(timeoutId);
  }, [session, logout]);

  const value = useMemo(() => ({
    token: session?.token ?? null,
    role: session?.role ?? null,
    userId: session?.userId ?? null,
    isAuthenticated: Boolean(session?.token),
    login,
    logout,
  }), [session, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;