import React, { useState, useRef, useEffect } from "react";

export default function ProjectCard({ experience }) {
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

  const {
    title,
    description,
    longDescription,
    tech = [],
    demo,
    github,
    image, // optional: image url
  } = experience;

  return (
    <>
      <article
        className="overflow-hidden transition-shadow duration-300 shadow-md cursor-pointer group bg-surface text-ink rounded-2xl hover:shadow-xl"
        onClick={() => setOpen(true)}
        aria-label={`Open details for ${title}`}
        role="button"
      >
        <div className="relative w-full h-48 md:h-56 bg-section">
          {image ? (
            <img
              src={image}
              alt={title}
              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-2xl font-bold text-white bg-gradient-to-br from-primary to-primary-dark">
              {title
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </div>
          )}
          <div className="absolute inset-0 pointer-events-none bg-black/10"></div>
        </div>

        <div className="p-5">
          <h3 className="mb-2 text-xl font-semibold md:text-2xl">{title}</h3>
          <p className="mb-3 text-sm text-ink/70 line-clamp-3">{description}</p>

          {/* <div className="flex flex-wrap gap-2 mb-4">
            {tech.slice(0, 6).map((t, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs font-medium border rounded-full bg-section text-ink/80 border-ink/10"
              >
                {t}
              </span>
            ))}
            {tech.length > 6 && (
              <span className="self-center text-xs text-ink/60">
                +{tech.length - 6} more
              </span>
            )}
          </div> */}

          <div className="flex gap-3">
            {/* {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-block px-3 py-2 text-sm text-white transition rounded-md bg-primary hover:bg-primary-dark"
              >
                Live Demo
              </a>
            )}

            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-block px-3 py-2 text-sm border rounded-md border-ink/10 hover:border-ink/20 text-ink"
              >
                GitHub
              </a>
            )} */}

            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
              className="px-3 py-2 ml-auto text-sm border rounded-md bg-section hover:bg-surface border-ink/10"
              aria-label={`Show more details about ${title}`}
            >
              Details
            </button>
          </div>
        </div>
      </article>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            ref={modalRef}
            className="relative z-10 max-w-4xl w-full max-h-[90vh] bg-surface text-ink rounded-2xl shadow-xl overflow-y-auto mt-16"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} details`}
          >
            <div className="relative flex items-center justify-center px-4 bg-section md:px-8">
              {image ? (
                <img
                  src={image}
                  alt={title}
                  className="w-full max-w-full max-h-[45vh] object-contain rounded-lg"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-64 text-4xl font-bold text-white rounded-lg bg-gradient-to-br from-primary to-primary-dark">
                  {title
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </div>
              )}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 to-transparent"></div>
              <button
                onClick={() => setOpen(false)}
                className="absolute z-10 flex items-center justify-center text-white transition rounded-full top-1 right-1 w-9 h-9 bg-black/40 hover:bg-black/70"
                aria-label="Close details"
              >
                ✕
              </button>
            </div>

            <div className="p-6 md:p-8">
              <h4 className="text-2xl font-bold md:text-3xl">{title}</h4>

              <p className="mt-4 leading-relaxed text-ink/80">
                {longDescription || description}
              </p>

              <div className="mt-5">
                <h5 className="mb-2 text-sm font-semibold text-ink/70">
                  Tech stack
                </h5>
                <div className="flex flex-wrap gap-2">
                  {tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs border rounded-full bg-section text-ink/80 border-ink/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-md"
                  >
                    View Live
                  </a>
                )}
                <a
                  href={github || "#"}
                  target={github ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!github) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  className={`inline-flex items-center gap-2 border px-5 py-2.5 rounded-md ${
                    github
                      ? "border-ink/10 hover:border-ink/20 text-ink"
                      : "border-dashed border-ink/20 text-ink/40 cursor-not-allowed"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  {github ? "View Code" : "Github link belum diisi"}
                </a>

                {/* <button
                  onClick={() => setOpen(false)}
                  className="ml-auto text-sm text-ink/70 hover:text-ink border px-5 py-2.5 rounded-md border-ink/10 hover:border-ink/20"
                >
                  Close
                </button> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
