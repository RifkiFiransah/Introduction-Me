import React, { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, label[for], [role='button']";
const NATIVE = "input, textarea, select, [contenteditable='true']";
const TEXT = "p, h1, h2, h3, h4, h5, h6, li, dt, dd, figcaption, blockquote, label";
const MEDIA = "img, figure, picture, video";

export default function CustomCursor() {
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let frame = null;

    const draw = () => {
      const dx = pointerX - ringX;
      const dy = pointerY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(dx) + Math.abs(dy) < 0.1) {
        ringX = pointerX;
        ringY = pointerY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        frame = null;
        return;
      }

      frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame === null) frame = window.requestAnimationFrame(draw);
      ring.classList.add("is-visible");
    };

    const stop = () => {
      ring.classList.remove("is-visible");
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const onMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const native = Boolean(target.closest(NATIVE));
      const interactive = Boolean(target.closest(INTERACTIVE));
      const text = Boolean(target.closest(TEXT));
      const media = Boolean(target.closest(MEDIA));

      ring.classList.toggle("is-native", native);
      ring.classList.toggle("is-hover", interactive && !native);
      ring.classList.toggle("is-text", text && !interactive && !native);
      ring.classList.toggle("is-media", media && !interactive && !native);

      start();
    };

    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");
    const onLeave = () => {
      stop();
      onUp();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-custom-cursor");
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <span ref={ringRef} className="cursor-ring" />
    </div>
  );
}
