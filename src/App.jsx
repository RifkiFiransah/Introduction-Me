import React, { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Home from "./pages/Home";
import { experience } from "./data/experience";
import { useLanguage } from "./i18n/context";
import { localized } from "./i18n/localized";
import useScrollReveal from "./hooks/useScrollReveal";
import { siteBase } from "./site";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Certifications = lazy(() => import("./pages/Certifications"));
const NotFound = lazy(() => import("./pages/NotFound"));

const projectBySlug = new Map(experience.map((item) => [item.slug, item]));

function titleFor(pathname, t) {
  if (pathname === "/") return t("meta.homeTitle");
  if (pathname === "/projects") return t("meta.projectsTitle");
  if (pathname === "/certifications") return t("meta.certificationsTitle");
  if (pathname.startsWith("/projects/")) {
    const project = projectBySlug.get(pathname.slice("/projects/".length));
    if (project) return `${project.title} | Rifki Firansah`;
  }
  return t("meta.notFoundTitle");
}

function descriptionFor(pathname, t, lang) {
  if (pathname.startsWith("/projects/")) {
    const project = projectBySlug.get(pathname.slice("/projects/".length));
    if (project) {
      const text = localized(project.description, lang)
        .replace(/\s+/g, " ")
        .trim();
      return text.length > 158 ? `${text.slice(0, 157).trimEnd()}…` : text;
    }
  }
  return t("meta.description");
}

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { lang, t } = useLanguage();
  useScrollReveal(pathname);

  useEffect(() => {
    const title = titleFor(pathname, t);
    const description = descriptionFor(pathname, t, lang);
    const base = siteBase();
    const url = `${base}${pathname}`;
    const image = `${base}/og-cover.jpg`;
    const isProject = pathname.startsWith("/projects/");

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:type", isProject ? "article" : "website");
    upsertMeta("property", "og:locale", lang === "id" ? "id_ID" : "en_US");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    const schema = document.getElementById("person-schema");
    if (schema) {
      try {
        const data = JSON.parse(schema.textContent);
        data.url = `${base}/`;
        data.image = image;
        schema.textContent = JSON.stringify(data);
      } catch {
        /* keep static structured data */
      }
    }
  }, [pathname, lang, t]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-surface text-ink">
      <RouteEffects />
      <CustomCursor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink/25 focus:bg-surface focus:px-4 focus:py-3 focus:text-sm focus:font-semibold"
      >
        {t("common.skipToContent")}
      </a>
      <Navbar />
      <main id="main">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
