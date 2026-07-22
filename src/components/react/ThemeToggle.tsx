import { useState, useEffect } from "react";

/**
 * ThemeToggle component that allows users to switch between dark and light modes.
 * Persists the theme preference in localStorage and respects system preferences.
 *
 * @returns {JSX.Element} A button component with sun/moon icons for theme switching
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
      if (initialTheme === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.classList.remove("dark");
        document.documentElement.setAttribute("data-theme", "light");
      }
      return initialTheme;
    }
    return "dark";
  });

  useEffect(() => {
    const handler = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    };

    const observer = new MutationObserver(handler);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
    }
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <div className="theme-toggle-wrapper">
        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
        >
          {theme === "dark" ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
      <style>{`
        .theme-toggle-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          width: 36px;
          height: 36px;
          pointer-events: none;
        }

        .theme-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          background: var(--color-bg-glass-nav);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--color-border-default);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all 0.3s var(--ease-out-quint);
          box-shadow: var(--shadow-md);
          padding: 0;
          position: relative;
          pointer-events: auto;
        }

        .theme-toggle:hover {
          border-color: var(--color-accent);
          color: var(--color-text-primary);
          background: var(--color-bg-glass-elevated);
          box-shadow: none;
        }

        .theme-toggle:active {
          transform: scale(0.95);
        }

        .theme-toggle svg {
          display: block;
        }

        @media (max-width: 640px) {
          .theme-toggle-wrapper {
            width: 28px;
            height: 28px;
            margin-top: 8px;
          }

          .theme-toggle {
            width: 28px;
            height: 28px;
            box-shadow: none;
            transition: none;
            border-radius: 8px;
          }

          .theme-toggle:hover,
          .theme-toggle:active,
          .theme-toggle:focus {
            border-color: var(--color-border-default);
            color: var(--color-text-secondary);
            background: var(--color-bg-glass-nav);
            transform: none;
            box-shadow: none;
          }

          .theme-toggle svg {
            width: 14px;
            height: 14px;
          }
        }
      `}</style>
    </>
  );
}
