
import React, { useState } from "react";

const AuthModal = ({ onClose, onLogin }) => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register" && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Frontend demonstration only; no real account is created.
    onLogin({
      name: mode === "register" ? name : email.split("@")[0],
      email
    });
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none"
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    color: "#374151",
    fontWeight: "600",
    marginBottom: "7px"
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15,23,42,0.65)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "16px",
        zIndex: 100
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#ffffff",
          width: "100%",
          maxWidth: "420px",
          borderRadius: "16px",
          padding: "32px",
          boxSizing: "border-box",
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
          position: "relative"
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close authentication modal"
          style={{
            position: "absolute",
            right: "18px",
            top: "15px",
            border: "none",
            background: "transparent",
            fontSize: "23px",
            cursor: "pointer",
            color: "#6b7280"
          }}
        >
          ×
        </button>

        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ fontSize: "35px" }}>🎓</div>

          <h2 style={{ color: "#111827", margin: "8px 0" }}>
            {mode === "login" ? "Welcome Back!" : "Create Your Account"}
          </h2>

          <p style={{ color: "#6b7280", fontSize: "13px" }}>
            {mode === "login"
              ? "Sign in to manage your academic activities."
              : "Join StudyFlow and organize your academic work."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Full Name</label>
              <input
                style={inputStyle}
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Email Address</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="student@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label style={labelStyle}>Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p style={{
              color: "#dc2626",
              fontSize: "13px",
              margin: "8px 0"
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "12px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer"
            }}
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#6b7280",
          marginTop: "22px"
        }}>
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            style={{
              border: "none",
              background: "none",
              color: "#2563eb",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {mode === "login" ? "Create Account" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
