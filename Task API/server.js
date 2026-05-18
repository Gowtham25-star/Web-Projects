const express = require("express");
const app = express();

const PORT = 3000;

// Middleware (important for POST/PUT)
app.use(express.json());

// In-memory data
let tasks = [
  { id: 1, title: "Learn Node.js", completed: false },
  { id: 2, title: "Build API", completed: false }
];

let currentId = 3;

// Home Route
app.get("/", (req, res) => {
  res.send("✅ Task Manager API Running");
});


// CREATE Task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: currentId++,
    title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


// READ All Tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});


// READ Single Task
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});


// UPDATE Task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, completed } = req.body;

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});


// DELETE Task
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});


// ▶️ Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});