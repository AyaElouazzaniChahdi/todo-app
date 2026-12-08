import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tasks from "./pages/Tasks";

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [user, setUser] = useState(() => readStorage("todoUser", null));
  const [theme, setTheme] = useState(() => localStorage.getItem("todoTheme") || "light");
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("todoTheme", theme);
  }, [theme]);

  const handleRegister = (newUser) => {
    localStorage.setItem("todoUser", JSON.stringify(newUser));
    setUser(newUser);
    navigate("/tasks");
  };

  const handleLogin = (email, password) => {
    const savedUser = readStorage("todoUser", null);
    if (!savedUser || savedUser.email.toLowerCase() !== email.toLowerCase() || savedUser.password !== password) {
      return "Email ou mot de passe incorrect.";
    }
    setUser(savedUser);
    navigate("/tasks");
    return "";
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? "/tasks" : "/login"} replace />} />
      <Route path="/login" element={ user ? (
        <Navigate to="/tasks" replace />
      ) : ( <Login
        onLogin={handleLogin}
        theme={theme}
        setTheme={setTheme}
      />
    )
  }
/>
      <Route path="/register" element={ user ? (
        <Navigate to="/tasks" replace />
      ) : (
            <Register
        onRegister={handleRegister}
        theme={theme}
        setTheme={setTheme}
      />
    )
  }
/>
      <Route path="/tasks" element={user ? <Tasks user={user} setUser={setUser} theme={theme} setTheme={setTheme} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}