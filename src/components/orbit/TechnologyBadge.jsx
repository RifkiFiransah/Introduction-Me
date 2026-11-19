import React from "react";
import TechIcon from "./TechIcon";

export default function TechnologyBadge({ technology, selected, onSelect }) {
  return (
    <button
      type="button"
      data-tech-badge
      aria-label={technology.name}
      aria-expanded={selected}
      aria-controls={selected ? "technology-detail" : undefined}
      title={technology.label ?? technology.name}
      onClick={onSelect}
      className={`orbit-badge ${selected ? "is-selected" : ""}`}
      style={{ "--tech": technology.color }}
    >
      <TechIcon id={technology.id} />
    </button>
  );
}
