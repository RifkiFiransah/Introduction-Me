import React from "react";

export default function SectionHead({ index, title, children }) {
  return (
    <div
      data-reveal
      className="flex flex-col gap-4 border-t border-ink/15 pt-5 md:flex-row md:items-baseline md:justify-between md:gap-12"
    >
      <div className="flex items-baseline gap-4">
        <span className="text-sm tabular-nums text-accent">{index}</span>
        <h2 className="font-display text-3xl leading-tight md:text-4xl">
          {title}
        </h2>
      </div>
      {children ? (
        <p className="max-w-md text-sm leading-relaxed text-ink/70 md:text-right">
          {children}
        </p>
      ) : null}
    </div>
  );
}
