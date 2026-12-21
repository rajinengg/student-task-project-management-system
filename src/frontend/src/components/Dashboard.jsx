import React, { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard";

const API = import.meta.env.VITE_API_URL;

const emptyForm = {
  name: "",
  date: "",
  priority: "Medium",
  status: "Pending"
};

const styles = {
  page: { flex: 1, padding: "30px", minWidth: 0 },
  heading: { fontSize: "25px", color: "#111827" },
  subtitle: { color: "#6b7280", marginBottom: "28px" },
  cards: {
    display: "flex", flexWrap: "wrap",
    gap: "18px", marginBottom: "30px"
  },
  panel: {
    backgroundColor: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px", padding: "22px",
    marginBottom: "22px", overflowX: "auto"
  },
  form: {
    display: "flex", flexWrap: "wrap",
    alignItems: "end", gap: "12px"
  },
  field: { display: "grid", gap: "4px" },
  cell: { padding: "12px 8px", textAlign: "left" }
};

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(`${API}/api/tasks`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load tasks.");
        return res.json();
      })
      .then((data) => {
        if (active) setTasks(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => { active = false; };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const res = await fetch(`${API}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");

      setTasks((previous) => [data, ...previous]);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const remaining = tasks.length - completed;

  return (
    <main style={styles.page}>
      <h1 style={styles.heading}>Student Dashboard</h1>
      <p style={styles.subtitle}>
        Manage your academic tasks and monitor project progress.
      </p>

      <div style={styles.cards}>
        <SummaryCard title="Total Tasks" value={tasks.length}
          description="All assigned tasks" icon="📋" color="#2563eb" />
        <SummaryCard title="Completed" value={completed}
          description="Tasks completed" icon="✅" color="#16a34a" />
        <SummaryCard title="Pending" value={remaining}
          description="Tasks remaining" icon="⏳" color="#d97706" />
        <SummaryCard title="Projects" value="3"
          description="Sample active projects" icon="📁" color="#7c3aed" />
      </div>

      <section style={styles.panel}>
        <h2>Add a Task</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <label style={styles.field}>
            Task name
            <input name="name" value={form.name}
              onChange={updateField} required />
          </label>
          <label style={styles.field}>
            Due date
            <input type="date" name="date" value={form.date}
              onChange={updateField} required />
          </label>
          <label style={styles.field}>
            Priority
            <select name="priority" value={form.priority}
              onChange={updateField}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          <label style={styles.field}>
            Status
            <select name="status" value={form.status}
              onChange={updateField}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Task"}
          </button>
        </form>
        {error && <p role="alert" style={{ color: "red" }}>{error}</p>}
      </section>

      <section style={styles.panel}>
        <h2>Upcoming Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks to display.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Task Name", "Due Date", "Priority", "Status"].map(
                  (heading) => (
                    <th key={heading} style={styles.cell}>{heading}</th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} style={{ borderTop: "1px solid #ddd" }}>
                  <td style={styles.cell}>{task.name}</td>
                  <td style={styles.cell}>{task.date}</td>
                  <td style={styles.cell}>{task.priority}</td>
                  <td style={styles.cell}>{task.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={styles.panel}>
        <h2>Project Progress</h2>
        <p>Capstone Project – Development (sample)</p>
        <div style={{ background: "#e5e7eb", borderRadius: "10px" }}>
          <div style={{
            background: "#2563eb", width: "65%",
            height: "12px", borderRadius: "10px"
          }} />
        </div>
        <p>65% Complete</p>
      </section>
    </main>
  );
}