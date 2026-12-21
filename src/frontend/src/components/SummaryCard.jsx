
import React from "react";

const SummaryCard = ({ title, value, description, icon, color }) => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "22px",
        flex: "1",
        minWidth: "150px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
      }}
    >
      <div style={{
        display: "flex",
        justifyContent: "space-between"
      }}>
        <span style={{ color: "#6b7280", fontSize: "14px" }}>
          {title}
        </span>
        <span style={{ fontSize: "23px" }}>{icon}</span>
      </div>

      <h2 style={{
        fontSize: "30px",
        margin: "15px 0 5px",
        color: "#111827"
      }}>
        {value}
      </h2>

      <p style={{
        fontSize: "12px",
        color: color,
        margin: 0
      }}>
        {description}
      </p>
    </div>
  );
};

export default SummaryCard;
