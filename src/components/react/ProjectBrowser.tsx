import { useMemo, useState } from "react";
import type { Project } from "@data/projects";
import ProjectCardGrid from "./ProjectCardGrid.tsx";
import { UI } from "@/i18n/ui";
import type { Lang } from "@/i18n/lang";
import "./ProjectBrowser.css";

type FilterOption = "all" | "development" | "deployed";

const FILTER_OPTIONS: readonly FilterOption[] = ["all", "development", "deployed"];

interface ProjectBrowserProps {
  projects: Project[];
  lang: Lang;
}

export default function ProjectBrowser({ projects, lang }: ProjectBrowserProps) {
  const searchUI = UI[lang].projectSearch;
  const filtersUI = UI[lang].projectsFilters;
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<FilterOption>("all");

  const filteredProjects = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      if (filter !== "all" && project.status !== filter) return false;
      if (!term) return true;
      return (
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(term))
      );
    });
  }, [projects, searchTerm, filter]);

  const hasSearch = searchTerm.trim().length > 0;
  const resultLabel =
    filteredProjects.length === 1 ? searchUI.resultFound : searchUI.resultsFound;

  return (
    <div className="project-browser">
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
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder={searchUI.placeholder}
            aria-label={searchUI.ariaLabel}
            value={searchTerm}
            autoComplete="off"
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear"
              aria-label={searchUI.clearAriaLabel}
              onClick={() => setSearchTerm("")}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <p className="search-results" role="status">
          {hasSearch && (
            <>
              {filteredProjects.length} {resultLabel}
            </>
          )}
        </p>
      </div>

      <div className="projects-filters">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-btn${option === filter ? " filter-btn--active" : ""}`}
            aria-pressed={option === filter}
            onClick={() => setFilter(option)}
          >
            {filtersUI[option]}
          </button>
        ))}
      </div>

      <ProjectCardGrid projects={filteredProjects} lang={lang} />
    </div>
  );
}