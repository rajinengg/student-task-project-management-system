
import React from "react";

const Header = ({ user, onLogin, onLogout }) => {
  const styles = {
    header: {
      height: "70px",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 30px",
      position: "sticky",
      top: 0,
      zIndex: 10
    },
    logo: {
      fontSize: "21px",
      fontWeight: "bold",
      color: "#2563eb"
    },
    button: {
      backgroundColor: "#2563eb",
      color: "#ffffff",
      border: "none",
      borderRadius: "8px",
      padding: "10px 18px",
      cursor: "pointer",
      fontWeight: "600"
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>StudyFlow</div>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <span style={{ fontSize: "20px" }}>🔔</span>

        {user ? (
          <>
            <span style={{ color: "#374151" }}>
              Welcome, {user.name}
            </span>
            <button style={styles.button} onClick={onLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <button style={styles.button} onClick={onLogin}>
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
