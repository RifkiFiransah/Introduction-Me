import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/context";

const menuItems = [
  { key: "home", to: "/#home", labelKey: "nav.home" },
  { key: "about", to: "/#about", labelKey: "nav.about" },
  { key: "projects", to: "/projects", labelKey: "nav.projects" },
  { key: "certification", to: "/certifications", labelKey: "nav.awards" },
  { key: "contact", to: "/#contact", labelKey: "nav.contact" },
];

const homeSections = ["home", "about", "contact"];

function ThemeIcon({ theme }) {
  if (theme === "dark") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3.5" strokeWidth="1.6" />
        <path
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M12 4v2m0 12v2m8-8h-2M6 12H4m12.95 5.657-1.414-1.414M6.464 7.05 5.05 5.636m12.9 0-1.414 1.414M6.464 16.95 5.05 18.364"
        />
      </svg>
    );
  }

  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
      />
    </svg>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { t, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (pathname !== "/") return;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const threshold = 120;
        let current = "home";
        for (const id of homeSections) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) current = id;
        }
        setActiveSection(current);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const closeMenu = () => setIsOpen(false);

  const routeActive = pathname.startsWith("/projects")
    ? "projects"
    : pathname.startsWith("/certifications")
      ? "certification"
      : null;

  const activeKey = routeActive ?? activeSection;
  const languageLabel = `${t("common.languageCode")}. ${t("common.switchLanguage")}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:h-20">
        <Link
          to="/"
          className="flex min-h-11 items-center font-display text-lg leading-none text-ink md:text-xl"
        >
          Rifki Firansah
        </Link>

        <nav
          aria-label={t("nav.primary")}
          className="hidden items-center gap-7 md:flex"
        >
          {menuItems.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <Link
                key={item.key}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 items-center text-sm transition-colors hover:text-accent ${
                  isActive
                    ? "text-accent underline decoration-accent underline-offset-8"
                    : "text-ink/75"
                }`}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageLabel}
            title={t("common.switchLanguage")}
            className="flex h-11 w-11 items-center justify-center border border-ink/20 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {t("common.languageCode")}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-accent hover:text-accent"
            aria-label={
              theme === "dark"
                ? t("nav.switchToLight")
                : t("nav.switchToDark")
            }
          >
            <ThemeIcon theme={theme} />
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageLabel}
            title={t("common.switchLanguage")}
            className="flex h-11 w-11 items-center justify-center border border-ink/20 text-sm font-semibold text-ink"
          >
            {t("common.languageCode")}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink"
            aria-label={
              theme === "dark"
                ? t("nav.switchToLight")
                : t("nav.switchToDark")
            }
          >
            <ThemeIcon theme={theme} />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-ink/15 bg-surface md:hidden"
        >
          <nav
            aria-label={t("nav.mobile")}
            className="mx-auto max-w-6xl px-4 py-2"
          >
            {menuItems.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={closeMenu}
                aria-current={activeKey === item.key ? "page" : undefined}
                className={`flex min-h-[44px] items-center border-b border-ink/10 py-3 text-base last:border-b-0 ${
                  activeKey === item.key ? "text-accent" : "text-ink/80"
                }`}
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
