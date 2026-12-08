
import { useState } from "react";
import {
  CheckSquare, Menu, Moon, Sun, X, Check
} from "lucide-react";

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

export default function ThemeControls({ theme, setTheme }) {
  const [showThemes, setShowThemes] = useState(false);

  return (
    <>
      {showThemes && (
        <div
          className="overlay"
          onClick={() => setShowThemes(false)}
        />
      )}

      <aside className={`theme-sidebar ${showThemes ? "sidebar-open" : ""}`}>
        <div className="sidebar-heading">
          <strong>Thèmes</strong>
          <button
            className="icon-button"
            onClick={() => setShowThemes(false)}
          >
            <X size={18} />
          </button>
        </div>

        <p className="sidebar-hint">
          Choisissez l'apparence de votre application.
        </p>

        {themes.map((item) => (
          <button
            key={item.id}
            className={`theme-option ${theme === item.id ? "selected" : ""}`}
            onClick={() => {
              setTheme(item.id);
              setShowThemes(false);
            }}
          >
            <span
              className="theme-dot"
              style={{ background: item.color }}
            />
            {item.label}
            {theme === item.id && <Check size={16} />}
          </button>
        ))}
      </aside>

      <header className="topbar">
        <div className="topbar-left">
          <button
            className="icon-button"
            onClick={() => setShowThemes(true)}
            title="Choisir un thème"
          >
            <Menu size={21} />
          </button>

          <a className="brand" href="/">
            <span className="brand-icon">
              <CheckSquare size={20} />
            </span>
            Taskly
          </a>
        </div>

        <div className="topbar-actions">
          <button
            className="icon-button"
            title="Changer le thème"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>
        </div>
      </header>
    </>
  );
}
