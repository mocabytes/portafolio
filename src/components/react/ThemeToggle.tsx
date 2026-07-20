import { useState, useEffect } from "react";

/**
 * ThemeToggle component that allows users to switch between dark and light modes.
 * Persists the theme preference in localStorage and respects system preferences.
 *
 * @returns {JSX.Element} A button component with sun/moon icons for theme switching
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check localStorage or system preference
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="theme-toggle"
        aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
      >
        {theme === "dark" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>
      <style>{`
        .theme-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          background: rgba(15, 15, 25, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(139, 92, 246, 0.15);
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          transition: all 0.3s var(--ease-out-quint);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .theme-toggle:hover {
          border-color: rgba(139, 92, 246, 0.4);
          color: #ffffff;
          background: rgba(15, 15, 25, 0.85);
        }

        [data-theme="light"] .theme-toggle {
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: rgba(0, 0, 0, 0.7);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        [data-theme="light"] .theme-toggle:hover {
          border-color: rgba(124, 58, 237, 0.35);
          color: #0a0a0f;
          background: rgba(255, 255, 255, 0.95);
        }

        .theme-toggle:active {
          transform: scale(0.95);
        }

        .theme-toggle svg {
          display: block;
        }
      `}</style>
    </>
  );
}
