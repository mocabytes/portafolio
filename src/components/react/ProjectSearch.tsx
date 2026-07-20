import { useState } from "react";
import type { Project } from "@data/projects";
import { useLanguage } from "@lib/LanguageContext";
import { dataTranslations } from "@lib/dataTranslations";

interface ProjectSearchProps {
  projects: Project[];
}

/**
 * ProjectSearch component that allows users to filter projects by title, description, or tech stack.
 * Emits custom events to communicate with ProjectCardGrid for filtering.
 *
 * @param {ProjectSearchProps} props - Component props
 * @param {Project[]} props.projects - Array of projects to search through
 * @returns {JSX.Element} A search input component with filtering capabilities
 */
export default function ProjectSearch({ projects }: ProjectSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const { language } = useLanguage();
  const t = dataTranslations[language];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = projects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(term);
      const descriptionMatch = project.description.toLowerCase().includes(term);
      const techMatch = project.techStack.some((tech) =>
        tech.toLowerCase().includes(term)
      );
      return titleMatch || descriptionMatch || techMatch;
    });

    // Emit custom event for ProjectCardGrid to listen
    window.dispatchEvent(new CustomEvent('project-search', {
      detail: { filtered, searchTerm: term }
    }));
  };

  const clearSearch = () => {
    setSearchTerm("");
    window.dispatchEvent(new CustomEvent('project-search', {
      detail: { filtered: projects, searchTerm: "" }
    }));
  };

  const searchPlaceholder = t.projects.searchPlaceholder;
  const searchAriaLabel = language === 'es' ? "Buscar proyectos" : "Search projects";
  const clearAriaLabel = language === 'es' ? "Limpiar búsqueda" : "Clear search";
  const resultsFound = language === 'es' ? "proyecto(s) encontrado(s)" : "project(s) found";

  return (
    <>
      <div className="project-search">
        <div className="search-input-wrapper">
          <svg
            className="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
            aria-label={searchAriaLabel}
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="search-clear"
              aria-label={clearAriaLabel}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <div className="search-results">
          {searchTerm && (
            <span className="results-count">
              {projects.filter((p) => {
                const term = searchTerm.toLowerCase();
                return (
                  p.title.toLowerCase().includes(term) ||
                  p.description.toLowerCase().includes(term) ||
                  p.techStack.some((t) => t.toLowerCase().includes(term))
                );
              }).length}{" "}
              {resultsFound}
            </span>
          )}
        </div>
      </div>
      <style>{`
        .project-search {
          width: 100%;
          max-width: 600px;
          margin: 0 auto var(--space-6);
        }

        .search-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          background: var(--color-bg-glass);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--color-border-default);
          border-radius: 12px;
          padding: var(--space-3) var(--space-4);
          transition: border-color 0.3s var(--ease-out-quint);
        }

        .search-input-wrapper:focus-within {
          border-color: var(--color-accent);
        }

        .search-icon {
          color: var(--color-text-tertiary);
          flex-shrink: 0;
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-text-primary);
          font-size: var(--text-body);
          font-family: var(--font-sans);
          margin-left: var(--space-3);
        }

        .search-input::placeholder {
          color: var(--color-text-tertiary);
        }

        .search-clear {
          background: transparent;
          border: none;
          color: var(--color-text-tertiary);
          cursor: pointer;
          padding: var(--space-1);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s var(--ease-out-quint);
        }

        .search-clear:hover {
          color: var(--color-text-primary);
          background: var(--color-bg-elevated);
        }

        .search-results {
          margin-top: var(--space-2);
        }

        .results-count {
          font-size: var(--text-body-sm);
          color: var(--color-text-tertiary);
          font-family: var(--font-mono);
        }
      `}</style>
    </>
  );
}
