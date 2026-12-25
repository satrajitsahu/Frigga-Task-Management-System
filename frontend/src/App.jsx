
import { useEffect, useCallback, useState } from "react";
import { Plus, Search, ListFilter, RefreshCw } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import api from "./services/api";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const fetchTasks = useCallback(async () => {
    try {
      const [tasksResponse, statsResponse] = await Promise.all([
        api.get("/tasks", {
          params: { search, status, priority },
        }),
        api.get("/tasks/stats"),
      ]);

      setTasks(tasksResponse.data.tasks);
      setStats(statsResponse.data.stats);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [search, status, priority]);

useEffect(() => {
  let ignore = false;

  const loadTasks = async () => {
    try {
      const [tasksResponse, statsResponse] = await Promise.all([
        api.get("/tasks", { params: { search, status, priority } }),
        api.get("/tasks/stats"),
      ]);

      if (!ignore) {
        setTasks(tasksResponse.data.tasks);
        setStats(statsResponse.data.stats);
      }
    } catch (error) {
      if (!ignore) {
        toast.error(error.response?.data?.message || "Failed to load tasks");
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  loadTasks();

  return () => {
    ignore = true;
  };
}, [search, status, priority]);

  const handleSaveTask = async (formData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, formData);
        toast.success("Task updated successfully");
      } else {
        await api.post("/tasks", formData);
        toast.success("Task created successfully");
      }

      setShowForm(false);
      setEditingTask(null);
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save task");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted successfully");
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete task");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      toast.success("Task status updated");
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update status");
    }
  };

  const openNewTaskForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="app min-h-screen">
      <Toaster position="top-right" />
      <Header />

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <span className="eyebrow">OVERVIEW</span>
            <h1>Manage your work smarter.</h1>
            <p>Stay organised, track progress, and get things done.</p>
          </div>

          <button className="btn-primary add-task-btn" onClick={openNewTaskForm}>
            <Plus size={19} />
            Add New Task
          </button>
        </section>

        <StatsCards stats={stats} />

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>Your Tasks</h2>
              <p>Manage and organise all your activities.</p>
            </div>

            <button className="refresh-btn" onClick={fetchTasks}>
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-control">
              <ListFilter size={17} />
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="filter-control">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
            </div>
          </div>

          <div className="task-results">
            {loading ? (
              <div className="loading-state">Loading tasks...</div>
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            )}
          </div>
        </section>
      </main>

      {showForm && (
        <TaskForm
          onSubmit={handleSaveTask}
          onClose={closeForm}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}

export default App;
