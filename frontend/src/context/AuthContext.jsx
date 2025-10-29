import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState((localStorage.getItem("vibeCuserData")) ? JSON.parse(localStorage.getItem("vibeCuserData")) : null);
  const [token, setToken] = useState(localStorage.getItem("vibeCtoken") || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("token : ", token)
    if (token) {
      const userData = JSON.parse(localStorage.getItem("vibeCuserData"));
      console.log("user data : ", userData)
      setUser(userData);
    }
    setLoading(false);
  }, [token]);

  const login = (userData, jwt) => {
    localStorage.setItem("vibeCuserData", JSON.stringify(userData));
    localStorage.setItem("vibeCtoken", jwt);
    setUser(userData);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem("vibeCtoken");
    localStorage.removeItem("vibeCuserData");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
