import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Footer from "../components/Footer";

export default function Login({ onLogin, theme, setTheme }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    setError(onLogin(email.trim(), password));
  };

  return (
    <>
      <AuthLayout title="Connexion" 
      subtitle="Connectez-vous pour gérer vos tâches." 
      theme={theme} 
      setTheme={setTheme}>
        <form className="auth-form" onSubmit={submit}>
          <label htmlFor="email">Adresse email</label>
          <input id="email" type="email" placeholder="exemple@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          <label htmlFor="password">Mot de passe</label>
          <div className="password-wrap">
            <input id="password" type={showPassword ? "text" : "password"} placeholder="Votre mot de passe" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Afficher le mot de passe">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button full-button" type="submit">Se connecter</button>
        </form>
        <p className="switch-auth">Pas de compte ? <Link to="/register">Inscrivez-vous</Link></p>
      </AuthLayout>
      <Footer />
    </>
  );
}