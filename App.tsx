import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>My Todo App 🚀</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
              margin: "10px",
              fontSize: "18px",
            }}
          >
            ✅ {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
