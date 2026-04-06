import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="home" style={{ scrollMarginTop: "5rem" }}>
        <Hero />
      </section>
      <section id="about" style={{ scrollMarginTop: "5rem" }}>
        <About />
      </section>
      <section id="skills" style={{ scrollMarginTop: "5rem" }}>
        <Skills />
      </section>
      <section id="projects" style={{ scrollMarginTop: "5rem" }}>
        <Projects />
      </section>
      <section id="experience" style={{ scrollMarginTop: "5rem" }}>
        <Experience />
      </section>
      <section id="contact" style={{ scrollMarginTop: "5rem" }}>
        <Contact />
      </section>
    </main>
  );
}
