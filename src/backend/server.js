import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 5000;
const frontendUrl =
  process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

const dbPath = fileURLToPath(
  new URL("./student_tasks.db", import.meta.url)
);
const db = new Database(dbPath);

// Create the table on first startup.
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date TEXT NOT NULL,
    priority TEXT NOT NULL,
    status TEXT NOT NULL
  )
`);

const listTasks = db.prepare(
  "SELECT * FROM tasks ORDER BY id DESC"
);
const insertTask = db.prepare(`
  INSERT INTO tasks (name, date, priority, status)
  VALUES (?, ?, ?, ?)
`);
const findTask = db.prepare(
  "SELECT * FROM tasks WHERE id = ?"
);

app.get("/api/tasks", (req, res) => {
  res.json(listTasks.all());
});

app.post("/api/tasks", (req, res) => {
  const { name, date, priority, status } = req.body ?? {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !["High", "Medium", "Low"].includes(priority) ||
    !["Pending", "In Progress", "Completed"].includes(status)
  ) {
    return res.status(400).json({
      error: "Enter a task name, date, priority, and status."
    });
  }

  const result = insertTask.run(
    name.trim(), date, priority, status
  );
  res.status(201).json(findTask.get(result.lastInsertRowid));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Task API running at http://localhost:${port}`);
});