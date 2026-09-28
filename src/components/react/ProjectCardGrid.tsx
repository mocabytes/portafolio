import { useEffect, useRef, useState } from "react";
import type { Project } from "@data/projects";
import ProjectCard from "./projects/ProjectCard.tsx";
import { UI } from "@/i18n/ui";
import type { Lang } from "@/i18n/lang";
import "./ProjectCardGrid.css";

export default function ProjectCardGrid({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const noResultsText = UI[lang].projectCardGrid.noResults;
  const [isRevealed, setIsRevealed] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return false;
  });
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRevealed) return;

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
  }, [isRevealed]);

  if (!projects?.length) {
    return (
      <div className="no-results">
        <p>{noResultsText}</p>
      </div>
    );
  }

  return (
    <div
      ref={gridRef}
      data-react-component
      className={`gallery-grid stagger-children${isRevealed ? " revealed" : ""}`}
    >
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} lang={lang} />
      ))}
    </div>
  );
}