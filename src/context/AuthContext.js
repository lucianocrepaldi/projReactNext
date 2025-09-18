"use client";
import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

const AuthContext = createContext({
  isAuth: false,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = Cookies.get("authToken");
    setIsAuth(Boolean(token));
  }, []);

  const login = (token, days = 1) => {
    Cookies.set("authToken", token, { expires: days });
    setIsAuth(true);
  };

  const logout = () => {
    Cookies.remove("authToken");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
