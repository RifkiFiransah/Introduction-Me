import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-32 md:pb-28 md:pt-40">
        <p className="text-sm tabular-nums text-accent">404</p>
        <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink/80">
          {t("notFound.body")}
        </p>
        <Link to="/" className="btn-solid mt-8">
          {t("notFound.cta")}
        </Link>
      </div>
    </section>
  );
}
