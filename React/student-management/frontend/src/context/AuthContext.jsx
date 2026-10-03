import { createContext, useContext, useEffect, useState } from "react";
import { loginAdmin, getCurrentAdmin } from "../services/authService";

const AuthContext = createContext(null);

// Use inside any component:  const { user, login, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check a saved token

  // On first load, if a token is saved, check that it is still valid
  useEffect(() => {
    const checkLogin = async () => {
      if (!localStorage.getItem("token")) {
        setLoading(false);
        return;
      }
      try {
        const admin = await getCurrentAdmin();
        setUser(admin);
      } catch (err) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkLogin();
  }, []);

  const login = async (email, password) => {
    const data = await loginAdmin(email, password);
    localStorage.setItem("token", data.token);
    setUser(data.admin);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};