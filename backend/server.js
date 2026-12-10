
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

// Temporary in-memory storage
let tasks = [];
let nextId = 1;

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Osumare Task Management API is running!"
  });
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    data: tasks
  });
});

// Get task by ID
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    data: task
  });
});


// Create a new task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  // Basic validation
  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required"
    });
  }

  const newTask = {
    id: nextId++,
    title,
    description,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: newTask
  });
});

// Update task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required"
    });
  }

  task.title = title;
  task.description = description;

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task
  });
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex((item) => item.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  tasks.splice(taskIndex, 1);

  res.status(200).json({
    success: true,
    message: "Task deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
