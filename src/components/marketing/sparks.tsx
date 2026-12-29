"use client";

import * as React from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; width: number };

const MAX_SPARKS = 70;

/**
 * Sparks flying off the grinder, drawn on a canvas over the hero photo.
 * `x` and `y` locate the source, as fractions of the canvas. Purely decorative:
 * stops off-screen, never starts under prefers-reduced-motion.
 */
export function Sparks({ x, y, className }: { x: number; y: number; className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let sparks: Spark[] = [];
    let frame = 0;

    const fit = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    const born = (): Spark => ({
      x: canvas.width * x,
      y: canvas.height * y,
      vx: (Math.random() - 0.25) * 7,
      vy: -Math.random() * 6 - 1,
      life: 1,
      width: Math.random() * 2 + 0.8,
    });
    const tick = () => {
      frame = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (sparks.length < MAX_SPARKS) sparks.push(born());
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.07;
        s.life -= 0.011;
        ctx.strokeStyle = `rgba(255, ${Math.round(120 + Math.max(s.life, 0) * 110)}, 60, ${Math.max(s.life, 0)})`;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2);
        ctx.stroke();
      }
    };

    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) tick();
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, [x, y]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
