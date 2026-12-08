import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, UserRound } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Footer from "../components/Footer";

export default function Register({ onRegister, theme, setTheme }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const choosePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Veuillez choisir un fichier image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    onRegister({ name: name.trim(), email: email.trim(), password, photo });
  };

  return (
    <>
      <AuthLayout title="Inscription" 
      subtitle="Créez votre compte pour commencer."
      theme={theme}
      setTheme={setTheme}>
        <form className="auth-form" onSubmit={submit}>
          <label htmlFor="name">Nom complet</label>
          <input id="name" type="text" placeholder="Votre nom complet" value={name} onChange={e => setName(e.target.value)} />
          <label htmlFor="register-email">Email</label>
          <input id="register-email" type="email" placeholder="exemple@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          <label htmlFor="register-password">Mot de passe</label>
          <div className="password-wrap">
            <input id="register-password" type={showPassword ? "text" : "password"} placeholder="6 caractères minimum" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Afficher le mot de passe">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
          <label htmlFor="photo">Photo de profil (facultatif)</label>
          <div className="file-row">
            <input id="photo" type="file" accept="image/*" onChange={choosePhoto} />
            {photo ? <img className="preview-avatar" src={photo} alt="Aperçu du profil"/> : <UserRound size={20}/>}
          </div>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button full-button" type="submit">S'inscrire</button>
        </form>
        <p className="switch-auth">Déjà un compte ? <Link to="/login">Connectez-vous</Link></p>
      </AuthLayout>
      <Footer />
    </>
  );
}