"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getToken, getUser, clearAuth, getTokenExpiry } from "../lib/auth";

// Нэвтэрсэн хэрэглэгчийн мэдээллийг бүх компонентод хуваалцах Context
// Анхаар: энд зөвхөн username, role зэрэг нийтийн мэдээлэл хадгална.
// Password, JWT secret хадгалахгүй.
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  // localStorage зөвхөн browser дээр байдаг тул useEffect дотор уншина.
  // Login (saveAuth) болон Logout (clearAuth) нь "auth-change" event илгээдэг.
  useEffect(() => {
    const sync = () => {
      const token = getToken(); // хугацаа дууссан бол null буцаана
      setUser(token ? getUser() : null);
    };

    sync();
    window.addEventListener("auth-change", sync);
    return () => window.removeEventListener("auth-change", sync);
  }, []);

  // Token дуусах мөчид автоматаар гаргана (өмнөх лабораторийн Navbar-аас шилжүүлсэн)
  useEffect(() => {
    if (!user) return;
    const token = getToken();
    if (!token) return;

    const msLeft = getTokenExpiry(token) - Date.now();
    const timer = setTimeout(() => {
      clearAuth();
      alert("Нэвтрэх хугацаа дууслаа. Дахин нэвтэрнэ үү.");
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = "/login";
    }, msLeft);

    return () => clearTimeout(timer);
  }, [user]);

  // Logout: token-ийг устгаж Context-ийн user-ийг цэвэрлэнэ
  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}