import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Download from "../components/Download";
import ProjectsPreview from "../components/ProjectsPreview";
import Certification from "../components/Certification";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Download />
      <ProjectsPreview />
      <Certification />
      <Contact />
    </>
  );
}
