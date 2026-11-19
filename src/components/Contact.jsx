import React, { useState } from "react";
import SectionHead from "./SectionHead";
import SocialLinks from "./SocialLinks";
import { useLanguage } from "../i18n/context";

const email = "muhammadrifkifiransah@gmail.com";

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = name;
    const body = `Name: ${name}\nEmail: ${from}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="05" title={t("nav.contact")}>
          {t("contact.blurb")}
        </SectionHead>

        <div
          data-reveal
          className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:gap-16"
        >
          <div className="md:col-span-5">
            <p className="font-display text-2xl leading-snug md:text-3xl">
              {t("contact.lead")}
            </p>
            <a
              href={`mailto:${email}`}
              className="link mt-6 inline-block break-words text-base"
            >
              {email}
            </a>

            <div className="mt-10 border-t border-ink/15 pt-5">
              <p className="text-sm text-ink/70">{t("contact.elsewhere")}</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-7"
            aria-labelledby="contact-form-title"
          >
            <h3
              id="contact-form-title"
              className="text-sm font-semibold text-ink/70"
            >
              {t("contact.formTitle")}
            </h3>

            <div className="mt-6 space-y-7">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">
                  {t("contact.name")}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder={t("contact.namePlaceholder")}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="field mt-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium">
                  {t("contact.email")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder={t("contact.emailPlaceholder")}
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  required
                  className="field mt-1"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium">
                  {t("contact.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder={t("contact.messagePlaceholder")}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  className="field mt-1 resize-y"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" className="btn-solid">
                {t("contact.send")}
              </button>
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-ink/70"
              >
                {sent ? t("contact.status") : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
