import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import { localized } from "../i18n/localized";

function initialsOf(title) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export default function ProjectCard({ experience, index, clamp = true }) {
  const { lang, t } = useLanguage();
  const { title, slug, description, role, tech = [], github, image } =
    experience;
  const meta = [role, ...tech].filter(Boolean);

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${Math.min(index, 5) * 60}ms` }}
      className="group flex flex-col border border-ink/15 bg-surface transition-colors hover:border-accent/50 hover:bg-section"
    >
      <Link
        to={`/projects/${slug}`}
        aria-label={t("projects.openDetails", { title })}
        className="block w-full overflow-hidden border-b border-ink/15"
      >
        {image ? (
          <img
            src={image}
            alt=""
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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
              className="transition-colors group-hover:text-accent"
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
          {localized(description, lang)}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-ink/60">
          {meta.join(" / ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-sm">
          <Link to={`/projects/${slug}`} className="link">
            {t("common.viewProject")}
          </Link>
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              {t("common.repository")}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
