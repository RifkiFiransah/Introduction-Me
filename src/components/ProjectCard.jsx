import React from "react";
import { Link } from "react-router-dom";

function initialsOf(title) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export default function ProjectCard({ experience, index, clamp = true }) {
  const { title, slug, description, role, tech = [], github, image } =
    experience;
  const meta = [role, ...tech].filter(Boolean);

  return (
    <article className="flex flex-col border border-ink/15 bg-surface transition-colors hover:border-ink/40">
      <Link
        to={`/projects/${slug}`}
        aria-label={`View ${title}`}
        className="block w-full border-b border-ink/15"
      >
        {image ? (
          <img
            src={image}
            alt=""
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover"
          />
        ) : (
          <span className="flex aspect-[16/10] w-full items-center justify-center bg-section text-2xl font-semibold text-ink/70">
            {initialsOf(title)}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline gap-3">
          <span className="text-xs tabular-nums text-ink/60">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-xl leading-tight md:text-2xl">
            <Link
              to={`/projects/${slug}`}
              className="transition-colors hover:text-accent"
            >
              {title}
            </Link>
          </h3>
        </div>

        <p
          className={`mt-3 text-sm leading-relaxed text-ink/80 ${
            clamp ? "line-clamp-3" : ""
          }`}
        >
          {description}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-ink/60">
          {meta.join(" / ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-sm">
          <Link to={`/projects/${slug}`} className="link">
            View project
          </Link>
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Repository
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
