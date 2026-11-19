import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../data/experience";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";
import { useLanguage } from "../i18n/context";

export default function ProjectsPreview() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="03" title={t("projects.selectedTitle")}>
          {t("projects.selectedBlurb")}
        </SectionHead>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16">
          {experience.slice(0, 4).map((item, index) => (
            <ProjectCard key={item.title} experience={item} index={index} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink/70">{t("projects.selectedNote")}</p>
          <Link to="/projects" className="btn-solid w-fit">
            {t("projects.seeAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
