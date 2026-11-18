import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Certifications from "./pages/Certifications";
import NotFound from "./pages/NotFound";
import { experience } from "./data/experience";

const titles = {
  "/": "Rifki Firansah | Web Developer",
  "/projects": "Projects | Rifki Firansah",
  "/certifications": "Certifications | Rifki Firansah",
};

const projectBySlug = new Map(experience.map((item) => [item.slug, item]));

function titleFor(pathname) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/projects/")) {
    const project = projectBySlug.get(pathname.slice("/projects/".length));
    if (project) return `${project.title} | Rifki Firansah`;
  }
  return "Rifki Firansah";
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titleFor(pathname);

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
  return (
    <div className="min-h-screen bg-surface text-ink">
      <RouteEffects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink/25 focus:bg-surface focus:px-4 focus:py-3 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
