import React from "react";
import { Link } from "react-router-dom";
import SectionHead from "./SectionHead";
import { useLanguage } from "../i18n/context";

const skillGroups = [
  {
    labelKey: "about.skills.programming",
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
    labelKey: "about.skills.databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    labelKey: "about.skills.apis",
    items: ["RESTful API", "Postman", "Swagger", "Unit Testing"],
  },
  {
    labelKey: "about.skills.cloud",
    items: ["Google Cloud Platform (GCP)", "Docker", "Git", "GitHub"],
  },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-ink/15">
      <div className="max-w-6xl px-4 py-20 mx-auto md:py-28">
        <SectionHead index="01" title={t("nav.about")}>
          {t("about.blurb")}
        </SectionHead>

        <div
          data-reveal
          className="grid gap-12 mt-10 md:mt-14 md:grid-cols-12 md:gap-16"
        >
          <div className="space-y-5 text-lg leading-relaxed text-ink/80 md:col-span-7">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>
              {t("about.p3a")}{" "}
              <Link to="/#contact" className="font-semibold link text-ink">
                {t("common.sendMessageLink")}
              </Link>
              {t("about.p3b")}
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm font-semibold tracking-wide text-ink/70">
              {t("about.toolkit")}
            </h3>
            <dl className="mt-4 border-t border-ink/15">
              {skillGroups.map((group) => (
                <div
                  key={group.labelKey}
                  className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-3 text-sm"
                >
                  <dt className="text-ink/70">{t(group.labelKey)}</dt>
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
