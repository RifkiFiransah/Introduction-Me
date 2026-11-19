import React, { useEffect, useRef, useState } from "react";
import { technologies } from "../../data/technologies";
import { useLanguage } from "../../i18n/context";
import InteractivePortrait from "./InteractivePortrait";
import OrbitRing from "./OrbitRing";
import TechnologyBadge from "./TechnologyBadge";
import TechnologyDetail from "./TechnologyDetail";

const rings = [
  { diameter: 74, duration: 25, radius: 37, reverse: false, tone: "is-inner" },
  {
    diameter: 87,
    duration: 35,
    radius: 43.5,
    reverse: true,
    tone: "is-middle",
  },
  { diameter: 100, duration: 45, radius: 50, reverse: false, tone: "is-outer" },
];

const badgeDuration = 45;

export default function TechnologyOrbit() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  const selectedTechnology = technologies.find((item) => item.id === selected);

  useEffect(() => {
    if (!selected) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      if (event.target.closest?.("[data-tech-badge]")) return;
      setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [selected]);

  const closeDetail = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <figure className="orbit-figure">
      <div
        ref={stageRef}
        role="group"
        aria-label={t("orbit.label")}
        className={`orbit-stage ${paused ? "is-paused" : ""}`}
      >
        {rings.map((ring) => (
          <OrbitRing
            key={ring.tone}
            diameter={ring.diameter}
            duration={ring.duration}
            reverse={ring.reverse}
            tone={ring.tone}
          />
        ))}

        <InteractivePortrait stageRef={stageRef} />

        {technologies.map((technology) => {
          const ring = rings[technology.ring];
          return (
            <div
              key={technology.id}
              className={`orbit-arm ${
                technology.ring === 2 ? "orbit-arm-outer" : ""
              } ${selected === technology.id ? "is-selected" : ""}`}
              style={{
                "--start": `${technology.angle - 90}deg`,
                "--sweep": "360deg",
                "--duration": `${badgeDuration}s`,
                "--radius": `${ring.radius}%`,
              }}
            >
              <div className="orbit-anchor">
                <TechnologyBadge
                  technology={technology}
                  selected={selected === technology.id}
                  onSelect={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelected((current) =>
                      current === technology.id ? null : technology.id,
                    );
                  }}
                />
              </div>
            </div>
          );
        })}

        {selectedTechnology ? (
          <TechnologyDetail
            ref={panelRef}
            technology={selectedTechnology}
            onClose={closeDetail}
          />
        ) : null}
      </div>

      <div className="orbit-controls">
        <p className="orbit-hint">{t("orbit.hint")}</p>
        <button
          type="button"
          className="orbit-toggle"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? t("orbit.play") : t("orbit.pause")}
          title={paused ? t("orbit.play") : t("orbit.pause")}
        >
          {paused ? (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
            </svg>
          )}
        </button>
      </div>
    </figure>
  );
}
