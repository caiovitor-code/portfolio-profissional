
import { Sun, Moon, Languages } from "lucide-react";
import "./Header.css";

function Header({ theme, setTheme, language, setLanguage }) {
  const isEnglish = language === "en";

  const menu = isEnglish
    ? [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Practical Projects",
        "Experience",
        "Contact",
      ]
    : [
        "Início",
        "Sobre",
        "Conhecimentos",
        "Projetos",
        "Projetos práticos",
        "Experiência",
        "Contato",
      ];

  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "labs",
    "experience",
    "contact",
  ];

  return (
    <header className="header">
      <a href="#home" className="header-logo">
        <div>
          <strong>Caio Vitor</strong>
          <small>Technology & IT</small>
        </div>
      </a>

      <nav className="header-nav">
        {menu.map((item, index) => (
          <a key={sections[index]} href={`#${sections[index]}`}>
            {item}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="header-button"
          onClick={() => setLanguage(isEnglish ? "pt" : "en")}
          aria-label={isEnglish ? "Change language to Portuguese" : "Alterar idioma para inglês"}
          title={isEnglish ? "Change language" : "Alterar idioma"}
        >
          <Languages size={18} />
          <span>{isEnglish ? "EN" : "PT"}</span>
        </button>

        <button
          type="button"
          className="header-button theme-button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={isEnglish
            ? (theme === "dark" ? "Switch to light theme" : "Switch to dark theme")
            : (theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro")}
          title={isEnglish ? "Change theme" : "Alterar tema"}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
