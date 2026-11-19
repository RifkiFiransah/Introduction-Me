import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";

export default function Download() {
  const { t } = useLanguage();

  return (
    <section id="cv" className="border-b border-ink/15 bg-section">
      <div className="max-w-6xl px-4 py-16 mx-auto md:py-20">
        <div
          data-reveal
          className="flex flex-col gap-8 pt-5 border-t border-ink/15 md:flex-row md:items-end md:justify-between md:gap-12"
        >
          <div>
            <p className="text-sm tabular-nums text-accent">02</p>
            <h2 className="mt-3 text-3xl leading-tight font-display md:text-4xl">
              {t("download.title")}
            </h2>
            <p className="max-w-xl mt-3 text-ink/80">{t("download.blurb")}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/assets/cv/CV_Muhammad_Rifki_Firansah.pdf"
              download="Rifki_Firansah_CV.pdf"
              className="btn-solid"
            >
              {t("download.button")}
            </a>
            <Link to="/#contact" className="btn-ghost">
              {t("download.ask")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
