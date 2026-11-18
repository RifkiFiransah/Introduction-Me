import React from "react";
import { Link } from "react-router-dom";
import SectionHead from "./SectionHead";

const skillGroups = [
  {
    label: "Programming & Framework",
    items: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "next.js",
      "React.js",
      "React Native",
      "PHP (Laravel, CodeIgniter)",
      "Python",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    label: "API & Testing",
    items: ["RESTful API", "Postman", "Swagger", "Unit Testing"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Google Cloud Platform (GCP)", "Docker", "Git", "GitHub"],
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-ink/15">
      <div className="max-w-6xl px-4 py-20 mx-auto md:py-28">
        <SectionHead index="01" title="About">
          A short version of the longer story.
        </SectionHead>

        <div className="grid gap-12 mt-10 md:mt-14 md:grid-cols-12 md:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-ink/80 md:col-span-7">
            <p>
              I work mostly in Laravel and React, and I reach for plain HTML,
              CSS, and JavaScript when that is the right tool. The projects I
              have shipped serve village offices, tourism, farm operations, and
              small shops, so the interface has to stay readable for people who
              do not work in tech every day.
            </p>
            <p>
              I care about the part after the first demo: tightening layouts,
              fixing keyboard and contrast problems, trimming page weight, and
              leaving code the next person can read. If a project needs one
              developer to stay with it through launch, that is the work I take.
            </p>
            <p>
              You can read the project notes below, or{" "}
              <Link to="/#contact" className="font-semibold link text-ink">
                send me a message
              </Link>
              .
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm font-semibold tracking-wide text-ink/70">
              Toolkit
            </h3>
            <dl className="mt-4 border-t border-ink/15">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-3 text-sm"
                >
                  <dt className="text-ink/70">{group.label}</dt>
                  <dd className="leading-relaxed text-ink/80">
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
