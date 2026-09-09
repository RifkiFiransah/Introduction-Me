import React from "react";
import { featuredProjects } from "../data/featuredProjects";
import FeaturedProjectCard from "./FeaturedProjectCard";

export default function FeaturedProjects() {
  return (
    <section id="featured" className="pt-10 pb-24 bg-section">
      <div className="max-w-5xl px-4 pt-20 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-extrabold md:text-4xl text-ink">
            Proyek Unggulan
          </h2>
          <span className="inline-block w-20 h-1 mb-6 rounded bg-ink"></span>
          <p className="max-w-2xl mx-auto leading-relaxed text-ink/70">
            Highlighted projects that showcase my experience in full-stack development, IoT integration, and real-world problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
