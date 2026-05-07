import { useState, useEffect } from "react";

// Components
import Navbar   from "./components/Navbar";
import ScrollBtn from "./components/ScrollBtn";
import Footer   from "./components/Footer";

// Sections (in order)
import Hero           from "./sections/Hero";
import About          from "./sections/About";
import Skills         from "./sections/Skills";
import Projects       from "./sections/Projects";
import Experience     from "./sections/Experience";
import Resume         from "./sections/Resume";
import Certifications from "./sections/Certifications";
import Contact        from "./sections/Contact";

// All section IDs must match the `id` on each section element
const SECTIONS = [
  "Hero",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Resume",
  //"Certifications",
  "Contact",
];

function App() {
  const [activeSection, setActiveSection] = useState("Hero");

  // Smooth-scroll to a section by ID
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Move one section up or down
  const scrollBySection = (direction) => {
    const idx  = SECTIONS.indexOf(activeSection);
    const next =
      direction === "down"
        ? Math.min(idx + 1, SECTIONS.length - 1)
        : Math.max(idx - 1, 0);
    scrollTo(SECTIONS[next]);
  };

  // Track which section is in view using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        sections={SECTIONS}
        activeSection={activeSection}
        scrollTo={scrollTo}
      />

      {/* ↓ scroll to next section */}
      <ScrollBtn direction="down" onClick={() => scrollBySection("down")} />
      {/* ↑ scroll to previous section */}
      <ScrollBtn direction="up"   onClick={() => scrollBySection("up")}   />

      <main>
        <Hero           scrollTo={scrollTo} />
        <About          />
        <Skills         />
        <Projects       />
        <Experience     />
        <Resume         />
        <Certifications />
        <Contact        />
      </main>

      <Footer />
    </>
  );
}

export default App;
