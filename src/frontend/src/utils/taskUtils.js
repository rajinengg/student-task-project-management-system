
// src/utils/taskUtils.js

// Calculate task statistics for the dashboard.
export function calculateTaskSummary(tasks) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return {
    total,
    completed,
    pending,
    inProgress,
  };
}

// Filter tasks by their status.
export function filterTasksByStatus(tasks, status) {
  if (status === "All") {
    return tasks;
  }

  return tasks.filter(
    (task) => task.status === status
  );
}

// Validate demonstration authentication form input.
export function validateAuthInput({ name, email, password, mode }) {
  const errors = {};

  if (mode === "register" && !name?.trim()) {
    errors.name = "Full name is required.";
  }

  if (!email?.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
