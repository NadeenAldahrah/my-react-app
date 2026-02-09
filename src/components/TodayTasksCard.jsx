import { useState } from "react";

function TodayTasksCard() {
  const [tasks, setTasks] = useState([
    { text: "Review employee applications", done: false },
    { text: "Prepare training schedule", done: false },
    { text: "Reply to emails", done: true },
  ]);

  const [newTask, setNewTask] = useState("");
  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;

    setTasks([...tasks, { text: newTask, done: false }]);
    setNewTask("");
  };

  const toggleTaskDone = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    );
    setTasks(updatedTasks);
  };
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="tasks-card">
      <h3>📋 Today’s Tasks</h3>

      <form className="add-task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="اكتب مهمة جديدة..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">+ Add</button>
      </form>
      <ul className="tasks-list">
        {tasks.map((task, index) => (
          <li key={index}>
            <label className="task-label">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTaskDone(index)}
              />
              <span className={task.done ? "done" : ""}>{task.text}</span>
            </label>
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodayTasksCard;