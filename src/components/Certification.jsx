import React from "react";
import { Link } from "react-router-dom";
import { awards } from "../data/awards";
import SectionHead from "./SectionHead";
import AwardList from "./AwardList";

export default function Certification() {
  return (
    <section id="certification" className="border-b border-ink/15 bg-section">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="04" title="Recognition">
          A short selection. The certification page holds the rest.
        </SectionHead>

        <AwardList items={awards.slice(0, 4)} columns="sm:grid-cols-2" />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink/70">
            Awards, certificates, and programs with the full notes.
          </p>
          <Link to="/certifications" className="btn-solid w-fit">
            See all certifications
          </Link>
        </div>
      </div>
    </section>
  );
}
