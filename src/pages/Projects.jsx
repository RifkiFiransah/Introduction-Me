import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../data/experience";
import ProjectCard from "../components/ProjectCard";
import { useLanguage } from "../i18n/context";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <>
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 md:pb-16 md:pt-36">
          <Link to="/" className="link text-sm">
            {t("common.backToHome")}
          </Link>

          <p className="mt-10 flex items-center gap-3 text-sm text-ink/70">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {t("projects.eyebrow")}
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            {t("projects.title")}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            {t("projects.intro")}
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
              {t("common.backToHome")}
            </Link>
            <Link to="/certifications" className="link">
              {t("common.seeCertifications")}
            </Link>
            <Link to="/#contact" className="link">
              {t("common.sendMessage")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
