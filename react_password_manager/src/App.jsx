import { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "my_todo_tasks";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task.trim(), done: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    setTasks(tasks.map((t, i) => i === index ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>Enhanced To-Do List</h1>

        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add</button>

        <div style={{ marginTop: 20 }}>
          <button onClick={() => setFilter("all")} disabled={filter === "all"}>
            All
          </button>
          <button
            onClick={() => setFilter("completed")}
            disabled={filter === "completed"}
            style={{ marginLeft: 10 }}
          >
            Completed
          </button>
          <button
            onClick={() => setFilter("pending")}
            disabled={filter === "pending"}
            style={{ marginLeft: 10 }}
          >
            Pending
          </button>
        </div>

        <ul>
          {filteredTasks.map((t, index) => (
            <li key={index}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(index)}
                style={{ marginRight: 10 }}
              />
              <span
                style={{
                  textDecoration: t.done ? "line-through" : "none",
                  flexGrow: 1,
                }}
              >
                {t.text}
              </span>
              <button onClick={() => deleteTask(index)} style={{ marginLeft: 10 }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
