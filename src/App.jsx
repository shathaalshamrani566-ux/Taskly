import { useEffect, useState } from "react";

function App() {
  const [language, setLanguage] = useState("en");
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const isArabic = language === "ar";

  const text = {
    en: {
      logo: "Taskly",
      tag: "TASK MANAGER",
      title: "Stay Organized.",
      description:
        "Plan your day and keep track of everything you need to do.",
      placeholder: "What needs to be done?",
      add: "Add Task",
      myTasks: "My Tasks",
      all: "All",
      active: "Active",
      completed: "Completed",
      empty: "No tasks yet",
      emptyText: "Add your first task to get started.",
      total: "Total",
      remaining: "Remaining",
      done: "Done",
      task: "task",
      tasks: "tasks",
      edit: "Edit",
      delete: "Delete",
    },

    ar: {
      logo: "مهامي",
      tag: "إدارة المهام",
      title: "نظّم يومك.",
      description:
        "خطط ليومك وتابع جميع المهام التي تحتاج إلى إنجازها.",
      placeholder: "ماذا تريد أن تنجز؟",
      add: "إضافة مهمة",
      myTasks: "مهامي",
      all: "الكل",
      active: "غير مكتملة",
      completed: "مكتملة",
      empty: "لا توجد مهام",
      emptyText: "أضف أول مهمة لك للبدء.",
      total: "الإجمالي",
      remaining: "متبقية",
      done: "مكتملة",
      task: "مهمة",
      tasks: "مهام",
      edit: "تعديل",
      delete: "حذف",
    },
  };

  const t = text[language];

  useEffect(() => {
    const savedTasks = localStorage.getItem("taskly-tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("taskly-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTasks((current) => [...current, newTask]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const editTask = (id) => {
    const currentTask = tasks.find((item) => item.id === id);

    if (!currentTask) return;

    const newTitle = window.prompt(
      isArabic ? "تعديل المهمة" : "Edit task",
      currentTask.title
    );

    if (newTitle && newTitle.trim()) {
      setTasks((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, title: newTitle.trim() }
            : item
        )
      );
    }
  };

  const filteredTasks = tasks.filter((item) => {
    if (filter === "active") {
      return !item.completed;
    }

    if (filter === "completed") {
      return item.completed;
    }

    return true;
  });

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  const remainingCount = tasks.length - completedCount;

  const taskCountText = () => {
    if (isArabic) {
      if (tasks.length === 0) return "0 مهمة";
      if (tasks.length === 1) return "مهمة واحدة";
      if (tasks.length === 2) return "مهمتان";

      return `${tasks.length} مهام`;
    }

    return `${tasks.length} ${
      tasks.length === 1 ? t.task : t.tasks
    }`;
  };

  return (
    <div
      className={`app ${darkMode ? "dark-mode" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <header className="header">
        <div className="top-bar">
          <div className="logo">
            {t.logo}
          </div>

          <div className="top-actions">
            <button
              className="theme-button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button
              className="language-button"
              onClick={() =>
                setLanguage(isArabic ? "en" : "ar")
              }
            >
              {isArabic ? "English" : "العربية"}
            </button>
          </div>
        </div>

        <div className="hero-text">
          <span className="tag">
            {t.tag}
          </span>

          <h1>
            {t.title}
          </h1>

          <p>
            {t.description}
          </p>
        </div>
      </header>

      <main className="task-container">
        <div className="add-task">
          <input
            type="text"
            placeholder={t.placeholder}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button onClick={addTask}>
            {t.add}
          </button>
        </div>

        <div className="stats">
          <div className="stat-card">
            <span>{t.total}</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="stat-card">
            <span>{t.remaining}</span>
            <strong>{remainingCount}</strong>
          </div>

          <div className="stat-card">
            <span>{t.done}</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <div className="task-section-header">
          <div className="tasks-title">
            <h2>
              {t.myTasks}
            </h2>

            <span>
              {taskCountText()}
            </span>
          </div>

          <div className="filters">
            <button
              className={
                filter === "all"
                  ? "active-filter"
                  : ""
              }
              onClick={() => setFilter("all")}
            >
              {t.all}
            </button>

            <button
              className={
                filter === "active"
                  ? "active-filter"
                  : ""
              }
              onClick={() => setFilter("active")}
            >
              {t.active}
            </button>

            <button
              className={
                filter === "completed"
                  ? "active-filter"
                  : ""
              }
              onClick={() => setFilter("completed")}
            >
              {t.completed}
            </button>
          </div>
        </div>

        <div className="tasks">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                ✓
              </div>

              <h3>
                {t.empty}
              </h3>

              <p>
                {t.emptyText}
              </p>
            </div>
          ) : (
            filteredTasks.map((item) => (
              <div
                className={`task-item ${
                  item.completed
                    ? "completed"
                    : ""
                }`}
                key={item.id}
              >
                <button
                  className="check-button"
                  onClick={() =>
                    toggleTask(item.id)
                  }
                >
                  {item.completed ? "✓" : ""}
                </button>

                <span className="task-title">
                  {item.title}
                </span>

                <div className="task-actions">
                  <button
                    className="edit-button"
                    onClick={() =>
                      editTask(item.id)
                    }
                  >
                    {t.edit}
                  </button>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteTask(item.id)
                    }
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;