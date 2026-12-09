
import React from "react";

const Sidebar = () => {
  const menuItems = [
    "🏠  Dashboard",
    "📝  My Tasks",
    "📁  Projects",
    "👥  Team Members",
    "📅  Calendar",
    "⚙️  Settings"
  ];

  return (
    <aside
      style={{
        width: "230px",
        minHeight: "calc(100vh - 70px)",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e5e7eb",
        padding: "25px 15px",
        boxSizing: "border-box"
      }}
    >
      <p style={{
        color: "#9ca3af",
        fontSize: "12px",
        fontWeight: "bold",
        paddingLeft: "12px"
      }}>
        MAIN MENU
      </p>

      {menuItems.map((item, index) => (
        <div
          key={item}
          style={{
            padding: "13px 12px",
            marginBottom: "7px",
            borderRadius: "8px",
            backgroundColor: index === 0 ? "#eff6ff" : "transparent",
            color: index === 0 ? "#2563eb" : "#4b5563",
            fontWeight: index === 0 ? "600" : "400",
            cursor: "pointer"
          }}
        >
          {item}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
