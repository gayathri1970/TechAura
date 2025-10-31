import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import AdminDashboard from "./components/AdminDashboard";
import StaffPage from "./components/StaffPage";

function App() {
  const [user, setUser] = useState(localStorage.getItem("user") || null);

  const handleLogin = (role) => {
    localStorage.setItem("user", role);
    setUser(role);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("username"); // remove logged-in staff username
    setUser(null);
  };

  if (!user) return <LoginPage onLogin={handleLogin} />;
  if (user === "admin") return <AdminDashboard onLogout={handleLogout} />;
  if (user === "staff") return <StaffPage onLogout={handleLogout} />;

  return null;
}

export default App;
