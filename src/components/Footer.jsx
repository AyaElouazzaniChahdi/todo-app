import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div><h3>Taskly</h3><p>Gérez vos tâches efficacement<br />avec style et simplicité.</p></div>
        <div><h4>Liens utiles</h4><a href="#home">Accueil</a><a href="#about">À propos</a><a href="mailto:contact@example.com">Contact</a><a href="#privacy">Politique de confidentialité</a></div>
        <div><h4>Ressources</h4><a href="#docs">Documentation</a><a href="#faq">FAQ</a><a href="#blog">Blog</a></div>
        <div><h4>Suivez-nous</h4><div className="socials"><a href="https://github.com" aria-label="Github"><Github size={18}/></a><a href="https://twitter.com" aria-label="Twitter"><Twitter size={18}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={18}/></a></div><p>© 2026 Taskly. Tous droits réservés.</p></div>
      </div>
      <div className="footer-bottom">Réalisé par El Ouazzani - Chahdi Aya</div>
    </footer>
  );
}