import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import { useLanguage } from "../i18n/context";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="text-ink">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-ink/70">
            &copy; {new Date().getFullYear()} Rifki Firansah.{" "}
            {t("footer.builtWith")}
          </p>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <li>
                <Link to="/projects" className="link">
                  {t("nav.projects")}
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="link">
                  {t("nav.awards")}
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="link">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}
