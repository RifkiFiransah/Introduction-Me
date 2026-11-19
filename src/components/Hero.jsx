import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import TechnologyOrbit from "./orbit/TechnologyOrbit";
import { useLanguage } from "../i18n/context";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="overflow-x-clip border-b border-ink/15">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-14 pt-28 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-36">
        <div>
          <p
            className="hero-rise flex items-center gap-3 text-sm text-ink/70"
            style={{ "--hero-delay": "60ms" }}
          >
            <span aria-hidden="true" className="w-8 h-px bg-accent" />
            {t("hero.eyebrow")}
          </p>

          <h1 className="hero-slide mt-6 font-display text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.92] tracking-[-0.02em]">
            Rifki
            <br />
            Firansah
          </h1>

          <p
            className="hero-rise max-w-xl mt-8 text-lg leading-relaxed text-ink/80"
            style={{ "--hero-delay": "140ms" }}
          >
            {t("hero.description")}
          </p>

          <div
            className="hero-rise flex flex-wrap items-center mt-9 gap-x-8 gap-y-4"
            style={{ "--hero-delay": "220ms" }}
          >
            <Link to="/projects" className="font-semibold link text-accent">
              {t("hero.seeProjects")}
            </Link>
            <Link to="/#contact" className="link text-ink">
              {t("hero.emailMe")}
            </Link>
          </div>

          <SocialLinks
            className="hero-rise mt-10"
            style={{ "--hero-delay": "300ms" }}
          />
        </div>

        <TechnologyOrbit />
      </div>
    </section>
  );
}
