import { useState, useEffect } from "react";

/**
 * LanguageToggle component that allows users to switch between Spanish and English.
 * Persists the language preference in localStorage.
 *
 * @returns {JSX.Element} A button component with language icons for switching languages
 */
export default function LanguageToggle() {
  const [language, setLanguageState] = useState<"es" | "en">("es");

  useEffect(() => {
    // Load saved language from localStorage
    const saved = localStorage.getItem("language") as "es" | "en" | null;
    if (saved === "es" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === "es" ? "en" : "es";
    setLanguageState(newLang);
    localStorage.setItem("language", newLang);
    document.documentElement.lang = newLang;
    // Dispatch custom event for static content translation
    window.dispatchEvent(new CustomEvent('languageChange', { detail: { language: newLang } }));
  };

  const t = {
    language: {
      toggle: language === "es" ? "Cambiar a inglés" : "Switch to Spanish",
      current: language === "es" ? "Español" : "English",
    }
  };

  return (
    <>
      <button
        onClick={toggleLanguage}
        className="language-toggle"
        aria-label={t.language.toggle}
        title={t.language.current}
      >
        <span className="lang-code">{language === "es" ? "ES" : "EN"}</span>
      </button>
      <style>{`
        .language-toggle {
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
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .language-toggle:hover {
          border-color: rgba(139, 92, 246, 0.4);
          color: #ffffff;
          background: rgba(15, 15, 25, 0.85);
        }

        [data-theme="light"] .language-toggle {
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: rgba(0, 0, 0, 0.7);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        [data-theme="light"] .language-toggle:hover {
          border-color: rgba(124, 58, 237, 0.35);
          color: #0a0a0f;
          background: rgba(255, 255, 255, 0.95);
        }

        .language-toggle:active {
          transform: scale(0.95);
        }

        .lang-code {
          display: block;
        }
      `}</style>
    </>
  );
}
