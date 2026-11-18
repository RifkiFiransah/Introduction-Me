import React from "react";
import { Link, useParams } from "react-router-dom";
import { experience } from "../data/experience";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = experience.findIndex((item) => item.slug === slug);

  if (index === -1) return <NotFound />;

  const project = experience[index];
  const gallery = project.gallery ?? [];
  const total = String(experience.length).padStart(2, "0");
  const number = String(index + 1).padStart(2, "0");
  const prev = experience[(index - 1 + experience.length) % experience.length];
  const next = experience[(index + 1) % experience.length];

  return (
    <>
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 md:pb-20 md:pt-36">
          <Link to="/projects" className="link text-sm">
            All projects
          </Link>

          <p className="mt-10 flex items-center gap-3 text-sm text-ink/70">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Project {number} / {total}
          </p>

          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            {project.description}
          </p>

          {project.demo || project.github ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  Open live site
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Repository on GitHub
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-b border-ink/15 bg-section">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/15 pt-5">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">
              Gallery
            </h2>
            <p className="text-sm text-ink/70">
              {gallery.length}{" "}
              {gallery.length === 1 ? "screenshot" : "screenshots"}
            </p>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14">
            <div className="grid gap-6">
              {gallery.map((shot) => (
                <figure
                  key={shot.caption}
                  className="border border-ink/15 bg-surface"
                >
                  <img
                    src={shot.src}
                    alt={`${project.title} - ${shot.caption}`}
                    width="960"
                    height="600"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  <figcaption className="border-t border-ink/15 px-5 py-3 text-sm text-ink/70">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <aside className="lg:pt-1">
              <h3 className="text-sm font-semibold text-ink/70">At a glance</h3>
              <dl className="mt-4 space-y-5 border-t border-ink/15 pt-5 text-sm">
                {project.role ? (
                  <div>
                    <dt className="text-ink/60">Role</dt>
                    <dd className="mt-1">{project.role}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-ink/60">Stack</dt>
                  <dd className="mt-1 leading-relaxed">
                    {project.tech.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink/60">Project</dt>
                  <dd className="mt-1 tabular-nums">
                    {number} / {total}
                  </dd>
                </div>
                {project.github ? (
                  <div>
                    <dt className="text-ink/60">Source</dt>
                    <dd className="mt-1">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link break-words"
                      >
                        GitHub repository
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link to="/projects" className="link text-sm">
              All projects
            </Link>
            <p className="text-sm tabular-nums text-ink/60">
              {number} / {total}
            </p>
          </div>

          <nav aria-label="Project navigation" className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              to={`/projects/${prev.slug}`}
              className="group border border-ink/15 p-5 transition-colors hover:border-ink/40"
            >
              <span className="text-xs text-ink/60">Previous</span>
              <span className="mt-2 block font-display text-xl leading-snug transition-colors group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
            <Link
              to={`/projects/${next.slug}`}
              className="group border border-ink/15 p-5 transition-colors hover:border-ink/40 sm:text-right"
            >
              <span className="text-xs text-ink/60">Next</span>
              <span className="mt-2 block font-display text-xl leading-snug transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
