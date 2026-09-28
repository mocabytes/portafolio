import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project, ProjectTourStep } from "@data/projects";
import { UI } from "@/i18n/ui";
import type { Lang } from "@/i18n/lang";
import "./ProjectTour.css";

type TourPhase = "idle" | "entering" | "open" | "exiting";

const AUTOPLAY_INTERVAL = 3500;

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 5v14l11-7-11-7z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
    </svg>
  );
}

/**
 * Tour guiado del producto sobre las screenshots reales de un proyecto.
 *
 * Escucha el evento `open-tour` en window:
 *   detail: { projectId: string }
 */
export default function ProjectTour({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const ui = UI[lang].projectTour;
  const [open, setOpen] = useState(false);
  const [steps, setSteps] = useState<ProjectTourStep[]>([]);
  const [images, setImages] = useState<Project["images"]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<TourPhase>("idle");
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const [playing, setPlaying] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const handleOpen = useCallback(
    (tourSteps: ProjectTourStep[], projectImages: Project["images"]) => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setSteps(tourSteps);
      setImages(projectImages);
      setIndex(0);
      setDirection(0);
      setPlaying(false);
      setPhase("entering");
      setOpen(true);
      document.body.style.overflow = "hidden";
      tourSteps.forEach((step) => {
        const img = projectImages[step.imageIndex];
        if (img) {
          const preload = new Image();
          preload.src = img.src;
        }
      });
    },
    []
  );

  const handleClose = useCallback(() => {
    setPlaying(false);
    setPhase("exiting");
    setTimeout(() => {
      setOpen(false);
      setPhase("idle");
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }, 300);
  }, []);

  const goTo = useCallback(
    (newIndex: number) => {
      if (newIndex === index || newIndex < 0 || newIndex >= steps.length) return;
      setDirection(newIndex > index ? 1 : -1);
      setIndex(newIndex);
      setTimeout(() => setDirection(0), 350);
    },
    [index, steps.length]
  );

  const next = useCallback(() => goTo(index + 1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1), [index, goTo]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) handleClose();
  };

  const toggleAutoplay = useCallback(() => {
    if (!playing && index === steps.length - 1) {
      setDirection(1);
      setIndex(0);
    }
    setPlaying((p) => !p);
  }, [playing, index, steps.length]);

  useEffect(() => {
    if (!playing || reducedMotion || steps.length < 2) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % steps.length);
      setDirection(1);
      setTimeout(() => setDirection(0), 350);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [playing, reducedMotion, steps.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Tab" && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose, prev, next]);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ projectId: string }>;
      const { projectId } = customEvent.detail;
      const project = projects.find((p) => p.id === projectId);
      if (project?.tourSteps?.length) handleOpen(project.tourSteps, project.images);
    };
    window.addEventListener("open-tour", handler);
    return () => window.removeEventListener("open-tour", handler);
  }, [projects, handleOpen]);

  useEffect(() => {
    if (phase === "entering") {
      const timer = setTimeout(() => setPhase("open"), 400);
      return () => clearTimeout(timer);
    }
    if (phase === "open") {
      overlayRef.current?.focus();
    }
  }, [phase]);

  if (!open) return null;

  const step = steps[index];
  const currentImage = images[step?.imageIndex ?? 0];
  const animClass =
    direction === 1 ? "slide-from-right" : direction === -1 ? "slide-from-left" : "";

  return createPortal(
    <div
      ref={overlayRef}
      className={`tour ${phase}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={step ? ui.tourAria(step.title) : undefined}
      tabIndex={-1}
    >
      <button className="tour-close" onClick={handleClose} aria-label={ui.closeAria}>
        <CloseIcon />
      </button>

      <span className="tour-counter">
        {index + 1} / {steps.length}
      </span>

      {index > 0 && (
        <button
          className="tour-arrow tour-arrow--prev"
          onClick={prev}
          aria-label={ui.prevAria}
        >
          <ChevronIcon direction="left" />
        </button>
      )}
      {index < steps.length - 1 && (
        <button
          className="tour-arrow tour-arrow--next"
          onClick={next}
          aria-label={ui.nextAria}
        >
          <ChevronIcon direction="right" />
        </button>
      )}

      <div className="tour-stage" onClick={(e) => e.stopPropagation()}>
        {currentImage && (
          <img
            key={index}
            src={currentImage.src}
            alt={currentImage.alt}
            className={`tour-img ${animClass}`}
          />
        )}
      </div>

      <div className="tour-panel">
        <div className="tour-panel__text">
          <h3 className="tour-panel__title" aria-live="polite">
            {step?.title}
          </h3>
          <p className="tour-panel__desc">{step?.description}</p>
        </div>
        <div className="tour-panel__controls">
          <div className="tour-dots" role="tablist" aria-label={ui.stepsAria}>
            {steps.map((s, i) => (
              <button
                key={i}
                className={`tour-dot ${i === index ? "active" : ""}`}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === index}
                aria-label={ui.stepAria(i + 1, s.title)}
              />
            ))}
          </div>
          {steps.length > 1 && (
            <button
              className={`tour-play ${playing ? "is-playing" : ""}`}
              onClick={toggleAutoplay}
              aria-pressed={playing}
              aria-label={playing ? ui.pauseAria : ui.playAria}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
              {playing ? ui.pause : ui.play}
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}