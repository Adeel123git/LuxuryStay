import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Configure axios default
axios.defaults.baseURL = "http://localhost:5000/api";
axios.defaults.withCredentials = true; // if backend sets cookies

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("ls_user");
    return stored ? JSON.parse(stored) : null;
  });

  // Keep localStorage and axios headers synced
  useEffect(() => {
    if (user) {
      localStorage.setItem("ls_user", JSON.stringify(user));
      const token = user.token || localStorage.getItem("ls_token");
      if (token) {
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        localStorage.setItem("ls_token", token);
      }
    } else {
      localStorage.removeItem("ls_user");
      localStorage.removeItem("ls_token");
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [user]);

  // Initial token sync on mount
  useEffect(() => {
    const token = localStorage.getItem("ls_token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post("/auth/login", { email, password });
      const userData = { ...(res.data.user || res.data), token: res.data.token };
      setUser(userData);
      return { ok: true };
    } catch (error) {
      const msg = error.response?.data?.message || "Invalid credentials or server error.";
      return { ok: false, error: msg };
    }
  };

  const adminLogin = async (email, password, masterKey) => {
    try {
      const res = await axios.post("/auth/admin/login", { email, password, masterKey });
      const adminData = { ...(res.data.admin || res.data), token: res.data.token };
      setUser(adminData);
      return { ok: true };
    } catch (error) {
      const msg = error.response?.data?.message || "Invalid admin credentials or master key.";
      return { ok: false, error: msg };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const res = await axios.post("/auth/register", { name, email, password });
      const userData = { ...(res.data.user || res.data), token: res.data.token };
      setUser(userData);
      return { ok: true };
    } catch (error) {
      const msg = error.response?.data?.message || "Registration failed or email exists.";
      return { ok: false, error: msg };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ls_user");
    localStorage.removeItem("ls_token");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, login, adminLogin, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
