
import React from "react";
import SummaryCard from "./SummaryCard";

const Dashboard = () => {
  const tasks = [
    { name: "Complete Capstone Report", date: "December 12, 2026", priority: "High", status: "In Progress" },
    { name: "Database Design", date: "December 15, 2026", priority: "Medium", status: "Pending" },
    { name: "Review Project Documentation", date: "December 18, 2026", priority: "Low", status: "Completed" }
  ];

  const styles = {
    page: {
      flex: 1,
      padding: "30px",
      minWidth: 0
    },
    heading: {
      fontSize: "25px",
      color: "#111827",
      margin: "0 0 8px"
    },
    subtitle: {
      color: "#6b7280",
      marginBottom: "28px"
    },
    cards: {
      display: "flex",
      flexWrap: "wrap",
      gap: "18px",
      marginBottom: "30px"
    },
    panel: {
      backgroundColor: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "22px",
      overflowX: "auto"
    }
  };

  return (
    <main style={styles.page}>
      <h1 style={styles.heading}>Student Dashboard</h1>
      <p style={styles.subtitle}>
        Manage your academic tasks and monitor project progress.
      </p>

      <div style={styles.cards}>
        <SummaryCard
          title="Total Tasks"
          value="12"
          description="All assigned tasks"
          icon="📋"
          color="#2563eb"
        />

        <SummaryCard
          title="Completed"
          value="7"
          description="Tasks completed"
          icon="✅"
          color="#16a34a"
        />

        <SummaryCard
          title="Pending"
          value="5"
          description="Tasks remaining"
          icon="⏳"
          color="#d97706"
        />

        <SummaryCard
          title="Projects"
          value="3"
          description="Active projects"
          icon="📁"
          color="#7c3aed"
        />
      </div>

      <section style={styles.panel}>
        <h2 style={{ fontSize: "19px", marginTop: 0 }}>
          Upcoming Tasks
        </h2>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          minWidth: "560px"
        }}>
          <thead>
            <tr style={{ color: "#6b7280", fontSize: "13px" }}>
              <th style={{ padding: "13px 8px" }}>Task Name</th>
              <th style={{ padding: "13px 8px" }}>Due Date</th>
              <th style={{ padding: "13px 8px" }}>Priority</th>
              <th style={{ padding: "13px 8px" }}>Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.name} style={{
                borderTop: "1px solid #e5e7eb",
                fontSize: "13px"
              }}>
                <td style={{ padding: "15px 8px" }}>{task.name}</td>
                <td style={{ padding: "15px 8px" }}>{task.date}</td>
                <td style={{ padding: "15px 8px" }}>{task.priority}</td>
                <td style={{ padding: "15px 8px" }}>{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{
        ...styles.panel,
        marginTop: "22px"
      }}>
        <h2 style={{ fontSize: "19px", marginTop: 0 }}>
          Project Progress
        </h2>

        <p style={{ color: "#4b5563", fontSize: "14px" }}>
          Capstone Project – Development
        </p>

        <div style={{
          backgroundColor: "#e5e7eb",
          height: "12px",
          borderRadius: "10px",
          overflow: "hidden"
        }}>
          <div style={{
            backgroundColor: "#2563eb",
            width: "65%",
            height: "100%",
            borderRadius: "10px"
          }} />
        </div>

        <p style={{
          textAlign: "right",
          color: "#2563eb",
          fontSize: "13px",
          fontWeight: "bold"
        }}>
          65% Complete
        </p>
      </section>
    </main>
  );
};

export default Dashboard;
