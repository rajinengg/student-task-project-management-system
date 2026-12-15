
import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AuthModal from "./components/AuthModal";

function App() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "Arial, sans-serif",
      color: "#111827"
    }}>
      <Header
        user={user}
        onLogin={() => setShowAuth(true)}
        onLogout={handleLogout}
      />

      <div style={{
        display: "flex",
        alignItems: "stretch"
      }}>
        <Sidebar />
        <Dashboard />
      </div>

      {/* {!user && (
        <div style={{
          position: "fixed",
          bottom: "22px",
          right: "22px",
          backgroundColor: "#eff6ff",
          color: "#1d4ed8",
          padding: "12px 16px",
          borderRadius: "8px",
          fontSize: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
        }}>
          Demo mode – Sign in to preview the authentication flow.
        </div>
      )} */}

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;
