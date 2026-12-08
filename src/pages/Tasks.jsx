import { useEffect, useMemo, useState } from "react";
import { Check, CheckSquare, ChevronDown, CircleUserRound, ListTodo, LogOut, Menu, Moon, Plus, Settings, Sun, Trash2, X } from "lucide-react";
import Footer from "../components/Footer";

const themes = [
  { id: "light", label: "Light", color: "#f8fafc" },
  { id: "dark", label: "Dark", color: "#17212b" },
  { id: "cupcake", label: "Cupcake", color: "#f9e5ee" },
  { id: "emerald", label: "Emerald", color: "#d9f4e8" },
  { id: "corporate", label: "Corporate", color: "#e4eaf4" },
  { id: "synthwave", label: "Synthwave", color: "#251447" },
  { id: "retro", label: "Retro", color: "#f5e8c8" },
  { id: "cyberpunk", label: "Cyberpunk", color: "#f8ef65" }
];

export default function Tasks({ user, setUser, theme, setTheme, onLogout }) {
  const storageKey = `todoTasks_${user.email}`;
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; } catch { return []; }
  });
  const [newTask, setNewTask] = useState("");
  const [showThemes, setShowThemes] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }, [tasks, storageKey]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([{ id: Date.now(), title: newTask.trim(), date: new Date().toLocaleDateString("fr-FR"), completed: false }, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id) => setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  const deleteTask = (id) => setTasks(tasks.filter(task => task.id !== id));
  const visibleTasks = useMemo(() => tasks.filter(task => filter === "all" || (filter === "done" ? task.completed : !task.completed)), [tasks, filter]);
  const completedCount = tasks.filter(task => task.completed).length;

  const updatePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...user, photo: reader.result };
      setUser(updated);
      localStorage.setItem("todoUser", JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="app-shell">
      {showSidebar && <div className="overlay" onClick={() => setShowSidebar(false)} />}
      <aside className={`theme-sidebar ${showSidebar ? "sidebar-open" : ""}`}>
        <div className="sidebar-heading"><strong>Thèmes</strong><button className="icon-button" onClick={() => setShowSidebar(false)}><X size={18}/></button></div>
        <p className="sidebar-hint">Choisissez l'apparence de votre application.</p>
        {themes.map(item => (
          <button key={item.id} className={`theme-option ${theme === item.id ? "selected" : ""}`} onClick={() => { setTheme(item.id); setShowSidebar(false); }}>
            <span className="theme-dot" style={{ background: item.color }} />{item.label}{theme === item.id && <Check size={16}/>}
          </button>
        ))}
      </aside>

      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button" onClick={() => setShowSidebar(true)} aria-label="Ouvrir les thèmes"><Menu size={21}/></button>
          <a className="brand" href="/tasks"><span className="brand-icon"><CheckSquare size={20}/></span> Taskly</a>
        </div>
        <div className="topbar-actions">
          <button className="icon-button" title="Choisir un thème" onClick={() => setShowSidebar(true)}><ListTodo size={20}/></button>
          <button className="icon-button" title="Changer le thème" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={20}/> : <Moon size={20}/>}</button>
          <div className="account-area">
            <button className="avatar-button" onClick={() => setShowAccount(!showAccount)} aria-label="Compte">
              {user.photo ? <img src={user.photo} alt="Profil"/> : <CircleUserRound size={27}/>}
              <ChevronDown size={14}/>
            </button>
            {showAccount && <div className="account-menu">
              <div className="account-info">{user.photo ? <img src={user.photo} alt="Profil"/> : <CircleUserRound size={35}/>}<div><strong>{user.name}</strong><small>{user.email}</small></div></div>
              <label className="account-link upload-link"><Settings size={16}/> Changer la photo<input type="file" accept="image/*" onChange={updatePhoto}/></label>
              <button className="account-link logout-link" onClick={onLogout}><LogOut size={16}/> Déconnexion</button>
            </div>}
          </div>
        </div>
      </header>

      <main className="todo-main">
        <div className="welcome-row">
          <div><p className="eyebrow">VOTRE ESPACE PERSONNEL</p><h1>Ma To-Do List</h1><p className="muted">Bonjour {user.name}, prêt(e) à organiser votre journée ?</p></div>
          <div className="task-summary"><strong>{tasks.length}</strong><span>Tâches au total</span></div>
        </div>

        <form className="add-task-form" onSubmit={addTask}>
          <input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Nouvelle tâche..." aria-label="Nouvelle tâche"/>
          <button className="primary-button add-button" type="submit"><Plus size={18}/> Ajouter</button>
        </form>

        <div className="task-toolbar">
          <div><h2>Mes tâches</h2><p className="muted">{completedCount} terminée(s) sur {tasks.length}</p></div>
          <div className="filter-buttons">
            <button className={filter === "all" ? "filter-active" : ""} onClick={() => setFilter("all")}>Toutes</button>
            <button className={filter === "todo" ? "filter-active" : ""} onClick={() => setFilter("todo")}>À faire</button>
            <button className={filter === "done" ? "filter-active" : ""} onClick={() => setFilter("done")}>Terminées</button>
          </div>
        </div>

        <section className="task-list">
          {visibleTasks.length === 0 ? <div className="empty-state"><div className="empty-icon"><ListTodo size={28}/></div><h3>Aucune tâche pour le moment</h3><p>Ajoutez votre première tâche avec le champ ci-dessus.</p></div> :
            visibleTasks.map(task => <article className={`task-card ${task.completed ? "task-completed" : ""}`} key={task.id}>
              <button className={`check-task ${task.completed ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label="Changer le statut">{task.completed && <Check size={16}/>}</button>
              <div className="task-content"><strong>{task.title}</strong><small>Ajoutée le {task.date}</small></div>
              <span className={`status-pill ${task.completed ? "status-done" : ""}`}>{task.completed ? "Terminée" : "En cours"}</span>
              <button className="delete-button" onClick={() => deleteTask(task.id)} aria-label="Supprimer la tâche"><Trash2 size={17}/><span>Supprimer</span></button>
            </article>)
          }
        </section>
      </main>
      <Footer />
    </div>
  );
}