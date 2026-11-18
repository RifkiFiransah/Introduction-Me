import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../data/experience";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";

export default function ProjectsPreview() {
  return (
    <section id="projects" className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="03" title="Selected work">
          Four projects here. The archive holds the full list.
        </SectionHead>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16">
          {experience.slice(0, 4).map((item, index) => (
            <ProjectCard key={item.title} experience={item} index={index} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink/70">
            Roles, stacks, and repositories for every project.
          </p>
          <Link to="/projects" className="btn-solid w-fit">
            See all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
