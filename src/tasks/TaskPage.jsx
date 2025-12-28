import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch today's tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks/today");
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      const res = await api.post("/tasks", { title: newTask });
      setTasks((prev) => [...prev, res.data]);
      setNewTask("");
    } catch {
      alert("Failed to add task");
    }
  };

  const toggleTask = async (id) => {
    try {
      await api.put(`/tasks/${id}/toggle`);
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch {
      alert("Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert("Failed to delete task");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        Loading tasks...
      </div>
    );
  }

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const TaskCard = ({ task }) => (
    <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm hover:shadow transition">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 accent-blue-600"
        />
        <span
          className={`text-sm ${
            task.completed
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {task.title}
        </span>
      </label>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-gray-400 hover:text-red-500 transition"
        title="Delete task"
      >
        ✕
      </button>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page Title */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
        Today’s Tasks
      </h1>

      {/* Add Task */}
      <div className="flex gap-3 mb-10">
        <input
          type="text"
          placeholder="What do you want to accomplish?"
          className="flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>

      {/* Pending Section */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          ⏳ Pending
        </h2>

        {pendingTasks.length === 0 ? (
          <p className="text-sm text-gray-500">
            No pending tasks 🎉
          </p>
        ) : (
          <div className="space-y-3">
            {pendingTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* Completed Section */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          ✅ Completed
        </h2>

        {completedTasks.length === 0 ? (
          <p className="text-sm text-gray-400">
            No tasks completed yet
          </p>
        ) : (
          <div className="space-y-3 opacity-80">
            {completedTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
