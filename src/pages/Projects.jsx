import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../data/experience";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <>
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 md:pb-16 md:pt-36">
          <Link to="/" className="link text-sm">
            Back to home
          </Link>

          <p className="mt-10 flex items-center gap-3 text-sm text-ink/70">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Archive
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            Projects
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            Every project in the portfolio, from village service portals and
            tourism sites to farm operations and retail tools. Open a card for
            the full story, the screenshots, and the repository.
          </p>
        </div>
      </section>

      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map((item, index) => (
              <ProjectCard key={item.title} experience={item} index={index} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link to="/" className="link">
              Back to home
            </Link>
            <Link to="/certifications" className="link">
              See certifications
            </Link>
            <Link to="/#contact" className="link">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
