
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="navbar">

      <a href="#home" className="logo">
        NEXORA<span>®</span>
      </a>

      <nav>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">Studio</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#stats">Stats</a>
          <a href="#team">Team</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="navbar-actions">

        <div className="theme-buttons">

          <button
            type="button"
            className={
              theme === "light"
                ? "theme-option active"
                : "theme-option"
            }
            onClick={() => setTheme("light")}
          >
            ☀ Light
          </button>

          <button
            type="button"
            className={
              theme === "dark"
                ? "theme-option active"
                : "theme-option"
            }
            onClick={() => setTheme("dark")}
          >
            🌙 Dark
          </button>

        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk <span>↗</span>
        </a>

      </div>

    </header>
  );
}

export default Navbar;
