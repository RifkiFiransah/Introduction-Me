import React, { forwardRef } from "react";
import { useLanguage } from "../../i18n/context";
import { localized } from "../../i18n/localized";

const TechnologyDetail = forwardRef(function TechnologyDetail(
  { technology, onClose },
  ref,
) {
  const { lang, t } = useLanguage();

  return (
    <div
      ref={ref}
      id="technology-detail"
      role="dialog"
      aria-labelledby="technology-detail-title"
      tabIndex={-1}
      className="orbit-detail"
      style={{ "--tech": technology.color }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("orbit.closeDetail")}
        className="orbit-detail-close"
      >
        <span aria-hidden="true">&times;</span>
      </button>
      <p className="orbit-detail-category">
        <span aria-hidden="true" className="orbit-badge-dot" />
        {localized(technology.category, lang)}
      </p>
      <h3 id="technology-detail-title" className="orbit-detail-title">
        {technology.name}
      </h3>
      <p className="orbit-detail-copy">
        {localized(technology.description, lang)}
      </p>
    </div>
  );
});

export default TechnologyDetail;
