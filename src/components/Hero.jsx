import React from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/rifkifiransah.JPG";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section id="home" className="border-b border-ink/15">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-14 pt-28 md:grid-cols-[1.35fr_0.9fr] md:items-end md:gap-16 md:pb-20 md:pt-36">
        <div>
          <p className="flex items-center gap-3 text-sm text-ink/70">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Web developer
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.92] tracking-[-0.02em]">
            Rifki
            <br />
            Firansah
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80">
            I build websites and web apps with Laravel, React, and plain HTML.
            Recent work covers village public services, tourism, agriculture,
            and retail.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/projects" className="link font-semibold text-accent">
              See the projects
            </Link>
            <Link to="/#contact" className="link text-ink">
              Email me
            </Link>
          </div>

          <SocialLinks className="mt-10" />
        </div>

        <figure className="md:pb-1">
          <img
            src={portrait}
            alt="Rifki Firansah"
            width="800"
            height="1000"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full border border-ink/20 object-cover grayscale contrast-[1.05]"
          />
        </figure>
      </div>
    </section>
  );
}
