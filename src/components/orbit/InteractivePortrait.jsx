import React, { useEffect, useRef } from "react";

export default function InteractivePortrait({ stageRef }) {
  const tiltRef = useRef(null);
  const frameRef = useRef(0);
  const pointRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt) return undefined;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const apply = () => {
      frameRef.current = 0;
      const { x, y } = pointRef.current;
      tilt.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
      tilt.style.setProperty("--tilt-y", `${(x * 4).toFixed(2)}deg`);
      tilt.style.setProperty("--shift-x", `${(x * 8).toFixed(2)}px`);
      tilt.style.setProperty("--shift-y", `${(y * 6).toFixed(2)}px`);
    };

    const schedule = () => {
      if (!frameRef.current) {
        frameRef.current = window.requestAnimationFrame(apply);
      }
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      if (!finePointer.matches || reducedMotion.matches) return;

      const rect = stage.getBoundingClientRect();
      pointRef.current = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      schedule();
    };

    const onPointerLeave = () => {
      pointRef.current = { x: 0, y: 0 };
      schedule();
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [stageRef]);

  return (
    <div className="orbit-float">
      <div ref={tiltRef} className="orbit-tilt">
        <img
          src="/images/portrait-1000.webp"
          srcSet="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait-1000.webp 1000w"
          sizes="(min-width: 1280px) 234px, (min-width: 1024px) 187px, (min-width: 640px) 218px, 44vw"
          alt="Rifki Firansah"
          width="1000"
          height="1250"
          fetchPriority="high"
          decoding="async"
          className="orbit-portrait"
        />
      </div>
    </div>
  );
}
