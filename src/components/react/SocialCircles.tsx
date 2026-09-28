import { useState, useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PERSONAL } from "@data/personal";
import { UI } from "@/i18n/ui";
import type { Lang } from "@/i18n/lang";
import { MailIcon, GitHubIcon, LinkedInIcon } from "./icons/StatusIcons.tsx";

const enterSpring = {
  type: "spring" as const,
  stiffness: 420,
  damping: 22,
  mass: 0.8,
};

const idleFloat = {
  y: [0, -4, 0],
  transition: {
    y: {
      repeat: Infinity,
      duration: 2,
      ease: "easeInOut" as const,
      repeatType: "mirror" as const,
    },
  },
};

const HINT_SCROLL_THRESHOLD = 200;

export default function SocialCircles({ lang }: { lang: Lang }) {
  const ui = UI[lang].socialCircles;
  const personal = PERSONAL[lang];
  const reducedMotion = useReducedMotion();
  const socialLinks: {
    href: string;
    label: string;
    icon: React.ComponentType<{ size?: number }> | null;
    external: boolean;
  }[] = [
    {
      href: personal.social.linkedin,
      label: "LinkedIn",
      icon: LinkedInIcon,
      external: true,
    },
    {
      href: `mailto:${personal.email}`,
      label: "Email",
      icon: MailIcon,
      external: false,
    },
    {
      href: personal.social.github,
      label: "GitHub",
      icon: GitHubIcon,
      external: true,
    },
    {
      href: personal.cvPath,
      label: "CV",
      icon: null,
      external: false,
    },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => {
    setDismissed(true);
    setIsOpen((prev) => !prev);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > HINT_SCROLL_THRESHOLD) {
        setShowHint(true);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <div className="social-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="social-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            tabIndex={-1}
          />
        )}
      </AnimatePresence>

      <motion.button
        ref={triggerRef}
        className="social-trigger"
        onClick={toggle}
        aria-label={isOpen ? ui.close : ui.open}
        aria-expanded={isOpen}
        aria-controls="social-circles-panel"
        animate={
          reducedMotion
            ? { rotate: isOpen ? 45 : 0 }
            : isOpen
              ? { rotate: 45, y: 0 }
              : idleFloat
        }
        whileHover={reducedMotion ? undefined : { scale: 1.12 }}
        whileTap={reducedMotion ? undefined : { scale: 0.93 }}
        transition={
          isOpen
            ? { type: "spring", stiffness: 300, damping: 22 }
            : {
                rotate: { type: "spring", stiffness: 300, damping: 22 },
                y: { duration: 0.3, ease: "easeOut" },
              }
        }
      >
        <img src="/favicon.svg" alt="" aria-hidden="true" width="26" height="26" />
      </motion.button>

      <div id="social-circles-panel" className="social-circles-wrapper">
        <AnimatePresence>
          {isOpen &&
            socialLinks.map((link, i) => {
              const Icon = link.icon;
              const extraProps = link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : link.href.startsWith("mailto")
                  ? {}
                  : { download: "" };

              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="social-circle"
                  aria-label={link.label}
                  initial={reducedMotion ? false : { scale: 0, opacity: 0, y: 10 }}
                  animate={reducedMotion ? { scale: 1, opacity: 1, y: 0 } : { scale: 1, opacity: 1, y: 0 }}
                  exit={reducedMotion ? { scale: 1, opacity: 1, y: 0 } : { scale: 0, opacity: 0, y: -10 }}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          scale: 1.12,
                          borderColor: "var(--color-accent)",
                          color: "var(--color-text-primary)",
                        }
                  }
                  whileTap={reducedMotion ? undefined : { scale: 0.93 }}
                  transition={{
                    ...enterSpring,
                    delay: reducedMotion ? 0 : (socialLinks.length - 1 - i) * 0.04,
                  }}
                  onClick={() => setTimeout(close, 120)}
                  {...extraProps}
                >
                  {Icon ? <Icon size={20} /> : <span className="circle-text">CV</span>}
                </motion.a>
              );
            })}
        </AnimatePresence>
      </div>

      <div className="social-hint">
        <AnimatePresence>
          {showHint && !dismissed && (
            <motion.div
              className="social-hint-pill"
              initial={{ opacity: 0, x: 16, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              <span className="social-hint-text">{ui.hint}</span>
              <span className="social-hint-arrow" aria-hidden="true">
                →
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .social-container {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 60;
        }

        .social-backdrop {
          position: fixed;
          inset: 0;
          z-index: 59;
        }

        .social-circles-wrapper {
          position: absolute;
          bottom: calc(3rem + 0.75rem);
          left: 50%;
          width: 3rem;
          margin-left: -1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          z-index: 61;
        }

        .social-circle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: var(--color-bg-glass);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--color-border-default);
          color: var(--color-text-secondary);
        }

        .circle-text {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: inherit;
        }

        .social-hint {
          position: absolute;
          right: calc(3rem + 1.25rem);
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          z-index: 62;
        }

        .social-hint-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.875rem;
          border-radius: 100px;
          background: var(--color-bg-glass);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--color-border-default);
          box-shadow: 0 2px 12px rgb(0 0 0 / 0.25);
          white-space: nowrap;
        }

        .social-hint-text {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: var(--color-text-secondary);
          text-transform: uppercase;
        }

        .social-hint-arrow {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--color-accent);
          animation: bounce-subtle 2s var(--ease-in-out-circ) infinite;
        }

        .social-trigger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border-default);
          cursor: pointer;
          box-shadow: 0 2px 12px rgb(0 0 0 / 0.35);
          z-index: 62;
          position: relative;
        }

        .social-trigger img {
          display: block;
        }

        .social-trigger:focus-visible,
        .social-circle:focus-visible {
          outline: 2px solid var(--color-accent);
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .social-hint {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
