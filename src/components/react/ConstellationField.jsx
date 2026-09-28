import { useEffect, useRef } from "react";

import "./ConstellationField.css";

const ConstellationField = ({
  dotCount = 60,
  linkDistance = 140,
  dotRadius = 1.6,
  className = "",
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const effectiveDots = isMobile ? Math.min(dotCount, 35) : dotCount;
    const effectiveLinkDistance = isMobile ? linkDistance * 0.75 : linkDistance;
    const canvas = document.createElement("canvas");
    canvas.className = "constellation-field__canvas";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      container.removeChild(canvas);
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points = Array.from({ length: effectiveDots }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: dotRadius * (0.6 + Math.random() * 0.8),
    }));

    let rafId = null;
    let paused = false;

    const draw = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < effectiveLinkDistance) {
            const alpha = (1 - dist / effectiveLinkDistance) * 0.16;
            ctx.strokeStyle = `rgba(244, 114, 182, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of points) {
        ctx.fillStyle = "rgba(249, 168, 212, 0.6)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!paused && !reducedMotion) draw();
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    } else {
      draw();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        paused = !entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(container);

    const onResize = () => {
      resize();
      if (reducedMotion) draw();
    };
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [dotCount, linkDistance, dotRadius]);

  return (
    <div ref={containerRef} className={`constellation-field ${className || ""}`} aria-hidden="true" />
  );
};

export default ConstellationField;