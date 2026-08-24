import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ customer: null, token: null });
  async function login(email) {
    const response = await fetch('http://localhost:5000/api/v1/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    setAuth(result.data);
  }
  return <AuthContext.Provider value={{ ...auth, login, logout: () => setAuth({ customer: null, token: null }) }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
