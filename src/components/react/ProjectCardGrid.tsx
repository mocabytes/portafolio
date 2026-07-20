import { useState, useEffect, useRef } from "react";
import type { Project } from "@data/projects";
import ProjectCard from "./projects/ProjectCard.tsx";
import { useLanguage } from "@lib/LanguageContext";
import "./ProjectCardGrid.css";

export default function ProjectCardGrid({ projects }: { projects: Project[] }) {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [isRevealed, setIsRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const handleSearch = (e: Event) => {
      const customEvent = e as CustomEvent<{ filtered: Project[]; searchTerm: string }>;
      setFilteredProjects(customEvent.detail.filtered);
    };

    window.addEventListener('project-search', handleSearch);
    return () => window.removeEventListener('project-search', handleSearch);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionQuery.matches) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!filteredProjects?.length) {
    return (
      <div className="no-results">
        <p>{language === 'es' ? "No se encontraron proyectos que coincidan con la búsqueda." : "No projects found matching your search."}</p>
      </div>
    );
  }

  return (
    <div
      ref={gridRef}
      data-react-component
      className={`gallery-grid stagger-children${isRevealed ? ' revealed' : ''}`}
    >
      {filteredProjects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </div>
  );
}
