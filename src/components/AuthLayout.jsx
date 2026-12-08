
import { CheckSquare } from "lucide-react";
import ThemeControls from "./ThemeControls";

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  theme,
  setTheme
}) {
  return (
    <>
      <ThemeControls theme={theme} setTheme={setTheme} />

      <main className="auth-page">
        <div className="auth-decoration decoration-one" />
        <div className="auth-decoration decoration-two" />

        <section className="auth-card">
          <div className="brand brand-centered">
            <span className="brand-icon">
              <CheckSquare size={22} />
            </span>
            Taskly
          </div>

          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>

          {children}

          <div className="auth-bottom">{footer}</div>
        </section>

        <p className="auth-copyright">
          © 2026 Taskly. Tous droits réservés.
        </p>
      </main>
    </>
  );
}
