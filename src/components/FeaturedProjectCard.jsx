import React, { useState, useRef, useEffect } from "react";

export default function FeaturedProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClickOutside(e) {
      if (open && modalRef.current && !modalRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const { title, role, description, tech = [], github, demo, bullets } = project;

  return (
    <>
      <article
        className="group relative bg-surface text-ink rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border border-ink/5 hover:border-primary/30"
        onClick={() => setOpen(true)}
        aria-label={`Open details for ${title}`}
        role="button"
      >
        {/* top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-accent-cyan" />

        <div className="p-6">
          {/* header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold shadow-md">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg md:text-xl font-bold leading-tight">
                {title}
              </h3>
              <span className="inline-block mt-1 text-xs font-semibold tracking-wide uppercase text-primary">
                {role}
              </span>
            </div>
          </div>

          {/* description */}
          <p className="text-sm leading-relaxed text-ink/70 mb-4 line-clamp-2">
            {description}
          </p>

          {/* tech chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            {tech.slice(0, 4).map((t, i) => (
              <span
                key={i}
                className="bg-primary/10 text-primary-dark dark:text-primary px-2.5 py-1 rounded-full text-[11px] font-semibold"
              >
                {t}
              </span>
            ))}
            {tech.length > 4 && (
              <span className="text-[11px] text-ink/50 self-center">
                +{tech.length - 4} more
              </span>
            )}
          </div>

          {/* actions */}
          <div className="flex items-center gap-2 pt-4 border-t border-ink/5">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/70 hover:text-primary transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Code
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/70 hover:text-primary transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Live
              </a>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-ink/50 hover:text-primary transition"
            >
              Details
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </article>

      {/* modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            ref={modalRef}
            className="relative z-10 max-w-3xl w-full max-h-[85vh] overflow-y-auto bg-surface text-ink rounded-2xl shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} details`}
          >
            {/* modal header */}
            <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur border-b border-ink/5">
              <div className="flex items-center gap-4 p-6 pb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xl font-bold">{title}</h4>
                  <span className="text-xs font-semibold tracking-wide uppercase text-primary">
                    {role}
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-section transition text-ink/50 hover:text-ink"
                  aria-label="Close details"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 pt-4">
              {/* tech stack */}
              <div className="mb-6">
                <h5 className="text-xs font-bold tracking-wider uppercase text-ink/50 mb-3">
                  Tech Stack
                </h5>
                <div className="flex flex-wrap gap-2">
                  {tech.map((t, i) => (
                    <span
                      key={i}
                      className="bg-primary/10 text-primary-dark dark:text-primary px-3 py-1.5 rounded-full text-xs font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* highlights */}
              <div className="mb-6">
                <h5 className="text-xs font-bold tracking-wider uppercase text-ink/50 mb-3">
                  Highlights
                </h5>
                <ul className="space-y-3">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                      <span className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* actions */}
              <div className="flex gap-3 pt-4 border-t border-ink/5">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink text-surface text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    View Code
                  </a>
                )}
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                    Live Demo
                  </a>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="ml-auto text-sm text-ink/50 hover:text-ink transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
