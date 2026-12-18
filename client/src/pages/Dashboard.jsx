import { useEffect, useState } from "react";
import { Plus, Search, Trash2, Edit, Sparkles, LogOut, X } from "lucide-react";
import api from "../services/api";

function Dashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [aiResult, setAiResult] = useState(null);
    const [aiLoading, setAiLoading] = useState(false);

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "General",
        priority: "medium",
        status: "pending",
        dueDate: "",
    });

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await api.get("/tasks", {
                params: {
                    search: search || undefined,
                    status: status || undefined,
                },
            });

            setTasks(response.data.data.tasks);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [search, status]);

    const resetForm = () => {
        setForm({
            title: "",
            description: "",
            category: "General",
            priority: "medium",
            status: "pending",
            dueDate: "",
        });
        setEditingTask(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingTask) {
                await api.patch(`/tasks/${editingTask._id}`, form);
            } else {
                await api.post("/tasks", form);
            }

            resetForm();
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save task");
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setForm({
            title: task.title,
            description: task.description || "",
            category: task.category || "General",
            priority: task.priority,
            status: task.status,
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : "",
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this task?")) return;

        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete task");
        }
    };

    const handleAI = async (task) => {
        setAiLoading(true);
        setAiResult(null);

        try {
            const response = await api.post("/ai/breakdown", {
                title: task.title,
                description: task.description,
            });

            setAiResult(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || "AI request failed");
        } finally {
            setAiLoading(false);
        }
    };

    const completed = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const pending = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const inProgress = tasks.filter(
        (task) => task.status === "in-progress"
    ).length;

    const stats = [
        { label: "Total Tasks", value: tasks.length },
        { label: "Completed", value: completed },
        { label: "Pending", value: pending },
        { label: "In Progress", value: inProgress },
    ];

    const sortedTasks = [...tasks].sort((a, b) => {
        switch (sortBy) {
            case "oldest":
                return new Date(a.createdAt) - new Date(b.createdAt);

            case "priority": {
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            }

            case "dueDate":
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);

            case "newest":
            default:
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });

    const progress = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    return (
        <div className="dashboard">
            <header className="topbar">
                <h2>TaskPilot <span>AI</span></h2>

                <div className="user-info">
                    <span>Welcome, {user.name}</span>
                    <button className="logout-btn" onClick={onLogout}>
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                <section className="welcome-section">
                    <div>
                        <h1>Productivity Dashboard</h1>
                        <p>Organize your work. Stay focused. Get things done.</p>
                    </div>

                    <button
                        className="primary-btn"
                        onClick={() => {
                            resetForm();
                            setShowForm(true);
                        }}
                    >
                        <Plus size={18} /> New Task
                    </button>
                </section>

                <section className="stats-grid">
                    {stats.map((stat) => (
                        <div className="stat-card" key={stat.label}>
                            <p>{stat.label}</p>
                            <h2>{stat.value}</h2>
                        </div>
                    ))}
                </section>

                <section className="progress-section">
                    <div className="progress-header">
                        <h3>Overall Progress</h3>
                        <strong>{progress}%</strong>
                    </div>

                    <div
                        className="progress-track"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label="Task completion progress"
                    >
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p>{completed} of {tasks.length} tasks completed</p>
                </section>

                <section className="task-section">
                    <div className="task-toolbar">
                        <div className="search-box">
                            <Search size={18} />
                            <input
                                placeholder="Search tasks..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            aria-label="Sort tasks"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="priority">Priority: High to Low</option>
                            <option value="dueDate">Due Date: Earliest First</option>
                        </select>
                    </div>

                    <h2>Your Tasks</h2>

                    {error && <p className="error">{error}</p>}

                    {loading ? (
                        <p>Loading tasks...</p>
                    ) : tasks.length === 0 ? (
                        <div className="empty-state">
                            <h3>No tasks found</h3>
                            <p>Create a task to get started.</p>
                        </div>
                    ) : (
                        <div className="task-grid">
                            {sortedTasks.map((task) => (
                                <article className="task-card" key={task._id}>
                                    <div className="task-card-header">
                                        <h3>{task.title}</h3>
                                        <span className={`priority ${task.priority}`}>
                                            {task.priority}
                                        </span>
                                    </div>

                                    <p>{task.description}</p>

                                    <div className="task-meta">
                                        <span>{task.category}</span>
                                        <span className={`status ${task.status}`}>
                                            {task.status}
                                        </span>
                                    </div>

                                    {task.dueDate && (
                                        <p className="due-date">
                                            Due: {new Date(task.dueDate).toLocaleDateString()}
                                        </p>
                                    )}

                                    <div className="task-actions">
                                        <button onClick={() => handleEdit(task)}>
                                            <Edit size={15} /> Edit
                                        </button>

                                        <button onClick={() => handleAI(task)}>
                                            <Sparkles size={15} /> AI Breakdown
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(task._id)}
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {showForm && (
                    <div className="modal-overlay">
                        <form className="task-form" onSubmit={handleSubmit}>
                            <div className="modal-header">
                                <h2>{editingTask ? "Edit Task" : "Create Task"}</h2>
                                <button type="button" onClick={resetForm}>
                                    <X />
                                </button>
                            </div>

                            <input
                                placeholder="Task title"
                                required
                                minLength={2}
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                            />

                            <textarea
                                placeholder="Description"
                                value={form.description}
                                onChange={(e) =>
                                    setForm({ ...form, description: e.target.value })
                                }
                            />

                            <input
                                placeholder="Category"
                                value={form.category}
                                onChange={(e) =>
                                    setForm({ ...form, category: e.target.value })
                                }
                            />

                            <label>Priority</label>
                            <select
                                value={form.priority}
                                onChange={(e) =>
                                    setForm({ ...form, priority: e.target.value })
                                }
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>

                            <label>Status</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm({ ...form, status: e.target.value })
                                }
                            >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>

                            <label>Due Date</label>
                            <input
                                type="date"
                                value={form.dueDate}
                                onChange={(e) =>
                                    setForm({ ...form, dueDate: e.target.value })
                                }
                            />

                            <button className="primary-btn" type="submit">
                                {editingTask ? "Update Task" : "Create Task"}
                            </button>
                        </form>
                    </div>
                )}

                {aiResult && (
                    <div className="modal-overlay">
                        <div className="task-form">
                            <div className="modal-header">
                                <h2><Sparkles size={20} /> AI Task Breakdown</h2>
                                <button onClick={() => setAiResult(null)}>
                                    <X />
                                </button>
                            </div>

                            <p>{aiResult.title}</p>

                            {aiResult.steps.map((step) => (
                                <div className="ai-step" key={step.step}>
                                    <strong>{step.step}.</strong> {step.title}
                                </div>
                            ))}

                            <small>Provider: {aiResult.provider}</small>
                        </div>
                    </div>
                )}

                {aiLoading && <p className="ai-loading">Generating breakdown...</p>}
            </main>
        </div>
    );
}

export default Dashboard;