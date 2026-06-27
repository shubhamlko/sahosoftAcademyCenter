import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("sahosoft_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [purchasedCourses, setPurchasedCourses] = useState(() => {
    const saved = localStorage.getItem("sahosoft_purchased");
    return saved ? JSON.parse(saved) : [];
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("sahosoft_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sahosoft_user");
  };

  const updateProfile = (data) => {
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem("sahosoft_user", JSON.stringify(updated));
  };

  const purchaseCourses = (courses) => {
    const newPurchases = [
      ...purchasedCourses,
      ...courses.map(c => ({ ...c, progress: 0, watchHistory: [], purchasedAt: new Date().toISOString() }))
    ];
    setPurchasedCourses(newPurchases);
    localStorage.setItem("sahosoft_purchased", JSON.stringify(newPurchases));
  };

  const updateProgress = (courseId, progress) => {
    const updated = purchasedCourses.map(c =>
      c.id === courseId ? { ...c, progress } : c
    );
    setPurchasedCourses(updated);
    localStorage.setItem("sahosoft_purchased", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, purchasedCourses, purchaseCourses, updateProgress }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
