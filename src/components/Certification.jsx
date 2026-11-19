import React from "react";
import { Link } from "react-router-dom";
import { awards } from "../data/awards";
import SectionHead from "./SectionHead";
import AwardList from "./AwardList";
import { useLanguage } from "../i18n/context";

export default function Certification() {
  const { t } = useLanguage();

  return (
    <section id="certification" className="border-b border-ink/15 bg-section">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="04" title={t("awards.title")}>
          {t("awards.blurb")}
        </SectionHead>

        <AwardList items={awards.slice(0, 4)} columns="sm:grid-cols-2" />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink/70">{t("certifications.note")}</p>
          <Link to="/certifications" className="btn-solid w-fit">
            {t("certifications.seeAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
