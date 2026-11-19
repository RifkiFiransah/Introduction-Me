import React from "react";

export default function OrbitRing({ diameter, tone }) {
  return (
    <svg
      aria-hidden="true"
      className={`orbit-ring ${tone}`}
      viewBox="0 0 100 100"
      style={{
        width: `${diameter}%`,
        height: `${diameter}%`,
      }}
    >
      <circle cx="50" cy="50" r="49.5" />
    </svg>
  );
}
