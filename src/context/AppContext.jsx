import React, { createContext, useMemo, useState } from "react";
import { doctors } from "../assets/assets";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  // Simple client-side auth state. Replace with your API/token handling.
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null); // 'user' | 'admin' | null
  const [user, setUser] = useState(null);
  const [currentDoctor, setCurrentDoctor] = useState(doctors?.[0] || null);

  const loginUser = async ({ email, password }) => {
    // TODO: Call your backend API here and set real token/role
    // const res = await fetch(`${BASE_URL}/auth/login`, { ... })
    setToken("demo-user-token");
    setRole("user");
    setUser({ email });
  };

  const loginDoctor = async ({ email, password }) => {
    // TODO: Replace with backend API call; choose actual doctor by email or id
    setToken("demo-doctor-token");
    setRole("doctor");
    setUser({ email });
    setCurrentDoctor(doctors?.[0] || null);
  };

  const loginAdmin = async ({ email, password }) => {
    // TODO: Call your backend admin login API
    setToken("demo-admin-token");
    setRole("admin");
    setUser({ email });
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setUser(null);
    setCurrentDoctor(null);
  };

  const value = useMemo(
    () => ({
      doctors,
      token,
      role,
      user,
      isLoggedIn: !!token,
      isAdmin: role === "admin",
      isDoctor: role === "doctor",
      currentDoctor,
      loginUser,
      loginAdmin,
      loginDoctor,
      logout,
    }),
    [token, role, user, currentDoctor]
  );

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider