import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import Hero from "./sections/Hero";
import MeetAminat from "./sections/MeetAminat";
import About from "./sections/About";
import WhatIBring from "./sections/WhatIBring";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Research from "./sections/Research";
import Certifications from "./sections/Certifications";
import Readiness from "./sections/Readiness";
import Contribute from "./sections/Contribute";
import Contact from "./sections/Contact";
import { projectAliases, projects } from "./content/projects";
import { useRevealOnScroll } from "./hooks";

/* Project case studies are deep-linkable: ?project=fluidiq */
function slugFromUrl() {
  return new URLSearchParams(window.location.search).get("project");
}

export default function App() {
  useRevealOnScroll();
  const [slug, setSlug] = useState<string | null>(slugFromUrl);

  useEffect(() => {
    const onPop = () => setSlug(slugFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = useCallback((s: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", s);
    url.hash = "";
    window.history.pushState({ project: s }, "", url);
    setSlug(s);
  }, []);

  const close = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState(null, "", url);
    setSlug(null);
  }, []);

  const resolved = slug ? projectAliases[slug] ?? slug : null;
  const project = projects.find((p) => p.slug === resolved) ?? null;

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <MeetAminat />
        <About />
        <WhatIBring />
        <Skills />
        <Projects onOpen={open} />
        <Experience />
        <Education />
        <Research />
        <Certifications />
        <Readiness />
        <Contribute />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={project} onClose={close} />
    </>
  );
}
