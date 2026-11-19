import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/context";
import { localized } from "../i18n/localized";

export default function AwardList({
  items,
  clamp = true,
  columns = "sm:grid-cols-2 lg:grid-cols-4",
}) {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleOpen = (item) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <>
      <ul className={`mt-12 grid gap-6 md:mt-16 ${columns}`}>
        {items.map((award, index) => (
          <li
            key={award.title}
            data-reveal
            style={{ "--reveal-delay": `${Math.min(index, 5) * 60}ms` }}
            className="group flex flex-col border border-ink/15 bg-surface transition-colors hover:border-accent/50"
          >
            <button
              type="button"
              onClick={() => handleOpen(award)}
              aria-label={t("awards.openDetails", { title: award.title })}
              className="block w-full overflow-hidden border-b border-ink/15"
            >
              {award.image ? (
                <img
                  src={award.image}
                  alt=""
                  width="320"
                  height="240"
                  loading="lazy"
                  decoding="async"
                   className="aspect-[4/3] w-full bg-surface object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <span className="flex aspect-[4/3] w-full items-center justify-center bg-section text-sm text-ink/70">
                  {t("awards.noImage")}
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs tabular-nums text-ink/60">{award.date}</p>
              <h3 className="mt-2 font-display text-lg leading-snug md:text-xl">
                <button
                  type="button"
                  onClick={() => handleOpen(award)}
                  className="text-left transition-colors group-hover:text-accent"
                >
                  {award.title}
                </button>
              </h3>
              <p className="mt-1 text-sm text-ink/70">{award.organization}</p>
              <p
                className={`mt-3 text-sm leading-relaxed text-ink/80 ${
                  clamp ? "line-clamp-3" : ""
                }`}
              >
                {localized(award.description, lang)}
              </p>
              <button
                type="button"
                onClick={() => handleOpen(award)}
                className="link mt-auto self-start pt-4 text-sm"
              >
                {t("common.details")}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {open && selected ? (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-ink/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="relative flex min-h-full items-start justify-center p-4 md:p-8">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="award-dialog-title"
              className="w-full max-w-3xl border border-ink/20 bg-surface text-ink"
            >
              <div className="flex items-start justify-between gap-6 border-b border-ink/15 p-5 md:p-6">
                <div>
                  <p className="text-xs text-ink/70">{selected.organization}</p>
                  <h4
                    id="award-dialog-title"
                    className="mt-2 font-display text-2xl leading-tight md:text-3xl"
                  >
                    {selected.title}
                  </h4>
                </div>
                <button
                  type="button"
                  ref={closeRef}
                  onClick={() => setOpen(false)}
                  aria-label={t("awards.closeDetails")}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 transition-colors hover:border-accent hover:text-accent"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 6l12 12M6 18L18 6"
                    />
                  </svg>
                </button>
              </div>

              {selected.image ? (
                <img
                  src={selected.image}
                  alt={t("awards.certificateAlt", { title: selected.title })}
                  width="720"
                  height="540"
                  className="max-h-[45vh] w-full border-b border-ink/15 bg-section object-contain"
                />
              ) : null}

              <div className="p-5 md:p-6">
                <p className="text-sm text-ink/70">{selected.date}</p>
                <p className="mt-4 leading-relaxed text-ink/80">
                  {localized(
                    selected.longDescription || selected.description,
                    lang,
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-ghost mt-7"
                >
                  {t("common.close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
